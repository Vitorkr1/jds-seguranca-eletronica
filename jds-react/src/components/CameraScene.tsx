import { Suspense, useEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { CanvasTexture, MathUtils, SRGBColorSpace, TextureLoader } from 'three';
import type { Group } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { CameraPose } from './camera-types';

type SceneProps = {
  target: RefObject<CameraPose>;
  onReady: (invalidate: () => void) => void;
  onFailure: () => void;
};

function BodyBox({ size, radius = .12, color, position, metalness = .15 }: {
  size: [number, number, number]; radius?: number; color: string;
  position: [number, number, number]; metalness?: number;
}) {
  const geometry = useMemo(() => new RoundedBoxGeometry(...size, 3, radius), [size[0], size[1], size[2], radius]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh position={position} geometry={geometry}><meshStandardMaterial color={color} roughness={.32} metalness={metalness} /></mesh>;
}

function CameraAssembly({ target }: Pick<SceneProps, 'target'>) {
  const assembly = useRef<Group>(null);
  const { invalidate } = useThree();
  const logo = useLoader(TextureLoader, '/images/jds-logo.webp');
  logo.colorSpace = SRGBColorSpace;
  useFrame((_state, delta) => {
    if (!assembly.current) return;
    const horizontal = -.15 + target.current.horizontal * .65 + target.current.view * .5;
    const vertical = .12 + target.current.vertical * .32;
    const rotation = assembly.current.rotation;
    rotation.y = MathUtils.damp(rotation.y, horizontal, 7, Math.min(delta, .05));
    rotation.x = MathUtils.damp(rotation.x, vertical, 7, Math.min(delta, .05));
    if (Math.abs(rotation.y - horizontal) + Math.abs(rotation.x - vertical) > .0005) invalidate();
  });
  return <group ref={assembly} rotation={[.12, -.15, -.06]} position={[0, .15, 0]} scale={1.15}>
    <BodyBox size={[1.48, 1.24, 2.42]} position={[0, .12, -.1]} color="#f1f3f7" />
    <BodyBox size={[1.7, .14, 2.66]} radius={.065} position={[0, .81, -.04]} color="#fbfcff" />
    <BodyBox size={[1.39, 1.14, .26]} radius={.15} position={[0, .12, 1.17]} color="#152235" metalness={.4} />
    <mesh position={[0, .16, 1.325]}><torusGeometry args={[.414, .025, 12, 64]} /><meshStandardMaterial color="#5b697a" roughness={.24} metalness={.9} /></mesh>
    <mesh position={[0, .16, 1.345]}><circleGeometry args={[.385, 64]} /><meshStandardMaterial color="#071321" roughness={.17} metalness={.8} /></mesh>
    <mesh position={[0, .16, 1.365]}><torusGeometry args={[.32, .019, 10, 64]} /><meshStandardMaterial color="#183d68" metalness={.8} roughness={.12} /></mesh>
    <mesh position={[0, .16, 1.39]} scale={[1, 1, .18]}><sphereGeometry args={[.29, 40, 24]} /><meshPhysicalMaterial color="#12365d" metalness={.4} roughness={.07} clearcoat={1} clearcoatRoughness={.03} /></mesh>
    <mesh position={[-.09, .26, 1.445]} scale={[1, .45, .2]}><sphereGeometry args={[.065, 20, 12]} /><meshBasicMaterial color="#b8dcff" transparent opacity={.72} /></mesh>
    <mesh position={[.09, .05, 1.445]}><circleGeometry args={[.034, 20]} /><meshBasicMaterial color="#6f91b5" /></mesh>
    {[-1, 1].flatMap(horizontal => [-1, 1].map(vertical => <mesh key={`${horizontal}-${vertical}`} position={[horizontal * .56, .12 + vertical * .43, 1.315]}><circleGeometry args={[.027, 12]} /><meshStandardMaterial color="#6c7786" metalness={.8} roughness={.35} /></mesh>))}
    <mesh position={[.749, .17, -.16]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[.96, .48]} /><meshBasicMaterial map={logo} transparent toneMapped={false} /></mesh>
    <mesh position={[-.749, .17, -.16]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[.96, .48]} /><meshBasicMaterial map={logo} transparent toneMapped={false} /></mesh>
    <BodyBox size={[1.34, .025, .035]} radius={.01} position={[0, .74, 1.245]} color="#c52a3a" />
    <mesh position={[0, -.66, -.55]}><sphereGeometry args={[.22, 28, 20]} /><meshStandardMaterial color="#c9d1dc" metalness={.55} roughness={.3} /></mesh>
    <mesh position={[0, -.99, -.55]} rotation={[.25, 0, 0]}><cylinderGeometry args={[.1, .13, .58, 28]} /><meshStandardMaterial color="#eef1f6" metalness={.3} roughness={.3} /></mesh>
    <mesh position={[0, -1.29, -.62]}><cylinderGeometry args={[.41, .47, .12, 48]} /><meshStandardMaterial color="#e6ebf3" metalness={.25} roughness={.35} /></mesh>
  </group>;
}

function ProductShadow() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128; canvas.height = 128;
    const context = canvas.getContext('2d')!;
    const gradient = context.createRadialGradient(64, 64, 5, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(8, 30, 58, .38)');
    gradient.addColorStop(1, 'rgba(8, 30, 58, 0)');
    context.fillStyle = gradient; context.fillRect(0, 0, 128, 128);
    return new CanvasTexture(canvas);
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return <mesh position={[0, -1.61, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[5.4, 4.2]} /><meshBasicMaterial map={texture} transparent depthWrite={false} /></mesh>;
}

function Ready({ onReady, onFailure }: Pick<SceneProps, 'onReady' | 'onFailure'>) {
  const invalidate = useThree(state => state.invalidate);
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => { onReady(invalidate); invalidate(); }, [invalidate, onReady]);
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); onFailure(); };
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [canvas, onFailure]);
  return null;
}

export default function CameraScene({ target, onReady, onFailure }: SceneProps) {
  return <Canvas className="camera-canvas" aria-hidden="true" frameloop="demand" dpr={[1, 1.5]} camera={{ position: [3.1, 1.8, 5.5], fov: 36 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
    <ambientLight intensity={1.1} />
    <hemisphereLight args={['#f0f5ff', '#8da2bd', 2]} />
    <directionalLight position={[4, 6, 5]} intensity={4} color="#ffffff" />
    <directionalLight position={[-4, 2, -3]} intensity={3} color="#9fc5ff" />
    <pointLight position={[0, 0, 5]} intensity={12} color="#d1e5ff" />
    <Suspense fallback={null}><CameraAssembly target={target} /><ProductShadow /><Ready onReady={onReady} onFailure={onFailure} /></Suspense>
  </Canvas>;
}
