import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { CatmullRomCurve3, Color, Group, MathUtils, Vector3 } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function projectZ(index: number) { return -18 - index * 8 }
export function thesisZ(count: number) { return projectZ(count) }

function Network({ dark, compact }: { dark: boolean; compact: boolean }) {
  const count = compact ? 12 : 27
  const nodes = useMemo(() => Array.from({length:count}, (_,i) => new Vector3(
    1.8 + Math.sin(i * 2.4) * (1.3 + i % 3 * .32),
    Math.cos(i * 2.4) * (1.2 + i % 2 * .7), 2 - i * (8 / count)
  )), [count])
  const edges = useMemo(() => {
    const positions: number[] = []
    nodes.forEach((v,i) => { for(const hop of [1,3]) if(nodes[i+hop]) positions.push(...v.toArray(),...nodes[i+hop].toArray()) })
    return new Float32Array(positions)
  }, [nodes])
  const uniforms = useMemo(() => ({ink:{value:new Color(dark ? '#8499aa' : '#6a7075')},accent:{value:new Color('#e8501a')}}),[dark])
  return <group><lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[edges,3]}/></bufferGeometry>
    <shaderMaterial uniforms={uniforms} transparent vertexShader={`
      varying float nearEye;
      void main(){ vec4 v=modelViewMatrix*vec4(position,1.); nearEye=1.-smoothstep(3.,11.,length(v.xyz)); gl_Position=projectionMatrix*v; }`}
      fragmentShader={`uniform vec3 ink; uniform vec3 accent; varying float nearEye;
      void main(){gl_FragColor=vec4(mix(ink,accent,nearEye),.28+.7*nearEye);
      #include <colorspace_fragment>
      }`}/></lineSegments>
    {nodes.map((v,i)=><mesh key={i} position={v}><sphereGeometry args={[i%4===0?.19:.115,compact?10:18,12]}/><meshPhysicalMaterial color={dark?'#8999a7':'#ced8d8'} roughness={.12} metalness={.4} clearcoat={1} transparent opacity={.8}/></mesh>)}</group>
}

export default function StationObjects({dark,compact,count,stage}:{dark:boolean;compact:boolean;count:number;stage:{current:number}}) {
  const slab=useRef<Group>(null)
  const rail=useMemo(()=>new CatmullRomCurve3([new Vector3(1.7,-1.4,-5),new Vector3(2,.8,-8),new Vector3(1.5,-.05,-11),new Vector3(2.2,-1,-15)]),[])
  const metal=dark?'#85939c':'#637078'
  const cabinet = useMemo(() => new RoundedBoxGeometry(2.7, 3.55, .28, compact ? 1 : 3, .11), [compact])
  const document = useMemo(() => new RoundedBoxGeometry(2.65, 3.5, .18, compact ? 1 : 3, .075), [compact])
  useEffect(() => () => { cabinet.dispose(); document.dispose() }, [cabinet, document])
  useFrame(({clock})=>{if(slab.current) slab.current.rotation.y=.35*Math.sin(clock.elapsedTime*.28)+MathUtils.clamp(stage.current-count-2,-1,1)*.55})
  return <><Network dark={dark} compact={compact}/>
    <mesh><tubeGeometry args={[rail,48,.032,8,false]}/><meshBasicMaterial color="#e8501a"/></mesh>
    {[.15,.5,.85].map(t=><mesh key={t} position={rail.getPoint(t)}><sphereGeometry args={[.27,20,16]}/><meshStandardMaterial color={metal} metalness={.7} roughness={.18}/></mesh>)}
    {Array.from({length:count},(_,i)=><group key={i} position={[2.05,.05,projectZ(i)]} rotation={[.04,-.24,.015]}>
      <mesh geometry={cabinet}><meshPhysicalMaterial color={dark?'#364957':'#a0b0b4'} metalness={.33} clearcoat={1} roughness={.16} transparent opacity={.72}/></mesh>
      {Array.from({length:compact?4:7},(_,j)=><group key={j} position={[0,1.28-j*(compact?.73:.42),.19]}>
        <mesh><boxGeometry args={[2.32,.27,.12]}/><meshStandardMaterial color={metal} roughness={.28}/></mesh>
        <mesh position={[-.93,0,.07]}><boxGeometry args={[.12,.042,.015]}/><meshBasicMaterial color="#e8501a"/></mesh>
      </group>)}
    </group>)}
    <group ref={slab} position={[1.8,.14,thesisZ(count)]} rotation={[.14,.2,-.12]}>
      <mesh geometry={document}><meshPhysicalMaterial color={dark?'#91a6b0':'#bccdce'} roughness={.13} metalness={.35} clearcoat={1} transparent opacity={.72}/></mesh>
      {[0,1,2,3,4].map(i=><mesh key={i} position={[-.16,.85-i*.3,.1]}><boxGeometry args={[i===4?.85:1.75,.035,.01]}/><meshBasicMaterial color={i===0?'#e8501a':metal}/></mesh>)}
    </group></>
}
