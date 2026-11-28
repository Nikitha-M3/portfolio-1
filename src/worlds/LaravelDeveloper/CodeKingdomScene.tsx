import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function seeded(seed: number): number {
  const x = Math.sin(seed * 23.17 + 11.9) * 43758.5453;
  return x - Math.floor(x);
}

export function CodeKingdomScene() {
  const reducedMotion = useReducedMotion();
  const stackRef = useRef<THREE.Group>(null!);
  const orbitRef = useRef<THREE.Group>(null!);
  const coreRef = useRef<THREE.Mesh>(null!);

  const packets = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * Math.PI * 2;
      const radius = 2.05 + (i % 2) * 0.35;
      const y = (seeded(i + 1) - 0.5) * 1.4;
      return { angle, radius, y, speed: 0.4 + (i % 3) * 0.15 };
    });
  }, []);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (stackRef.current) {
      const targetY = Math.PI / 5 + t * 0.14 + pointer.x * 0.35;
      const targetX = 0.28 + pointer.y * 0.2;
      stackRef.current.rotation.y = THREE.MathUtils.lerp(stackRef.current.rotation.y, targetY, 0.06);
      stackRef.current.rotation.x = THREE.MathUtils.lerp(stackRef.current.rotation.x, targetX, 0.06);
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y = -t * 0.35;
      orbitRef.current.rotation.z = Math.sin(t * 0.25) * 0.15;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.5;
      coreRef.current.rotation.x = t * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 8, 6]} intensity={1.8} color="#ffffff" />
      <pointLight position={[3.2, 1.5, 1.2]} intensity={3.2} distance={10} color="#f43f5e" />
      <pointLight position={[-3, -2, 2]} intensity={1.5} distance={10} color="#fb7185" />

      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.15} floatIntensity={0.35}>
        <group position={[3.1, 0.05, -2.0]} ref={stackRef}>
          {/* Isometric architectural server / application layers */}
          {[-0.78, 0, 0.78].map((y, idx) => {
            const size = 2.15 - idx * 0.22;
            const isMiddle = idx === 1;
            return (
              <group key={idx} position={[0, y, 0]}>
                <RoundedBox args={[size, 0.14, size]} radius={0.04} smoothness={4}>
                  <meshPhysicalMaterial
                    color={isMiddle ? '#27121b' : '#18181f'}
                    metalness={0.82}
                    roughness={0.22}
                    clearcoat={1}
                    clearcoatRoughness={0.12}
                    emissive={isMiddle ? '#f43f5e' : '#881337'}
                    emissiveIntensity={isMiddle ? 0.35 : 0.14}
                  />
                </RoundedBox>
                {/* Glowing edge trim */}
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[size + 0.02, 0.025, size + 0.02]} />
                  <meshStandardMaterial
                    color="#fda4af"
                    emissive="#f43f5e"
                    emissiveIntensity={isMiddle ? 1.8 : 0.9}
                    transparent
                    opacity={0.75}
                  />
                </mesh>
              </group>
            );
          })}

          {/* Central glowing core prism */}
          <mesh ref={coreRef} position={[0, 0, 0]}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshPhysicalMaterial
              color="#fda4af"
              emissive="#f43f5e"
              emissiveIntensity={1.4}
              metalness={0.3}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>

          {/* Vertical bus pillars */}
          {[
            [-0.75, -0.75],
            [0.75, -0.75],
            [-0.75, 0.75],
            [0.75, 0.75],
          ].map(([x, z], idx) => (
            <mesh key={idx} position={[x, 0, z]}>
              <cylinderGeometry args={[0.016, 0.016, 1.56, 8]} />
              <meshStandardMaterial
                color="#fda4af"
                emissive="#f43f5e"
                emissiveIntensity={0.9}
                transparent
                opacity={0.55}
              />
            </mesh>
          ))}

          {/* Orbiting API packets */}
          <group ref={orbitRef}>
            <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
              <torusGeometry args={[2.25, 0.012, 16, 100]} />
              <meshStandardMaterial
                color="#fda4af"
                emissive="#f43f5e"
                emissiveIntensity={0.8}
                transparent
                opacity={0.4}
              />
            </mesh>
            {packets.map((p, idx) => (
              <mesh
                key={idx}
                position={[
                  Math.cos(p.angle) * p.radius,
                  p.y,
                  Math.sin(p.angle) * p.radius,
                ]}
              >
                <boxGeometry args={[0.1, 0.1, 0.1]} />
                <meshStandardMaterial
                  color="#fda4af"
                  emissive="#f43f5e"
                  emissiveIntensity={1.5}
                  metalness={0.5}
                  roughness={0.2}
                />
              </mesh>
            ))}
          </group>
        </group>
      </Float>

      <Sparkles
        count={65}
        scale={[14, 8, 6]}
        size={1.6}
        speed={reducedMotion ? 0 : 0.35}
        opacity={0.45}
        color="#fda4af"
      />
    </>
  );
}
