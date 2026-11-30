"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sparkles, Cloud, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

type Props = { environment: string; onDiscover: () => void; reducedMotion: boolean };


function Cityscape() {
  return <group position={[0,-1.1,-7]}>
    {Array.from({length:17},(_,i)=>{
      const x=(i-8)*1.55;
      const h=1.2+(i%5)*0.48;
      return <group key={i} position={[x,0,(i%3)*-0.4]}>
        <mesh position={[0,h/2,0]}><boxGeometry args={[1.35,h,1.15]}/><meshStandardMaterial color={i%2?"#604052":"#79513f"} roughness={0.9}/></mesh>
        <mesh position={[0,h+0.22,0]}><sphereGeometry args={[0.53,12,8,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color="#b77d4c" metalness={0.2}/></mesh>
        {[-0.35,0.35].map((wx)=><mesh key={wx} position={[wx,h*0.55,0.59]}><planeGeometry args={[0.16,0.3]}/><meshBasicMaterial color="#f6c77a"/></mesh>)}
      </group>;
    })}
  </group>;
}

function Palace({ onDiscover }: { onDiscover: () => void }) {
  return <group position={[0,-1,0]}>
    <mesh position={[0,0,-3]}><boxGeometry args={[9,2.6,1]} /><meshStandardMaterial color="#7c4a31" roughness={0.82}/></mesh>
    {[-3.1,-1.05,1.05,3.1].map((x,i)=><group key={i} position={[x,1.4,-3]}>
      <mesh><cylinderGeometry args={[0.68,0.82,2.6,9]} /><meshStandardMaterial color="#bd8752" metalness={0.15}/></mesh>
      <mesh position={[0,1.5,0]}><sphereGeometry args={[0.78,16,12]} /><meshStandardMaterial color="#d7a85e" metalness={0.45}/></mesh>
      <mesh position={[0,2.05,0]}><coneGeometry args={[0.12,0.65,8]}/><meshStandardMaterial color="#f4d58b" emissive="#a45c1b" emissiveIntensity={0.4}/></mesh>
    </group>)}
    <mesh position={[0,-0.35,-1.9]} onClick={onDiscover}><boxGeometry args={[1.8,1.9,0.18]}/><meshStandardMaterial color="#24182a" emissive="#d58b37" emissiveIntensity={0.25}/></mesh>
    <mesh position={[0,-0.45,-1.75]}><torusGeometry args={[1.2,0.07,8,32,Math.PI]}/><meshStandardMaterial color="#f2c878" metalness={0.7}/></mesh>
  </group>;
}

function Carpet({onDiscover,reducedMotion}:{onDiscover:()=>void;reducedMotion:boolean}) {
  const ref=useRef<THREE.Group>(null);
  useFrame(({clock})=>{if(ref.current&&!reducedMotion) ref.current.position.y=0.15+Math.sin(clock.elapsedTime*0.8)*0.16;});
  return <group ref={ref} position={[0,-0.2,1]} rotation={[-0.18,0.2,0]}>
    <mesh onClick={onDiscover}><boxGeometry args={[3.4,0.12,1.9]}/><meshStandardMaterial color="#9c3154" roughness={0.5}/></mesh>
    <mesh position={[0,0.08,0]}><boxGeometry args={[2.9,0.03,1.5]}/><meshStandardMaterial color="#d9a94f" metalness={0.35}/></mesh>
    {[-1.8,1.8].map(x=><mesh key={x} position={[x,0,0]}><coneGeometry args={[0.18,0.4,4]}/><meshStandardMaterial color="#f4d58b"/></mesh>)}
    <Sparkles count={32} scale={[4,1,2.5]} size={3} speed={0.35} color="#f8d98a"/>
  </group>;
}

function Garden({onDiscover,reducedMotion}:{onDiscover:()=>void;reducedMotion:boolean}) {
  return <group>
    {Array.from({length:13},(_,i)=>{const a=i*2.399; const r=1.2+(i%4)*0.62; return <Float key={i} speed={reducedMotion?0:0.8+(i%3)*0.25} floatIntensity={reducedMotion?0:0.25}>
      <group position={[Math.cos(a)*r,-0.5,Math.sin(a)*r-1]}>
        <mesh position={[0,0.45,0]}><cylinderGeometry args={[0.025,0.035,0.9,7]}/><meshStandardMaterial color="#426b4a"/></mesh>
        <mesh position={[0,0.95,0]} onClick={onDiscover}><sphereGeometry args={[0.2,12,10]}/><meshStandardMaterial color={i%3===0?"#fff0c9":i%3===1?"#e6a6d2":"#f5c96b"} emissive="#e8a4c7" emissiveIntensity={0.55}/></mesh>
        {Array.from({length:5},(_,j)=><mesh key={j} position={[Math.cos(j*1.256)*0.17,0.95+Math.sin(j*1.256)*0.09,Math.sin(j*1.256)*0.17]}><sphereGeometry args={[0.09,8,8]}/><meshStandardMaterial color="#f8d8eb" emissive="#e8a4c7" emissiveIntensity={0.3}/></mesh>)}
      </group>
    </Float>})}
  </group>;
}

function GenieLamp({onDiscover,reducedMotion}:{onDiscover:()=>void;reducedMotion:boolean}) {
  return <Float speed={reducedMotion?0:1.1} floatIntensity={reducedMotion?0:0.45}><group position={[0,-0.3,0]} rotation={[0,0,-0.08]} onClick={onDiscover}>
    <mesh scale={[1.35,0.65,0.65]}><sphereGeometry args={[0.8,24,16]}/><meshStandardMaterial color="#c58c39" metalness={0.8} roughness={0.22} emissive="#8a4e12" emissiveIntensity={0.2}/></mesh>
    <mesh position={[0.9,0.15,0]} rotation={[0,0,-0.3]}><coneGeometry args={[0.2,0.9,16]}/><meshStandardMaterial color="#e4b65e" metalness={0.75}/></mesh>
    <mesh position={[-0.8,0.1,0]}><torusGeometry args={[0.38,0.1,12,24]}/><meshStandardMaterial color="#d8a64d" metalness={0.8}/></mesh>
    <Sparkles count={60} scale={3.5} color="#7dd3fc" size={4}/>
  </group></Float>;
}


function FairytaleCharacters({reducedMotion}:{reducedMotion:boolean}) {
  const Figure = ({ x, jasmine }: { x: number; jasmine: boolean }) => (
    <group position={[x,-1.35,2.1]} scale={1.12}>
      <mesh position={[0,1.15,0]}><cylinderGeometry args={[0.23,0.38,0.95,12]}/><meshStandardMaterial color={jasmine?"#168b87":"#7e315e"} roughness={0.75}/></mesh>
      <mesh position={[0,1.85,0]}><sphereGeometry args={[0.29,20,16]}/><meshStandardMaterial color="#d9a17d" roughness={0.9}/></mesh>
      <mesh position={[0,2.13,0]}><sphereGeometry args={[0.3,16,12,0,Math.PI*2,0,Math.PI*0.58]}/><meshStandardMaterial color={jasmine?"#17121d":"#241b22"}/></mesh>
      {jasmine&&<mesh position={[0,1.95,-0.12]} scale={[1.08,1.25,0.75]}><sphereGeometry args={[0.31,16,12]}/><meshStandardMaterial color="#15111b"/></mesh>}
      {!jasmine&&<mesh position={[0,2.19,0]}><cylinderGeometry args={[0.14,0.17,0.22,8]}/><meshStandardMaterial color="#a52c43"/></mesh>}
      <mesh position={[-0.34,1.25,0]} rotation={[0,0,-0.42]}><capsuleGeometry args={[0.09,0.48,4,8]}/><meshStandardMaterial color="#d9a17d"/></mesh>
      <mesh position={[0.34,1.25,0]} rotation={[0,0,0.42]}><capsuleGeometry args={[0.09,0.48,4,8]}/><meshStandardMaterial color="#d9a17d"/></mesh>
      <mesh position={[-0.14,0.48,0]}><cylinderGeometry args={[0.12,0.14,0.55,10]}/><meshStandardMaterial color={jasmine?"#15958e":"#eee1c7"}/></mesh>
      <mesh position={[0.14,0.48,0]}><cylinderGeometry args={[0.12,0.14,0.55,10]}/><meshStandardMaterial color={jasmine?"#15958e":"#eee1c7"}/></mesh>
      {jasmine&&<mesh position={[0,0.82,0.04]}><torusGeometry args={[0.22,0.035,8,24]}/><meshStandardMaterial color="#e4bd70" metalness={0.7}/></mesh>}
    </group>
  );
  return <group><Float speed={reducedMotion?0:0.55} floatIntensity={reducedMotion?0:0.035}><Figure x={-1.05} jasmine={false}/></Float><Float speed={reducedMotion?0:0.65} floatIntensity={reducedMotion?0:0.035}><Figure x={1.05} jasmine={true}/></Float></group>;
}

function SceneWorld({environment,onDiscover,reducedMotion}:{environment:string;onDiscover:()=>void;reducedMotion:boolean}) {
  const city=environment==="city"||environment==="palace"||environment==="balcony";
  const sky=environment==="sky";
  const garden=environment==="garden";
  const genie=environment==="genie";
  const sunrise=environment==="sunrise";
  return <>
    <color attach="background" args={[sunrise?"#7d3d43":sky?"#07142d":garden?"#10162d":"#080d22"]}/>
    <fog attach="fog" args={[sunrise?"#9c5860":"#111a35",8,25]}/>
    <ambientLight intensity={sunrise?1.25:0.7} color={sunrise?"#ffd6a0":"#b8c9ff"}/>
    <directionalLight position={[4,7,5]} intensity={2.1} color={sunrise?"#ffbd79":"#ffe1ad"}/>
    <pointLight position={[-4,2,1]} intensity={18} color={garden?"#e98acb":"#e6a84f"} distance={12}/>
    <Stars radius={85} depth={45} count={sky?2200:1300} factor={4} saturation={0.35} fade speed={reducedMotion?0:0.45}/>
    <Sparkles count={sky?130:90} scale={[16,8,12]} size={2.5} speed={reducedMotion?0:0.18} color="#f5d69a"/>
    {sky&&<><Cloud position={[-4,2,-4]} opacity={0.22} speed={reducedMotion?0:0.1} /><Cloud position={[5,-1,-7]} opacity={0.18} speed={reducedMotion?0:0.12}/><Carpet onDiscover={onDiscover} reducedMotion={reducedMotion}/></>}
    {garden&&<Garden onDiscover={onDiscover} reducedMotion={reducedMotion}/>}
    {genie&&<GenieLamp onDiscover={onDiscover} reducedMotion={reducedMotion}/>}
    {city&&<><Cityscape/><Palace onDiscover={onDiscover}/></>}
    {!sky&&!genie&&!sunrise&&<FairytaleCharacters reducedMotion={reducedMotion}/>}
    {sunrise&&<><mesh position={[0,1,-9]}><sphereGeometry args={[2.4,32,24]}/><meshBasicMaterial color="#ffbd78"/></mesh><mesh position={[0,-1,-5]}><cylinderGeometry args={[9,10,1,48]}/><meshStandardMaterial color="#79504a"/></mesh></>}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.5,0]}><planeGeometry args={[80,80]}/><meshStandardMaterial color={garden?"#172b2a":"#172033"} roughness={1}/></mesh>
    <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI/3} maxPolarAngle={Math.PI/2.05} autoRotate={!reducedMotion} autoRotateSpeed={0.18}/>
  </>;
}

export default function WorldCanvas({environment,onDiscover,reducedMotion}:Props) {
  return <Canvas camera={{position:[0,2.1,10],fov:43}} dpr={[1,1.6]} gl={{antialias:true,alpha:false}}>
    <SceneWorld environment={environment} onDiscover={onDiscover} reducedMotion={reducedMotion}/>
  </Canvas>;
}
