
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

const RotatingCube = ({ position, color, scale }: { position: [number, number, number], color: string, scale: number }) => {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

const FloatingRobot = ({ position }: { position: [number, number, number] }) => {
  const groupRef = useRef<any>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Robot body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 1.2, 0.6]} />
        <meshStandardMaterial color="#4F46E5" />
      </mesh>
      {/* Robot head */}
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="#6366F1" />
      </mesh>
      {/* Robot arms */}
      <mesh position={[-0.6, 0.2, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial color="#4F46E5" />
      </mesh>
      <mesh position={[0.6, 0.2, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.3]} />
        <meshStandardMaterial color="#4F46E5" />
      </mesh>
    </group>
  );
};

export const FloatingCubes = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF6B35" />
        
        {/* Floating automation cubes */}
        <RotatingCube position={[-4, 2, -2]} color="#3B82F6" scale={0.8} />
        <RotatingCube position={[4, -1, -3]} color="#F59E0B" scale={0.6} />
        <RotatingCube position={[-2, -2, -1]} color="#10B981" scale={0.7} />
        <RotatingCube position={[3, 3, -4]} color="#EF4444" scale={0.5} />
        <RotatingCube position={[0, -3, -2]} color="#8B5CF6" scale={0.9} />
        
        {/* Central floating robot */}
        <FloatingRobot position={[0, 0, 0]} />
        
        {/* Additional small cubes for depth */}
        <RotatingCube position={[-6, 0, -5]} color="#06B6D4" scale={0.4} />
        <RotatingCube position={[5, 1, -6]} color="#F97316" scale={0.3} />
      </Canvas>
    </div>
  );
};
