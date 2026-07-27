import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Particle Field with Mouse Reaction
function InteractiveParticles({ count = 1200 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color('#00f2fe');
    const purple = new THREE.Color('#7f00ff');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 35;

      const mixedColor = cyan.clone().lerp(purple, Math.random());
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime() * 0.15;
    pointsRef.current.rotation.y = time;
    pointsRef.current.rotation.x = time * 0.5;

    // Subtle pointer parallax tilt
    const { x, y } = state.pointer;
    pointsRef.current.rotation.x += (y * 0.05 - pointsRef.current.rotation.x) * 0.05;
    pointsRef.current.rotation.y += (x * 0.05 - pointsRef.current.rotation.y) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Floating Cyberpunk Wireframe Geometries
function FloatingShapes() {
  const mesh1 = useRef();
  const mesh2 = useRef();
  const mesh3 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh1.current) {
      mesh1.current.rotation.x = t * 0.3;
      mesh1.current.rotation.y = t * 0.4;
    }
    if (mesh2.current) {
      mesh2.current.rotation.x = -t * 0.2;
      mesh2.current.rotation.z = t * 0.3;
    }
    if (mesh3.current) {
      mesh3.current.rotation.y = t * 0.5;
      mesh3.current.rotation.z = -t * 0.2;
    }
  });

  return (
    <>
      {/* Top Right Floating Icosahedron */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={[6, 3, -4]}>
        <mesh ref={mesh1}>
          <icosahedronGeometry args={[1.8, 1]} />
          <meshBasicMaterial color="#00f2fe" wireframe transparent opacity={0.25} />
        </mesh>
      </Float>

      {/* Bottom Left TorusKnot */}
      <Float speed={1.8} rotationIntensity={2} floatIntensity={1.5} position={[-7, -4, -6]}>
        <mesh ref={mesh2}>
          <torusKnotGeometry args={[1.4, 0.4, 100, 16]} />
          <meshBasicMaterial color="#7f00ff" wireframe transparent opacity={0.3} />
        </mesh>
      </Float>

      {/* Center Background Octahedron */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={2.5} position={[0, -1, -8]}>
        <mesh ref={mesh3}>
          <octahedronGeometry args={[2.5, 0]} />
          <meshBasicMaterial color="#e100ff" wireframe transparent opacity={0.15} />
        </mesh>
      </Float>
    </>
  );
}

export default function ThreeCanvas() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} color="#7f00ff" intensity={2} />
        
        <InteractiveParticles count={1500} />
        <FloatingShapes />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
}
