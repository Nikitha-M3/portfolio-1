import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CyberTestingScene() {
  const reducedMotion = useReducedMotion();
  const groupRef = useRef<THREE.Group>(null!);
  const outerRingRef = useRef<THREE.Mesh>(null!);
  const innerRingRef = useRef<THREE.Mesh>(null!);
  const scanRingRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      const targetY = t * 0.16 + pointer.x * 0.35;
      const targetX = Math.sin(t * 0.25) * 0.14 + pointer.y * 0.2;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.24;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = t * 0.32;
      innerRingRef.current.rotation.x = t * 0.18;
    }
    if (scanRingRef.current) {
      scanRingRef.current.position.y = Math.sin(t * 1.4) * 1.35;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 8, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[3.2, 1.4, 1.5]} intensity={3.2} distance={11} color="#38bdf8" />
      <pointLight position={[-2.5, -1.5, 2]} intensity={1.6} distance={10} color="#34d399" />

      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.14} floatIntensity={0.35}>
        <group position={[3.15, 0.12, -2]} ref={groupRef}>
          {/* Crystalline verification core */}
          <mesh>
            <icosahedronGeometry args={[1.38, 1]} />
            <meshPhysicalMaterial
              color="#0c2438"
              emissive="#0284c7"
              emissiveIntensity={0.28}
              metalness={0.65}
              roughness={0.16}
              clearcoat={1}
              clearcoatRoughness={0.1}
              flatShading
            />
          </mesh>

          {/* Precision wireframe shield cage */}
          <mesh scale={1.12}>
            <icosahedronGeometry args={[1.4, 1]} />
            <meshStandardMaterial
              color="#7dd3fc"
              emissive="#38bdf8"
              emissiveIntensity={0.9}
              wireframe
              transparent
              opacity={0.28}
            />
          </mesh>

          {/* Horizontal sweeping laser scan ring */}
          <mesh ref={scanRingRef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.72, 0.015, 16, 80]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#10b981"
              emissiveIntensity={2.0}
              transparent
              opacity={0.75}
            />
          </mesh>

          {/* Outer gyroscopic ring + orbiting probe */}
          <group ref={outerRingRef} rotation={[Math.PI / 2.4, 0.3, 0]}>
            <mesh>
              <torusGeometry args={[2.35, 0.016, 16, 100]} />
              <meshStandardMaterial
                color="#7dd3fc"
                emissive="#38bdf8"
                emissiveIntensity={0.85}
                metalness={0.8}
                roughness={0.2}
                transparent
                opacity={0.5}
              />
            </mesh>
            <mesh position={[2.35, 0, 0]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={2} />
            </mesh>
            <mesh position={[-2.35, 0, 0]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={2} />
            </mesh>
          </group>

          {/* Inner tilted verification ring */}
          <mesh ref={innerRingRef} rotation={[0.6, 0.8, 0]}>
            <torusGeometry args={[1.95, 0.01, 16, 90]} />
            <meshStandardMaterial
              color="#bae6fd"
              emissive="#38bdf8"
              emissiveIntensity={0.6}
              transparent
              opacity={0.35}
            />
          </mesh>
        </group>
      </Float>

      <Sparkles
        count={65}
        scale={[14, 8, 6]}
        size={1.6}
        speed={reducedMotion ? 0 : 0.35}
        opacity={0.45}
        color="#7dd3fc"
      />
    </>
  );
}
