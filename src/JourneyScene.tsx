import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { CatmullRomCurve3, EquirectangularReflectionMapping, MathUtils, SRGBColorSpace, TextureLoader, Vector2, Vector3 } from 'three'
import type { MotionValue } from 'framer-motion'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { HeroSculpture } from './HeroSculpture'
import StationObjects, { projectZ, thesisZ } from './StationObjects'
import environmentUrl from './studio.png'

type Props = { count: number; title: string; dark: boolean; compact: boolean; progress: MotionValue<number>; onReady: () => void; onFail: () => void }
function World({ count, title, dark, compact, progress, onReady, onFail }: Props) {
  const { gl, scene } = useThree()
  const env = useLoader(TextureLoader, environmentUrl)
  const route = useMemo(() => new CatmullRomCurve3([
    new Vector3(0,0,11), new Vector3(0,0,5), new Vector3(-.2,.15,-3),
    ...Array.from({ length: count }, (_, i) => new Vector3(.12 * Math.sin(i),0,projectZ(i)+6.4)),
    new Vector3(0,0,thesisZ(count)+6.4),
    new Vector3(compact ? 168 : 73, compact ? 67 : 31, thesisZ(count) / 2),
  ]), [compact, count])
  const stage = useRef(0)
  const p = useRef(progress.get())
  const [point, look, panorama] = useMemo(
    () => [new Vector3(), new Vector3(), new Vector3(0, compact ? -21 : -4, thesisZ(count) / 2 + 2)],
    [compact, count],
  )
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
  }, [env, gl, scene, compact, cursor, onFail])
  useFrame(({ camera }, dt) => {
    p.current = MathUtils.damp(p.current, progress.get(), 5, dt)
    stage.current = p.current * (route.points.length - 1)
    route.getPoint(p.current, point)
    const framing = MathUtils.smoothstep(stage.current, .15, .95)
    const overview = MathUtils.smoothstep(stage.current, count+3, count+4)
    look.copy(point)
    look.x += compact ? 1.65 * framing : 0
    look.y += compact ? -.6 * framing : 0
    look.z -= 6
    look.lerp(panorama, overview)
    if (scene.fog && 'far' in scene.fog) {
      scene.fog.near = 12 + overview * (compact ? 180 : 75)
      scene.fog.far = 34 + overview * (compact ? 200 : 120)
    }
    offset.lerp(cursor, 1 - Math.exp(-4 * dt))
    point.x += offset.x * .17; point.y += offset.y * .12
    camera.position.copy(point); camera.lookAt(look)
  })
  return <><fog attach="fog" args={[dark ? '#0c0c0c' : '#f4f1ea', 13, 40]}/>
    <hemisphereLight args={[dark ? '#c3cdd5' : '#fffaf3', '#5a5550', 1.4]}/>
    <directionalLight position={[3,7,5]} intensity={3}/>
    <HeroSculpture title={title} dark={dark} compact={compact} cursor={cursor} onReady={onReady}/>
    <StationObjects dark={dark} compact={compact} count={count} stage={stage}/>
    {dark && <pointLight position={[3,1,6]} color="#e8501a" intensity={12}/>}
    {!compact && <EffectComposer multisampling={0}><Bloom intensity={.12} luminanceThreshold={1.05} mipmapBlur/></EffectComposer>}
  </>
}
export default function JourneyScene(props: Props) {
  return <Canvas camera={{ fov: props.compact ? 53 : 42, near: .1, far: 260 }} dpr={[1, props.compact ? 1 : 2]}
    gl={{ alpha: true, antialias: !props.compact }}>
    <World {...props}/>
  </Canvas>
}




