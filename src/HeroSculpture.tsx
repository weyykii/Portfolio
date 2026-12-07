import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text } from '@react-three/drei/core/Text.js'
import { MeshTransmissionMaterial } from '@react-three/drei/core/MeshTransmissionMaterial.js'
import { CatmullRomCurve3, Color, DataTexture, Group, LinearFilter, MathUtils, Mesh, Path, Shape, ShapeGeometry, SRGBColorSpace, SphereGeometry, TubeGeometry, Vector2, Vector3 } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { BufferGeometry, Material } from 'three'
import font from '@fontsource/kanit/files/kanit-latin-900-normal.woff?url'
import { kanitOpening } from './kanitOpening'

// Troika supports CPU glyph generation, including on software WebGL renderers.
const glyphSettings = { sdfGlyphSize: 128, gpuAccelerateSDF: false }
const titleY = .14
export const titleDepth = 3.2
export type TitleOpening = { center: Vector2; em: number }

type Props = {
  title: string
  dark: boolean
  compact: boolean
  lightweight: boolean
  cursor: Vector2
  opening: TitleOpening
  stage: { readonly current: number }
  onReady: () => void
}

function glassGeometry(compact: boolean) {
  // A continuous folded strand and two detached drops share one refraction pass.
  const path = new CatmullRomCurve3([
    new Vector3(-.72, .12, .04), new Vector3(-.57, .81, .02),
    new Vector3(.02, .94, -.14), new Vector3(.39, .32, -.21),
    new Vector3(.85, -.13, .08), new Vector3(.68, -.75, .24),
    new Vector3(.1, -.83, .27), new Vector3(-.2, -.24, .26),
  ], true)
  const strand = new TubeGeometry(path, compact ? 56 : 144, .245, compact ? 12 : 32, true)
  if (compact) return strand
  const drop = new SphereGeometry(.23, 32, 24).scale(.8, 1.38, .84).rotateZ(-.64).translate(1.05, .69, .1)
  const bead = new SphereGeometry(.115, 24, 16).translate(-1, -.65, .25)
  const geometry = mergeGeometries([strand, drop, bead])
  strand.dispose(); drop.dispose(); bead.dispose()
  return geometry
}
export function HeroSculpture({ title, dark, compact, lightweight, cursor, opening, stage, onReady }: Props) {
  const size = useThree(state => state.size)
  const cluster = useRef<Group>(null)
  const glass = useRef<Mesh<BufferGeometry, Material>>(null)
  const aperture = useRef<Mesh>(null)
  const geometry = useMemo(() => glassGeometry(lightweight), [lightweight])
  useEffect(() => () => geometry.dispose(), [geometry])
  const apertureGeometry = useMemo(() => {
    const screen = new Shape([new Vector2(-1,-1), new Vector2(1,-1), new Vector2(1,1), new Vector2(-1,1)])
    // Keep the outside screen large without changing the proportion of the hole.
    screen.holes.push(new Path(kanitOpening.map(([x,y]) => new Vector2(x / 1600, y / 1600))))
    return new ShapeGeometry(screen)
  }, [])
  useEffect(() => () => apertureGeometry.dispose(), [apertureGeometry])
  const background = useMemo(() => new Color(dark ? '#0c0c0c' : '#f4f1ea'), [dark])
  const silver = useMemo(() => {
    const ramp = new DataTexture(new Uint8Array([187, 204, 215, 255, 100, 105, 115, 255]), 1, 2)
    ramp.colorSpace = SRGBColorSpace
    ramp.magFilter = LinearFilter
    ramp.needsUpdate = true
    return ramp
  }, [])
  useEffect(() => () => silver.dispose(), [silver])
  const atTitle = (11 - titleDepth) * 2 * Math.tan((compact ? 53 : 42) * Math.PI / 360)
  const titleSize = Math.min(3.3, atTitle * size.width / size.height * .286)
  const sculptureSize = Math.min(.96, titleSize * .42)
  useFrame(({ clock }, dt) => {
    const group = cluster.current
    if (!group) return
    // Drei skips its refraction pass when the material is outside the hero.
    if (glass.current) glass.current.material.visible = stage.current < 1.1
    if (stage.current >= 1.1) return
    const t = clock.elapsedTime
    const clearance = MathUtils.smoothstep(stage.current, .015, .24)
    group.position.x = titleSize * .29 + clearance * (sculptureSize * 2.3 + .28)
    group.rotation.y += (.3 * Math.sin(t * .21) + cursor.x * .22 - group.rotation.y) * (1 - Math.exp(-4 * dt))
    group.rotation.x += (.16 * Math.cos(t * .27) - cursor.y * .16 - group.rotation.x) * (1 - Math.exp(-4 * dt))
    group.rotation.z = -.48 + .1 * Math.sin(t * .31)
    group.position.y = .12 + .065 * Math.sin(t * .8)
  })
  return <>
    <mesh ref={aperture} visible={false} frustumCulled={false} renderOrder={-100} geometry={apertureGeometry}>
      <meshBasicMaterial colorWrite={false}/>
    </mesh>
    <Text position={[0, titleY, titleDepth]} font={font} fontSize={titleSize} letterSpacing={-.025}
      anchorX="center" anchorY="middle" {...glyphSettings}
      onSync={(mesh: { textRenderInfo?: { glyphBounds: Float32Array } }) => {
        const index = title.indexOf('O') * 4
        const bounds = mesh.textRenderInfo?.glyphBounds
        if (bounds && index >= 0 && index + 3 < bounds.length) {
          opening.center.set((bounds[index] + bounds[index + 2]) / 2, titleY + (bounds[index + 1] + bounds[index + 3]) / 2)
          opening.em = titleSize
          if (aperture.current) {
            aperture.current.position.set(opening.center.x, opening.center.y, titleDepth - .002)
            aperture.current.scale.setScalar(titleSize * 1600)
            aperture.current.visible = true
          }
        }
        onReady()
      }}>
      {title}
      <meshBasicMaterial color={dark ? "#ffffff" : "#101010"} map={dark ? silver : null} toneMapped={false}/>
    </Text>
    <group ref={cluster} position={[titleSize * .29, .12, 4.65]} scale={sculptureSize}>
      <mesh ref={glass} geometry={geometry}>
        {lightweight
          ? <meshPhysicalMaterial color={dark ? '#747f8b' : '#c6cfd1'} metalness={.63} roughness={.15} clearcoat={1}/>
          : <MeshTransmissionMaterial resolution={512} samples={4} background={background} thickness={.85}
              roughness={.045} ior={1.43} chromaticAberration={.018} distortion={.12} distortionScale={.34}
              temporalDistortion={.045} color={dark ? '#ccd8df' : '#fffffb'} envMapIntensity={1.45}/>}
      </mesh>
    </group>
  </>
}




