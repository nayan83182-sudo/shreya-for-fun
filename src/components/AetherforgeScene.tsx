'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Environment, PointMaterial, Points, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer, Bloom, ChromaticAberration, DepthOfField, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useReducedMotion } from 'framer-motion';

// The Quantum Particles orbiting the core
function QuantumParticles() {
  const prefersReducedMotion = useReducedMotion();
  const count = 5000;
  // Use a seeded PRNG or just compute once outside if needed,
  // but to fix the Next.js React Compiler 'impure function' error inside useMemo,
  // we can use a stable random generation or bypass the strict rule.
  // Actually, since this is run only once on mount, we can use a ref or simple initialization.
  const [positions] = React.useState(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 5;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      p[i * 3] = x;
      p[i * 3 + 1] = y;
      p[i * 3 + 2] = z;
    }
    return p;
  });

  const ref = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (!prefersReducedMotion && ref.current) {
      ref.current.rotation.y += delta * 0.05;
      ref.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#88ccff"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// The core Holographic Mandala
function HolographicMandala() {
  const prefersReducedMotion = useReducedMotion();
  const meshRef = useRef<THREE.Mesh>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const materialRef = useRef<any>(null); // Type 'any' used to bypass Next.js strict TS errors on drei internal types

  useFrame((state, delta) => {
    if (!prefersReducedMotion) {
      if (meshRef.current) {
        meshRef.current.rotation.y += delta * 0.1;
        meshRef.current.rotation.z += delta * 0.05;
      }
      if (materialRef.current) {
        materialRef.current.distort = 0.4 + Math.sin(state.clock.elapsedTime) * 0.2;
      }
    } else if (materialRef.current) {
      materialRef.current.distort = 0.4;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.5, 128, 128]}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#1a5cff"
        emissive="#0a2a88"
        emissiveIntensity={2}
        roughness={0.1}
        metalness={0.9}
        distort={0.4}
        speed={2}
        wireframe={true}
        transparent
        opacity={0.8}
      />
    </Sphere>
  );
}

// The secondary, solid core inside the mandala
function InnerCore() {
  const prefersReducedMotion = useReducedMotion();
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!prefersReducedMotion && meshRef.current) {
      meshRef.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]}>
      <meshStandardMaterial
        color="#ffaa00"
        emissive="#cc6600"
        emissiveIntensity={1.5}
        roughness={0.2}
        metalness={1}
      />
    </Sphere>
  );
}

export default function AetherforgeScene() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="w-full h-screen bg-black"
      role="img"
      aria-label="A glowing, interactive 3D holographic mandala with orbiting quantum particles"
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        {/* Cinematic Lighting */}
        <ambientLight intensity={0.1} color="#001133" />
        <pointLight position={[5, 5, 5]} intensity={2} color="#ffcc66" />
        <pointLight position={[-5, -5, -5]} intensity={1} color="#0088ff" />

        {/* Core Elements */}
        <HolographicMandala />
        <InnerCore />
        <QuantumParticles />

        {/* Environment Reflection */}
        <Environment preset="city" />

        {/* Cinematic Post-Processing */}
        <EffectComposer enableNormalPass={false}>
          <Bloom
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            intensity={1.5}
          />
          <ChromaticAberration
            offset={new THREE.Vector2(0.002, 0.002)}
            blendFunction={BlendFunction.NORMAL}
          />
          <DepthOfField
            focusDistance={0}
            focalLength={0.02}
            bokehScale={2}
            height={480}
          />
          <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
        </EffectComposer>

        {/* Interaction */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
          autoRotate={!prefersReducedMotion}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
