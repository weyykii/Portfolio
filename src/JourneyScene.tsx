import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { CatmullRomCurve3, EquirectangularReflectionMapping, ExtrudeGeometry, MathUtils, Path, Shape, SRGBColorSpace, TextureLoader, Vector2, Vector3 } from 'three'
import type { MotionValue } from 'framer-motion'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { HeroSculpture } from './HeroSculpture'
import environmentUrl from './studio.png'

const route = new CatmullRomCurve3([
  new Vector3(0, 0, 11), new Vector3(0, 0, 6), new Vector3(.9, .15, 0),
  new Vector3(-.2, -.3, -6), new Vector3(-1, .2, -11), new Vector3(.6, 1, -17),
])
function outline(path: Path, w: number, h: number, r: number) {
  path.moveTo(-w + r, -h)
  path.lineTo(w - r, -h); path.quadraticCurveTo(w, -h, w, -h + r)
  path.lineTo(w, h - r); path.quadraticCurveTo(w, h, w - r, h)
  path.lineTo(-w + r, h); path.quadraticCurveTo(-w, h, -w, h - r)
  path.lineTo(-w, -h + r); path.quadraticCurveTo(-w, -h, -w + r, -h)
}
function Guides({ dark, compact }: { dark: boolean; compact: boolean }) {
  const shape = useMemo(() => {
    const outer = new Shape(), hole = new Path()
    outline(outer, 2.45, 1.8, .55)
    outline(hole, 2.32, 1.67, .43)
    outer.holes.push(hole)
    return new ExtrudeGeometry(outer, { depth: .16, bevelSize: .035, bevelThickness: .035, bevelSegments: 2, curveSegments: compact ? 4 : 9 })
  }, [compact])
  useEffect(() => () => shape.dispose(), [shape])
  return <group>{Array.from({ length: compact ? 10 : 19 }, (_, i) => {
    const z = i * (compact ? 3.2 : 1.6)
    return <mesh key={i} geometry={shape} position={[Math.cos(z * .23) * .8, Math.sin(z * .18) * .45, 2 - z]} rotation={[0, .08, .36 - z * .07]}>
      <meshStandardMaterial color={i % 6 === 0 ? '#e8501a' : dark ? '#9ea7b0' : '#858581'} roughness={.24} metalness={.68}/>
    </mesh>
  })}</group>
}
type Props = { title: string; dark: boolean; compact: boolean; progress: MotionValue<number>; onReady: () => void; onFail: () => void }
function World({ title, dark, compact, progress, onReady, onFail }: Props) {
  const { gl, scene } = useThree()
  const env = useLoader(TextureLoader, environmentUrl)
  const p = useRef(progress.get())
  const [point, look, tangent] = useMemo(() => [new Vector3(), new Vector3(), new Vector3()], [])
  const cursor = useMemo(() => new Vector2(), [])
  const offset = useMemo(() => new Vector2(), [])
  useEffect(() => {
    env.mapping = EquirectangularReflectionMapping
    env.colorSpace = SRGBColorSpace
    scene.environment = env
    const pointer = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') cursor.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2)
    }
    const reset = () => cursor.set(0, 0)
    if (!compact) window.addEventListener('pointermove', pointer)
    window.addEventListener('blur', reset)
    gl.domElement.addEventListener('webglcontextlost', onFail)

    return () => {
      scene.environment = null
      window.removeEventListener('pointermove', pointer); window.removeEventListener('blur', reset)
      gl.domElement.removeEventListener('webglcontextlost', onFail)
    }
  }, [env, gl, scene, compact, cursor, onReady, onFail])
  useFrame(({ camera }, dt) => {
    p.current = MathUtils.damp(p.current, progress.get(), 5, dt)
    route.getPointAt(p.current, point)
    route.getTangentAt(p.current, tangent)
    look.copy(point).addScaledVector(tangent, 5)


    offset.lerp(cursor, 1 - Math.exp(-4 * dt))
    point.x += offset.x * .17; point.y += offset.y * .12
    camera.position.copy(point); camera.lookAt(look)
  })
  return <><fog attach="fog" args={[dark ? '#0c0c0c' : '#f4f1ea', 13, 40]}/>
    <hemisphereLight args={[dark ? '#c3cdd5' : '#fffaf3', '#5a5550', 1.4]}/>
    <directionalLight position={[3,7,5]} intensity={3}/>
    <HeroSculpture title={title} dark={dark} compact={compact} cursor={cursor} onReady={onReady}/>
    <group position={[0,0,-18]}><Guides dark={dark} compact={compact}/></group>
    {dark && <pointLight position={[3,1,6]} color="#e8501a" intensity={12}/>}
    {!compact && <EffectComposer multisampling={0}><Bloom intensity={.12} luminanceThreshold={1.05} mipmapBlur/></EffectComposer>}
  </>
}
export default function JourneyScene(props: Props) {
  return <Canvas camera={{ fov: props.compact ? 53 : 42, near: .1, far: 70 }} dpr={[1, props.compact ? 1 : 2]}
    gl={{ alpha: true, antialias: !props.compact }}>
    <World {...props}/>
  </Canvas>
}




