import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function CursedEnergyParticles({ count = 800, color = '#6a0dad', mousePos }) {
  const mesh = useRef();
  const { viewport } = useThree();

  const [positions, velocities, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      vel[i * 3] = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 2] = 0;
      sz[i] = Math.random() * 4 + 1;
    }
    return [pos, vel, sz];
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const pos = mesh.current.geometry.attributes.position.array;
    const t = state.clock.elapsedTime;

    const mx = mousePos?.current?.x ?? 0;
    const my = mousePos?.current?.y ?? 0;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      // Mouse attraction
      const dx = mx * 10 - pos[ix];
      const dy = my * 10 - pos[ix + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);
      const influence = Math.min(0.0006, 0.006 / (dist + 1));

      pos[ix] += velocities[ix] + dx * influence + Math.sin(t * 0.5 + i) * 0.001;
      pos[ix + 1] += velocities[ix + 1] + dy * influence + Math.cos(t * 0.4 + i * 0.5) * 0.001;
      pos[ix + 2] += Math.sin(t * 0.3 + i * 0.2) * 0.002;

      // Wrap around
      if (pos[ix] > 12) pos[ix] = -12;
      if (pos[ix] < -12) pos[ix] = 12;
      if (pos[ix + 1] > 8) pos[ix + 1] = -8;
      if (pos[ix + 1] < -8) pos[ix + 1] = 8;
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
    mesh.current.rotation.z = t * 0.02;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color={color}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function FloatingOrb({ position = [0, 0, 0], color = '#6a0dad', scale = 1 }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.3;
    ref.current.rotation.y = t * 0.5;
    ref.current.rotation.x = Math.sin(t * 0.3) * 0.2;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <icosahedronGeometry args={[0.4, 2]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        wireframe
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

export function EnergyRing({ position = [0, 0, 0], color = '#00f0ff', radius = 2 }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.8;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
  });

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[radius, 0.02, 8, 60]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

export function FloatingCube({ position, color = '#6a0dad' }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.4;
    ref.current.rotation.y = t * 0.3;
    ref.current.position.y = position[1] + Math.sin(t * 0.6 + position[0]) * 0.4;
  });

  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        wireframe
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}
