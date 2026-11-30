
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Sparkles, Cloud, OrbitControls, ContactShadows } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type Props = { environment: string; onDiscover: () => void; reducedMotion: boolean };

const gold = "#e9bd70";
const stone = "#a86f4a";

function Dome({ position, radius=0.9, color="#d9a75e" }:{position:[number,number,number];radius?:number;color?:string}) {
  return <group position={position}>
    <mesh position={[0,radius*0.28,0]}><sphereGeometry args={[radius,32,20,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color={color} metalness={0.28} roughness={0.42}/></mesh>
    <mesh position={[0,radius*0.28,0]}><torusGeometry args={[radius*0.98,0.035,8,48]}/><meshStandardMaterial color="#f4d99a" metalness={0.7}/></mesh>
    <mesh position={[0,radius*1.03,0]}><cylinderGeometry args={[0.045,0.08,0.34,10]}/><meshStandardMaterial color="#e9c779" metalness={0.75}/></mesh>
    <mesh position={[0,radius*1.23,0]}><sphereGeometry args={[0.085,12,10]}/><meshStandardMaterial color="#f7d994" emissive="#bd772d" emissiveIntensity={0.35}/></mesh>
  </group>;
}

function ArchedWindow({position,width=0.42,height=0.92}:{position:[number,number,number];width?:number;height?:number}) {
  return <group position={position}>
    <mesh position={[0,height*0.42,0]}><boxGeometry args={[width,height*0.84,0.045]}/><meshStandardMaterial color="#182238" emissive="#f0a64e" emissiveIntensity={0.38}/></mesh>
    <mesh position={[0,height*0.84,0]}><sphereGeometry args={[width/2,18,12,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color="#182238" emissive="#ffc36f" emissiveIntensity={0.48}/></mesh>
    <mesh position={[0,height*0.42,0.035]}><boxGeometry args={[width*0.06,height*0.82,0.025]}/><meshStandardMaterial color="#d5a66a" metalness={0.45}/></mesh>
    <mesh position={[0,height*0.84,0.035]}><torusGeometry args={[width/2,0.035,7,24,Math.PI]}/><meshStandardMaterial color="#e4bd7c" metalness={0.6}/></mesh>
  </group>;
}

function Minaret({x,z,height=5}:{x:number;z:number;height?:number}) {
  return <group position={[x,-1.1,z]}>
    <mesh position={[0,height/2,0]}><cylinderGeometry args={[0.48,0.68,height,16]}/><meshStandardMaterial color="#956344" roughness={0.78}/></mesh>
    <mesh position={[0,height*0.3,0]}><torusGeometry args={[0.53,0.08,8,32]}/><meshStandardMaterial color={gold} metalness={0.5}/></mesh>
    <mesh position={[0,height*0.68,0]}><cylinderGeometry args={[0.6,0.6,0.13,16]}/><meshStandardMaterial color="#d7a965" metalness={0.35}/></mesh>
    <Dome position={[0,height,0]} radius={0.72} color="#287e79"/>
    <mesh position={[0,height+1.05,0]}><cylinderGeometry args={[0.035,0.055,0.45,8]}/><meshStandardMaterial color="#f5d58d" metalness={0.8}/></mesh>
    {Array.from({length:4},(_,i)=><ArchedWindow key={i} position={[Math.cos(i*Math.PI/2)*0.47,height*0.48,Math.sin(i*Math.PI/2)*0.47]} width={0.19} height={0.52}/>)}
  </group>;
}

function Cityscape() {
  const blocks=useMemo(()=>Array.from({length:27},(_,i)=>({x:(i-13)*1.18,z:-8-(i%4)*0.72,h:1.7+(i%6)*0.55,w:0.86+(i%3)*0.18})),[]);
  return <group>
    <group position={[0,-1.12,0]}>
      {blocks.map((b,i)=><group key={i} position={[b.x,0,b.z]}>
        <mesh position={[0,b.h/2,0]}><boxGeometry args={[b.w,b.h,1.25]}/><meshStandardMaterial color={i%3===0?"#76513f":i%3===1?"#8b5d43":"#654b48"} roughness={0.9}/></mesh>
        <mesh position={[0,b.h+0.12,0]}><sphereGeometry args={[b.w*0.48,16,10,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color={i%2?"#bb8956":"#d1a66d"} roughness={0.55}/></mesh>
        {[-0.22,0.22].map((wx)=><ArchedWindow key={wx} position={[wx,b.h*0.42,0.64]} width={0.18} height={0.48}/>)}
      </group>)}
    </group>
    <Minaret x={-9} z={-5} height={5.5}/><Minaret x={9} z={-6} height={6.3}/>
    <group position={[0,-1.1,-5]}>
      <mesh position={[0,1.1,0]}><boxGeometry args={[7.8,2.2,1.8]}/><meshStandardMaterial color="#9a6847" roughness={0.8}/></mesh>
      <mesh position={[0,2.22,0]}><boxGeometry args={[8.2,0.16,2]}/><meshStandardMaterial color="#e2b779" metalness={0.3}/></mesh>
      {[-2.7,-1.35,0,1.35,2.7].map((x,i)=><ArchedWindow key={x} position={[x,0.22,0.93]} width={0.68} height={1.5}/>)}
      <Dome position={[-2.6,2.2,0]} radius={0.95}/>
      <Dome position={[0,2.2,0]} radius={1.28} color="#258b80"/>
      <Dome position={[2.6,2.2,0]} radius={0.95}/>
      {[-3.8,3.8].map(x=><group key={x} position={[x,0,0]}><mesh position={[0,1.6,0]}><cylinderGeometry args={[0.3,0.42,3.2,16]}/><meshStandardMaterial color="#b27b51"/></mesh><Dome position={[0,3.2,0]} radius={0.55} color="#d5a55c"/></group>)}
      <mesh position={[0,0.75,1.02]}><boxGeometry args={[1.4,1.55,0.12]}/><meshStandardMaterial color="#171a2a" emissive="#d98e3f" emissiveIntensity={0.18}/></mesh>
      <mesh position={[0,0.8,1.1]}><torusGeometry args={[0.82,0.07,10,32,Math.PI]}/><meshStandardMaterial color="#f2ce8b" metalness={0.65}/></mesh>
    </group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.08,0]}><planeGeometry args={[70,70]}/><meshStandardMaterial color="#322b31" roughness={1}/></mesh>
    {Array.from({length:10},(_,i)=><group key={i} position={[(i-5)*1.6,-1.02,1.5+Math.sin(i)*0.35]}><mesh><cylinderGeometry args={[0.09,0.12,0.18,12]}/><meshStandardMaterial color="#b9804d" metalness={0.4}/></mesh><pointLight position={[0,0.28,0]} intensity={0.8} distance={2.4} color="#ffb75e"/></group>)}
  </group>;
}

function Palace({onDiscover}:{onDiscover:()=>void}) {
  return <group position={[0,-1,0]}>
    <mesh position={[0,0,-3]}><boxGeometry args={[10,3.1,1.3]}/><meshStandardMaterial color="#87563b" roughness={0.82}/></mesh>
    <mesh position={[0,1.58,-3]}><boxGeometry args={[10.3,0.18,1.5]}/><meshStandardMaterial color="#e1b777" metalness={0.35}/></mesh>
    {[-3.7,-1.9,1.9,3.7].map(x=><group key={x} position={[x,0.8,-3]}><mesh><cylinderGeometry args={[0.19,0.27,2.1,16]}/><meshStandardMaterial color="#d0a16b" metalness={0.18}/></mesh><mesh position={[0,1.13,0]}><torusGeometry args={[0.25,0.045,8,24]}/><meshStandardMaterial color="#f1d08d" metalness={0.7}/></mesh></group>)}
    <Dome position={[0,1.62,-3]} radius={1.5} color="#23857e"/>
    <Dome position={[-3.4,1.62,-3]} radius={0.86}/>
    <Dome position={[3.4,1.62,-3]} radius={0.86}/>
    {[-2.3,2.3].map(x=><ArchedWindow key={x} position={[x,-0.35,-2.31]} width={0.82} height={1.8}/>)}
    <mesh position={[0,-0.4,-2.3]} onClick={onDiscover}><boxGeometry args={[1.8,2.2,0.14]}/><meshStandardMaterial color="#201b2b" emissive="#d58b37" emissiveIntensity={0.3}/></mesh>
    <mesh position={[0,-0.35,-2.2]}><torusGeometry args={[1.02,0.07,8,32,Math.PI]}/><meshStandardMaterial color="#f2c878" metalness={0.7}/></mesh>
    <mesh position={[0,2.5,-3]}><cylinderGeometry args={[0.035,0.06,0.55,8]}/><meshStandardMaterial color="#f5d58d" metalness={0.8}/></mesh>
  </group>;
}

function Carpet({onDiscover,reducedMotion}:{onDiscover:()=>void;reducedMotion:boolean}) {
  const ref=useRef<THREE.Group>(null);
  useFrame(({clock})=>{if(ref.current&&!reducedMotion){ref.current.position.y=0.1+Math.sin(clock.elapsedTime*0.85)*0.2;ref.current.rotation.z=Math.sin(clock.elapsedTime*0.55)*0.025;}});
  return <group ref={ref} position={[0,-0.15,1]} rotation={[-0.18,0.2,0]}>
    <mesh onClick={onDiscover}><boxGeometry args={[3.5,0.12,2]}/><meshStandardMaterial color="#85294f" roughness={0.48}/></mesh>
    <mesh position={[0,0.075,0]}><boxGeometry args={[3.05,0.025,1.58]}/><meshStandardMaterial color="#d9a94f" metalness={0.4}/></mesh>
    <mesh position={[0,0.095,0]}><boxGeometry args={[2.7,0.018,1.2]}/><meshStandardMaterial color="#263f4b" roughness={0.6}/></mesh>
    {[-1.55,1.55].map(x=><group key={x} position={[x,0,0]}><mesh><coneGeometry args={[0.2,0.42,4]}/><meshStandardMaterial color="#f4d58b" metalness={0.45}/></mesh>{[-0.55,0,0.55].map(z=><mesh key={z} position={[Math.sign(x)*0.18,-0.02,z]} rotation={[0,0,Math.sign(x)*0.3]}><cylinderGeometry args={[0.018,0.018,0.38,6]}/><meshStandardMaterial color="#f0d69c"/></mesh>)}</group>)}
    <Sparkles count={60} scale={[4.2,1.2,2.8]} size={3} speed={reducedMotion?0:0.3} color="#f8d98a"/>
  </group>;
}

function Garden({onDiscover,reducedMotion}:{onDiscover:()=>void;reducedMotion:boolean}) {
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.15,0]}><circleGeometry args={[12,64]}/><meshStandardMaterial color="#17332d" roughness={0.95}/></mesh>
    <mesh position={[0,-0.92,-2]}><cylinderGeometry args={[1.2,1.5,0.28,48]}/><meshStandardMaterial color="#8c654d" roughness={0.65}/></mesh>
    <mesh position={[0,-0.54,-2]}><cylinderGeometry args={[0.78,0.98,0.52,40]}/><meshStandardMaterial color="#c29a69" metalness={0.25}/></mesh>
    <mesh position={[0,-0.2,-2]}><cylinderGeometry args={[0.04,0.12,0.55,16]}/><meshStandardMaterial color="#e8c58a"/></mesh>\n    <mesh position={[0,-0.03,-2]}><cylinderGeometry args={[0.48,0.62,0.12,32]}/><meshStandardMaterial color="#8bd7d2" transparent opacity={0.58} metalness={0.22} roughness={0.12}/></mesh>\n    <mesh position={[0,0.05,-2]}><torusGeometry args={[0.5,0.025,8,36]}/><meshStandardMaterial color="#d4f4e8" emissive="#4ca9a2" emissiveIntensity={0.25}/></mesh>\n    <Sparkles count={24} position={[0,0.3,-2]} scale={[1.4,0.9,1.4]} color="#9ce8e0" size={2.5} speed={reducedMotion?0:0.2}/>
    {Array.from({length:13},(_,i)=>{const a=i*2.399;const r=1.8+(i%4)*0.72;return <Float key={i} speed={reducedMotion?0:0.65+(i%3)*0.2} floatIntensity={reducedMotion?0:0.18}><group position={[Math.cos(a)*r,-0.65,Math.sin(a)*r-1]}>
      <mesh position={[0,0.62,0]}><cylinderGeometry args={[0.045,0.07,1.2,8]}/><meshStandardMaterial color="#496d49"/></mesh>
      <mesh position={[0,1.26,0]} onClick={onDiscover}><sphereGeometry args={[0.24,16,12]}/><meshStandardMaterial color={i%3===0?"#fff0d6":i%3===1?"#e9a9d2":"#f5cf73"} emissive="#e8a4c7" emissiveIntensity={0.6}/></mesh>
      {Array.from({length:6},(_,j)=><mesh key={j} position={[Math.cos(j*Math.PI/3)*0.19,1.27+Math.sin(j*Math.PI/3)*0.09,Math.sin(j*Math.PI/3)*0.19]}><sphereGeometry args={[0.1,10,8]}/><meshStandardMaterial color="#ffe6f1" emissive="#e8a4c7" emissiveIntensity={0.25}/></mesh>)}
    </group></Float>})}
    {Array.from({length:5},(_,i)=><group key={i} position={[(i-2)*3.4,0.2,-5.5]}><mesh position={[0,1.7,0]}><cylinderGeometry args={[0.16,0.28,3.4,10]}/><meshStandardMaterial color="#554334"/></mesh><mesh position={[0,3.6,0]}><sphereGeometry args={[1.1,16,14]}/><meshStandardMaterial color="#1c4a3b" roughness={0.9}/></mesh></group>)}
    <Sparkles count={110} scale={[14,5,14]} size={3} speed={reducedMotion?0:0.22} color="#f7d58d"/>
  </group>;
}

function GenieLamp({onDiscover,reducedMotion}:{onDiscover:()=>void;reducedMotion:boolean}) {
  const ref=useRef<THREE.Group>(null);
  useFrame(({clock})=>{if(ref.current&&!reducedMotion)ref.current.rotation.y=0.2+Math.sin(clock.elapsedTime*0.4)*0.18;});
  return <Float speed={reducedMotion?0:0.8} floatIntensity={reducedMotion?0:0.28}><group ref={ref} position={[0,-0.3,0]} rotation={[0,0,-0.08]} onClick={onDiscover}>
    <mesh scale={[1.35,0.65,0.65]}><sphereGeometry args={[0.8,32,20]}/><meshStandardMaterial color="#c58c39" metalness={0.86} roughness={0.2}/></mesh>
    <mesh position={[0.9,0.15,0]} rotation={[0,0,-0.3]}><coneGeometry args={[0.2,0.9,20]}/><meshStandardMaterial color="#e4b65e" metalness={0.8}/></mesh>
    <mesh position={[-0.8,0.1,0]}><torusGeometry args={[0.38,0.1,12,32]}/><meshStandardMaterial color="#d8a64d" metalness={0.85}/></mesh>
    <mesh position={[0,0.42,0]}><cylinderGeometry args={[0.45,0.5,0.12,24]}/><meshStandardMaterial color="#f0cf83" metalness={0.85}/></mesh>
    <Sparkles count={100} scale={4.2} color="#7dd3fc" size={4} speed={reducedMotion?0:0.5}/>
  </group></Float>;
}

function Character({x,jasmine,reducedMotion,baseY=-1.35,z=2.1,size=1.18}:{x:number;jasmine:boolean;reducedMotion:boolean;baseY?:number;z?:number;size?:number}) {
  const root=useRef<THREE.Group>(null);
  const arm=useRef<THREE.Group>(null);
  useFrame(({clock})=>{if(root.current&&!reducedMotion){root.current.position.y=baseY+Math.sin(clock.elapsedTime*1.2+(jasmine?1:0))*0.025;}if(arm.current&&!reducedMotion){arm.current.rotation.z=-0.12+Math.sin(clock.elapsedTime*1.1+(jasmine?1.4:0))*0.035;}});
  const skin="#d8a17c";
  return <group ref={root} position={[x,baseY,z]} scale={size}>
    {/* flowing robe and shaped torso */}
    <mesh position={[0,1.02,0]}><capsuleGeometry args={[0.32,0.65,8,16]}/><meshStandardMaterial color={jasmine?"#0d8e88":"#7a315b"} roughness={0.7}/></mesh>
    <mesh position={[0,0.48,0]} scale={[1.15,1.25,0.95]}><sphereGeometry args={[0.3,24,18]}/><meshStandardMaterial color={jasmine?"#12a29a":"#eee0c6"} roughness={0.76}/></mesh>
    <mesh position={[0,1.62,0]}><sphereGeometry args={[0.265,28,22]}/><meshStandardMaterial color={skin} roughness={0.82}/></mesh>
    {/* eyes, brows, nose and smile */}
    {[-0.095,0.095].map(v=><group key={v}><mesh position={[v,1.66,0.235]}><sphereGeometry args={[0.027,12,10]}/><meshStandardMaterial color="#211a1b"/></mesh><mesh position={[v,1.715,0.236]}><boxGeometry args={[0.07,0.018,0.025]}/><meshStandardMaterial color="#3a2523"/></mesh></group>)}
    <mesh position={[0,1.59,0.27]}><sphereGeometry args={[0.035,10,8]}/><meshStandardMaterial color="#b77d61"/></mesh>
    <mesh position={[0,1.53,0.253]}><torusGeometry args={[0.047,0.009,6,16,Math.PI]}/><meshStandardMaterial color="#8d4543"/></mesh>
    {/* hair and silhouette */}
    <mesh position={[0,1.79,-0.005]} scale={[1.02,0.72,0.95]}><sphereGeometry args={[0.28,24,18]}/><meshStandardMaterial color={jasmine?"#15111c":"#211922"} roughness={0.9}/></mesh>
    {jasmine?<><mesh position={[-0.25,1.35,-0.05]} scale={[0.32,1.05,0.35]}><sphereGeometry args={[0.3,18,14]}/><meshStandardMaterial color="#17121d"/></mesh><mesh position={[0.25,1.35,-0.05]} scale={[0.32,1.05,0.35]}><sphereGeometry args={[0.3,18,14]}/><meshStandardMaterial color="#17121d"/></mesh><mesh position={[0,1.94,0]}><torusGeometry args={[0.2,0.025,8,24]}/><meshStandardMaterial color="#e9c779" metalness={0.8}/></mesh><mesh position={[0,2.13,0]}><sphereGeometry args={[0.055,12,10]}/><meshStandardMaterial color="#48c6b4" metalness={0.3} emissive="#126b69" emissiveIntensity={0.4}/></mesh><mesh position={[-0.29,1.56,0.1]}><sphereGeometry args={[0.045,12,10]}/><meshStandardMaterial color="#e9c779" metalness={0.8}/></mesh><mesh position={[0.29,1.56,0.1]}><sphereGeometry args={[0.045,12,10]}/><meshStandardMaterial color="#e9c779" metalness={0.8}/></mesh></>:<><mesh position={[0,1.94,-0.02]} rotation={[0,0,0.06]}><cylinderGeometry args={[0.28,0.32,0.18,20]}/><meshStandardMaterial color="#b93646"/></mesh><mesh position={[0,2.07,-0.02]}><sphereGeometry args={[0.22,20,14,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color="#c74350"/></mesh><mesh position={[0,1.91,0.12]}><sphereGeometry args={[0.055,12,10]}/><meshStandardMaterial color="#e9c779" metalness={0.8}/></mesh></>}
    {/* arms and hands */}
    <group ref={arm} position={[0.29,1.24,0]}><mesh position={[0.17,-0.18,0]} rotation={[0,0,-0.55]}><capsuleGeometry args={[0.085,0.42,6,10]}/><meshStandardMaterial color={jasmine?"#0d8e88":"#7a315b"}/></mesh><mesh position={[0.31,-0.4,0.02]}><sphereGeometry args={[0.085,12,10]}/><meshStandardMaterial color={skin}/></mesh></group>
    <group position={[-0.29,1.24,0]}><mesh position={[-0.17,-0.18,0]} rotation={[0,0,0.55]}><capsuleGeometry args={[0.085,0.42,6,10]}/><meshStandardMaterial color={jasmine?"#0d8e88":"#7a315b"}/></mesh><mesh position={[-0.31,-0.4,0.02]}><sphereGeometry args={[0.085,12,10]}/><meshStandardMaterial color={skin}/></mesh></group>
    {/* legs */}
    {[-0.13,0.13].map(v=><group key={v} position={[v,0.12,0]}><mesh position={[0,0.05,0]}><capsuleGeometry args={[0.105,0.45,6,10]}/><meshStandardMaterial color={jasmine?"#159b91":"#eee0c6"}/></mesh><mesh position={[0,-0.22,0.12]} scale={[1,0.55,1.6]}><sphereGeometry args={[0.12,12,10]}/><meshStandardMaterial color={jasmine?"#d8a36b":"#5a2c3c"}/></mesh></group>)}
    {jasmine&&<mesh position={[0,0.98,0.31]}><torusGeometry args={[0.24,0.025,8,24]}/><meshStandardMaterial color="#e4bd70" metalness={0.8}/></mesh>}
  </group>;
}

function FairytaleCharacters({reducedMotion}:{reducedMotion:boolean}) {
  return <group><Character x={-0.95} jasmine={false} reducedMotion={reducedMotion}/><Character x={0.95} jasmine={true} reducedMotion={reducedMotion}/></group>;
}

function SkyRiders({reducedMotion}:{reducedMotion:boolean}) {
  return <group>
    <Character x={-0.48} jasmine={false} reducedMotion={reducedMotion} baseY={0.12} z={1.05} size={0.58}/>
    <Character x={0.48} jasmine={true} reducedMotion={reducedMotion} baseY={0.12} z={1.05} size={0.58}/>
  </group>;
}

function SceneWorld({environment,onDiscover,reducedMotion}:{environment:string;onDiscover:()=>void;reducedMotion:boolean}) {
  const city=["city","palace","balcony"].includes(environment);
  const sky=environment==="sky";
  const garden=environment==="garden";
  const genie=environment==="genie";
  const sunrise=environment==="sunrise";
  return <group>
    <color attach="background" args={[sunrise?"#a65c5d":sky?"#07142d":garden?"#101c2b":"#080d22"]}/>
    <fog attach="fog" args={[sunrise?"#bd7770":sky?"#182747":"#18213a",10,34]}/>
    <ambientLight intensity={sunrise?1.35:0.72} color={sunrise?"#ffd6a0":"#b8c9ff"}/>
    <directionalLight position={[4,8,6]} intensity={sunrise?2.4:2.0} color={sunrise?"#ffbd79":"#ffe1ad"} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
    <pointLight position={[-5,3,1]} intensity={garden?24:15} color={garden?"#e98acb":"#e6a84f"} distance={18}/>
    <pointLight position={[5,1,-4]} intensity={12} color="#5ccac1" distance={16}/>
    <Stars radius={100} depth={55} count={sky?3000:1800} factor={4.2} saturation={0.45} fade speed={reducedMotion?0:0.35}/>
    <Sparkles count={sky?170:120} scale={[22,11,18]} size={2.6} speed={reducedMotion?0:0.16} color="#f5d69a"/>
    {sky&&<><Cloud position={[-5,2,-5]} opacity={0.3} speed={reducedMotion?0:0.12} /><Cloud position={[5,-1,-8]} opacity={0.22} speed={reducedMotion?0:0.1}/><Carpet onDiscover={onDiscover} reducedMotion={reducedMotion}/><SkyRiders reducedMotion={reducedMotion}/></>}
    {garden&&<Garden onDiscover={onDiscover} reducedMotion={reducedMotion}/>}
    {genie&&<GenieLamp onDiscover={onDiscover} reducedMotion={reducedMotion}/>}
    {city&&<><Cityscape/><Palace onDiscover={onDiscover}/></>}
    {!sky&&!genie&&!sunrise&&<FairytaleCharacters reducedMotion={reducedMotion}/>}
    {sunrise&&<><mesh position={[0,1,-10]}><sphereGeometry args={[2.8,40,32]}/><meshBasicMaterial color="#ffbd78"/></mesh><mesh position={[0,-1,-6]}><cylinderGeometry args={[12,14,1,64]}/><meshStandardMaterial color="#79504a"/></mesh><Cityscape/></>}
    <ContactShadows position={[0,-1.04,1]} opacity={0.35} scale={18} blur={2.6} far={8}/>
    <OrbitControls enablePan={false} enableZoom={false} enableRotate minPolarAngle={Math.PI/3.4} maxPolarAngle={Math.PI/2.08} autoRotate={!reducedMotion} autoRotateSpeed={0.12} rotateSpeed={0.28}/>
  </group>;
}

export default function WorldCanvas({environment,onDiscover,reducedMotion}:Props) {
  return <Canvas shadows camera={{position:[0,2.1,10],fov:42}} dpr={[1,1.6]} gl={{antialias:true,alpha:false,powerPreference:"high-performance"}}>
    <SceneWorld environment={environment} onDiscover={onDiscover} reducedMotion={reducedMotion}/>
  </Canvas>;
}
