import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef } from 'react';

function RotatingSphere() {
  const sphereRef = useRef(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (sphereRef.current) {
      sphereRef.current.rotation.y = elapsed * 0.18;
      sphereRef.current.rotation.x = elapsed * 0.08;
      // organic floating: Y-axis (up/down) and Z-axis (forward/backward)
      sphereRef.current.position.y = Math.sin(elapsed * 1.5) * 0.15;
      sphereRef.current.position.z = Math.sin(elapsed * 1.0) * 0.4;
    }
  });

  return (
    <mesh ref={sphereRef} scale={1.8}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshStandardMaterial 
        color="#a855f7" 
        wireframe 
        roughness={0.1}
        metalness={0.8}
        emissive="#3b82f6"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-[320px] md:h-[400px] relative cursor-pointer">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 75 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[2, 5, 2]} intensity={2.5} color="#a855f7" />
        <pointLight position={[-2, -2, -2]} intensity={1.5} color="#3b82f6" />
        <RotatingSphere />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      <div className="absolute inset-0 bg-radial-gradient from-accent-purple/10 to-transparent blur-3xl pointer-events-none -z-10" />
    </div>
  );
}
