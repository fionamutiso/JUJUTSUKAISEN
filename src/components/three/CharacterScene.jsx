import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function EnergyOrb({ color }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.5;
    ref.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return (
    <group ref={ref}>
      <Sphere args={[1.2, 32, 32]}>
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.3}
        />
      </Sphere>
      <Sphere args={[0.8, 16, 16]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          wireframe
          transparent
          opacity={0.7}
        />
      </Sphere>
    </group>
  );
}

function TechniqueParticles({ color, active }) {
  const ref = useRef();
  const count = 300;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    const r = active ? (Math.random() * 4 + 1) : (Math.random() * 2 + 0.5);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={active ? 0.06 : 0.04}
        color={color}
        transparent
        opacity={active ? 0.9 : 0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function FloatingRunes() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  const positions = [
    [-3, 1, -1], [3, -1, -2], [-2, -2, 1], [2.5, 2, 0],
    [-1.5, 2.5, -2], [1, -2.5, 1], [-3.5, 0, 0], [3.5, 0.5, -1]
  ];

  return (
    <group ref={group}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos} rotation={[Math.random(), Math.random(), Math.random()]}>
          <torusGeometry args={[0.15, 0.02, 6, 20]} />
          <meshStandardMaterial
            color="#6a0dad"
            emissive="#6a0dad"
            emissiveIntensity={1.5}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function CharacterScene({ character, techniqueActive }) {
  const color = character?.energyColor || '#6a0dad';

  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.05} />
          <pointLight position={[0, 0, 3]} color={color} intensity={techniqueActive ? 8 : 3} distance={12} />
          <pointLight position={[3, 2, 0]} color="#00f0ff" intensity={1} distance={8} />
          <pointLight position={[-3, -2, 0]} color={color} intensity={1} distance={8} />

          <Stars radius={30} depth={50} count={1500} factor={3} saturation={0} fade speed={0.3} />

          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
            <EnergyOrb color={color} />
          </Float>

          <TechniqueParticles color={color} active={techniqueActive} />
          {techniqueActive && <TechniqueParticles color="#00f0ff" active={true} />}
          <FloatingRunes />
        </Suspense>
      </Canvas>
    </div>
  );
}
