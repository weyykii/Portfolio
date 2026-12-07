import { Bloom, EffectComposer } from '@react-three/postprocessing'

export default function DesktopBloom() {
  return <EffectComposer multisampling={0}><Bloom intensity={.12} luminanceThreshold={1.05} mipmapBlur/></EffectComposer>
}
