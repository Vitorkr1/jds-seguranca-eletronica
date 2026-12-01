import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Decal } from '@react-three/drei';
import { TextureLoader, MathUtils } from 'three';
import type { Group } from 'three';

function Model({ progress }: { progress: React.MutableRefObject<number> }) {
  const group = useRef<Group>(null);
  const logo = useLoader(TextureLoader, '/images/jds-logo.webp');
  useFrame((state, delta) => { if (group.current) { group.current.rotation.y = MathUtils.damp(group.current.rotation.y, progress.current * 1.6 - .8, 4, delta); const lamp = group.current.getObjectByName('lamp'); if (lamp) { const material = (lamp as any).material; material.emissiveIntensity = 1.1 + .35 * Math.sin(state.clock.elapsedTime * 2); } } });
  return <group ref={group} position={[0, -1.7, 0]}>
    <mesh position={[0, .06, 0]}><cylinderGeometry args={[.42, .48, .12, 48]} /><meshStandardMaterial color="#172235" metalness={.8} roughness={.3} /></mesh>
    <mesh position={[0, .83, 0]}><cylinderGeometry args={[.28, .28, 1.42, 40]} /><meshStandardMaterial color="#173c86" metalness={.35} roughness={.3} /></mesh>
    <mesh position={[0, 1.83, 0]}><cylinderGeometry args={[.28, .28, .58, 40]} /><meshStandardMaterial color="#e8eef4" metalness={.2} roughness={.3} /><Decal position={[0,0,.281]} rotation={[0,0,0]} scale={[.46,.23,.1]} map={logo} /></mesh>
    <mesh position={[0, 2.65, 0]}><cylinderGeometry args={[.28, .28, 1.06, 40]} /><meshStandardMaterial color="#b9192d" metalness={.35} roughness={.3} /></mesh>
    <mesh position={[0, 3.26, 0]}><cylinderGeometry args={[.3, .3, .1, 40]} /><meshStandardMaterial color="#b9192d" metalness={.4} /></mesh>
    <mesh name="lamp" position={[0, 3.43, 0]}><cylinderGeometry args={[.2, .22, .25, 32]} /><meshStandardMaterial color="#1676d9" emissive="#0868db" emissiveIntensity={1.1} transparent opacity={.9} /></mesh>
    {[-1,1].flatMap(side => [2.62, 2.98].map(height => <group key={`${side}-${height}`} position={[side*.47,height,0]} rotation={[0,0,-side*.12]}>
      <mesh rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.13,.13,.4,28]} /><meshStandardMaterial color="#e8edf5" metalness={.25} roughness={.32} /></mesh>
      <mesh position={[side*.205,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.1,.1,.025,24]} /><meshStandardMaterial color="#101d2e" metalness={.5} roughness={.2} /></mesh>
    </group>))}
  </group>;
}
export default function Totem3D({ progress }: { progress: React.MutableRefObject<number> }) {
  useEffect(() => {}, []);
  return <Canvas camera={{ position: [4,2.2,5], fov: 37 }} dpr={[1,1.4]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} aria-hidden="true"><ambientLight intensity={1.5}/><directionalLight position={[5,7,6]} intensity={3}/><directionalLight position={[-4,3,-3]} color="#8ebcff" intensity={2}/><Model progress={progress}/></Canvas>;
}
