import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

function NetworkNodes({ techniques, activeId, onHover }) {
  const groupRef = useRef();

  const nodePositions = useMemo(() => {
    return techniques.map((_, i) => {
      const angle = (i / techniques.length) * Math.PI * 2;
      const radius = 3;
      return [
        Math.cos(angle) * radius,
        Math.sin(angle) * 1.5,
        Math.sin(angle) * radius * 0.5,
      ];
    });
  }, [techniques]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      {nodePositions.map((pos, i) =>
        nodePositions.slice(i + 1, i + 3).map((pos2, j) => {
          const points = [new THREE.Vector3(...pos), new THREE.Vector3(...pos2)];
          const geo = new THREE.BufferGeometry().setFromPoints(points);
          return (
            <line key={`${i}-${j}`} geometry={geo}>
              <lineBasicMaterial color="#6a0dad" transparent opacity={0.2} />
            </line>
          );
        })
      )}
      {/* Nodes */}
      {techniques.map((tech, i) => (
        <NodeMesh
          key={tech.id}
          position={nodePositions[i]}
          color={tech.color}
          active={activeId === tech.id}
          index={i}
        />
      ))}
    </group>
  );
}

function NodeMesh({ position, color, active, index }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.5 + index;
    ref.current.scale.setScalar(active ? 1.5 + Math.sin(t * 3) * 0.2 : 1 + Math.sin(t * 2 + index) * 0.05);
  });

  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.25, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={active ? 3 : 1}
        transparent
        opacity={active ? 1 : 0.7}
      />
    </mesh>
  );
}

export default function TechniquesScene({ techniques, activeId }) {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 7], fov: 65 }} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.05} />
          <pointLight position={[0, 0, 5]} color="#6a0dad" intensity={2} />
          <pointLight position={[5, 5, 0]} color="#00f0ff" intensity={1} />
          <Stars radius={40} depth={50} count={1000} factor={2} saturation={0} fade speed={0.2} />
          <NetworkNodes techniques={techniques} activeId={activeId} />
        </Suspense>
      </Canvas>
    </div>
  );
}
