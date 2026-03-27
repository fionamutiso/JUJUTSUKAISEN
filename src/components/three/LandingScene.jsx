import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import { CursedEnergyParticles, FloatingOrb, EnergyRing } from './Particles';
import * as THREE from 'three';

function CameraRig({ mousePos }) {
  const { camera } = useThree();
  useFrame(() => {
    const mx = mousePos?.current?.x ?? 0;
    const my = mousePos?.current?.y ?? 0;
    camera.position.x += (mx * 1.5 - camera.position.x) * 0.04;
    camera.position.y += (-my * 1.0 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function CentralCursedEnergy() {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.3;
    ref.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.05);
  });

  return (
    <group ref={ref}>
      <mesh>
        <octahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial
          color="#6a0dad"
          emissive="#6a0dad"
          emissiveIntensity={1.5}
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>
      <mesh scale={1.4}>
        <octahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

export default function LandingScene({ mousePos }) {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <CameraRig mousePos={mousePos} />
          <ambientLight intensity={0.1} />
          <pointLight position={[0, 0, 0]} color="#6a0dad" intensity={3} distance={8} />
          <pointLight position={[4, 3, 2]} color="#00f0ff" intensity={1.5} distance={10} />
          <pointLight position={[-4, -3, -2]} color="#8b0000" intensity={1} distance={10} />

          <Stars radius={40} depth={50} count={2000} factor={3} saturation={0} fade speed={0.5} />

          <CursedEnergyParticles count={600} color="#6a0dad" mousePos={mousePos} />
          <CursedEnergyParticles count={200} color="#00f0ff" mousePos={mousePos} />

          <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
            <CentralCursedEnergy />
          </Float>

          <FloatingOrb position={[-4, 2, -1]} color="#6a0dad" scale={0.8} />
          <FloatingOrb position={[4, -2, -2]} color="#00f0ff" scale={0.6} />
          <FloatingOrb position={[2, 3, -3]} color="#8b0000" scale={0.5} />

          <EnergyRing position={[0, 0, 0]} color="#6a0dad" radius={2.5} />
          <EnergyRing position={[0, 0, 0]} color="#00f0ff" radius={3.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
