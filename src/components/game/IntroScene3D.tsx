import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { Character } from '../../types';

function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export interface IntroScene3DProps {
  characters: Character[];
  showCards?: boolean;
  hoveredWorld: string | null;
}

export function IntroScene3D({ characters, hoveredWorld }: IntroScene3DProps) {
  const reducedMotion = useReducedMotion();
  const groupRef = useRef<THREE.Group>(null!);
  const pointsRef = useRef<THREE.Points>(null!);

  const activeColor = useMemo(() => {
    return characters.find((c) => c.id === hoveredWorld)?.color ?? '#a1a1aa';
  }, [characters, hoveredWorld]);

  const positions = useMemo(() => {
    const count = 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (seeded(i * 3 + 1) - 0.5) * 26;
      arr[i * 3 + 1] = (seeded(i * 3 + 2) - 0.5) * 16;
      arr[i * 3 + 2] = (seeded(i * 3 + 3) - 0.5) * 14 - 4;
    }
    return arr;
  }, []);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.z = t * 0.04;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.12,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.16,
        0.04
      );
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.02;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <group ref={groupRef} position={[0, 0.2, -3]}>
        <mesh rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[4.6, 0.008, 16, 120]} />
          <meshBasicMaterial color={activeColor} transparent opacity={0.22} />
        </mesh>
        <mesh rotation={[-Math.PI / 3, -0.3, 0]}>
          <torusGeometry args={[6.4, 0.006, 16, 120]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.08} />
        </mesh>
      </group>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color={activeColor}
          transparent
          opacity={0.35}
          sizeAttenuation
        />
      </points>
    </>
  );
}
