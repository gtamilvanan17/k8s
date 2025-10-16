
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

const Gear = ({ position, size, speed, color }: { position: [number, number, number], size: number, speed: number, color: string }) => {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.z += speed;
    }
  });

  // Create gear shape using cylinderGeometry with segments for teeth effect
  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[size, size, 0.2, 12]} />
      <meshStandardMaterial color={color} />
      {/* Gear teeth */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 12) * Math.PI * 2) * (size + 0.1),
            0,
            Math.sin((i / 12) * Math.PI * 2) * (size + 0.1)
          ]}
          rotation={[0, (i / 12) * Math.PI * 2, 0]}
        >
          <boxGeometry args={[0.1, 0.3, 0.1]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </mesh>
  );
};

export const AnimatedGears = () => {
  return (
    <div className="absolute right-0 top-0 w-64 h-64 opacity-20">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        
        <Gear position={[0, 0, 0]} size={1.2} speed={0.02} color="#3B82F6" />
        <Gear position={[1.8, 0, 0]} size={0.8} speed={-0.025} color="#F59E0B" />
        <Gear position={[-1.5, 1.2, 0]} size={0.6} speed={0.03} color="#10B981" />
      </Canvas>
    </div>
  );
};
