import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Grid, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import { animateCameraEntry } from '../../animations/gsapTransitions';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CharacterBillboard } from '../common/CharacterBillboard';
import type { Character } from '../../types';

function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createIntroParticles(count: number) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      x: (seeded(i * 5 + 1) - 0.5) * 34,
      y: (seeded(i * 5 + 2) - 0.5) * 20,
      z: -25 + seeded(i * 5 + 3) * 32,
      speed: 0.4 + seeded(i * 5 + 4) * 0.9,
      offset: seeded(i * 5 + 5) * Math.PI * 2,
    });
  }
  return arr;
}

function ArcadeParticles({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const reducedMotion = useReducedMotion();
  const particles = useMemo(() => createIntroParticles(count), [count]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const tBase = clock.getElapsedTime();
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const t = reducedMotion ? p.offset : tBase * p.speed + p.offset;
      dummy.position.set(p.x + Math.sin(t) * 0.4, p.y + Math.cos(t * 0.8) * 0.4, p.z);
      dummy.scale.setScalar(0.045 + Math.sin(t * 2) * 0.015);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={0.65} />
    </instancedMesh>
  );
}

function ArcadeRunwayTrack() {
  const coinsRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (!coinsRef.current || reducedMotion) return;
    coinsRef.current.children.forEach((child, idx) => {
      child.rotation.y = clock.getElapsedTime() * 2 + idx;
    });
  });

  return (
    <group position={[0, -2.5, 0]}>
      <Grid
        args={[60, 60]}
        cellSize={1.2}
        cellThickness={0.7}
        cellColor="#00f0ff"
        sectionSize={6}
        sectionThickness={1.4}
        sectionColor="#a855f7"
        fadeDistance={34}
        fadeStrength={1.5}
        infiniteGrid
      />
      {[-3.6, 0, 3.6].map((laneX, idx) => (
        <mesh key={idx} position={[laneX, 0.02, -4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.14, 34]} />
          <meshBasicMaterial
            color={idx === 0 ? '#00f0ff' : idx === 1 ? '#ff6b35' : '#a855f7'}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
      <group ref={coinsRef}>
        {[-3.6, 0, 3.6].map((laneX, li) =>
          [-2, -6, -10].map((zPos, zi) => (
            <mesh key={`${li}-${zi}`} position={[laneX, 0.55, zPos]}>
              <cylinderGeometry args={[0.24, 0.24, 0.06, 16]} />
              <meshStandardMaterial
                color="#ffd700"
                emissive="#ff9900"
                emissiveIntensity={0.45}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          ))
        )}
      </group>
    </group>
  );
}

function PortalRings({ highlightedColor }: { highlightedColor: string }) {
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);
  const ring3 = useRef<THREE.Mesh>(null!);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    ring1.current.rotation.x = t * 0.28;
    ring1.current.rotation.y = t * 0.18;
    ring2.current.rotation.y = -t * 0.24;
    ring2.current.rotation.z = t * 0.14;
    ring3.current.rotation.x = -t * 0.15;
    ring3.current.rotation.z = -t * 0.22;
  });

  return (
    <group position={[0, 0.3, -4]}>
      <mesh ref={ring1}>
        <torusGeometry args={[5.8, 0.03, 16, 96]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[7.4, 0.03, 16, 96]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[9.0, 0.035, 16, 96]} />
        <meshBasicMaterial color={highlightedColor} transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

interface IntroScene3DProps {
  characters: Character[];
  showCards: boolean;
  hoveredWorld: string | null;
}

export function IntroScene3D({ characters, showCards, hoveredWorld }: IntroScene3DProps) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const { camera } = useThree();

  useEffect(() => {
    animateCameraEntry(camera, [0, 0.6, 13.5], [0, 3, 7], reducedMotion);
  }, [camera, reducedMotion]);

  useFrame((state) => {
    if (reducedMotion) return;
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, state.pointer.x * 0.9, 0.04);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, 0.6 + state.pointer.y * 0.45, 0.04);
    cam.lookAt(0, 0, -2);
  });

  const activeColor = characters.find((c) => c.id === hoveredWorld)?.color ?? '#ff6b35';

  return (
    <>
      <color attach="background" args={['#03050a']} />
      <fog attach="fog" args={['#03050a', 14, 42]} />

      <ambientLight intensity={0.45} />
      <pointLight position={[10, 8, 10]} intensity={1.4} color="#00f0ff" />
      <pointLight position={[-10, 4, 8]} intensity={1.1} color="#a855f7" />
      <pointLight position={[0, -4, 6]} intensity={0.9} color="#ff6b35" />

      <Environment preset="night" />
      <Stars
        radius={90}
        depth={45}
        count={isMobile ? 1200 : 2800}
        factor={4}
        saturation={0.5}
        fade
        speed={reducedMotion ? 0 : 0.8}
      />

      <ArcadeParticles count={isMobile ? 90 : 220} />
      <ArcadeRunwayTrack />
      <PortalRings highlightedColor={activeColor} />

      {!showCards &&
        characters.map((char, i) => {
          const x = (i - 1) * 4.1;
          return (
            <group key={char.id} position={[x, -1.65, -2.5]}>
              <CharacterBillboard
                imagePath={char.image}
                primaryColor={char.color}
                accentColor={char.colorAccent}
                position={[0, 0.4, 0]}
                scale={0.78}
              />
              <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.2}>
                <Text position={[0, -0.55, 0.4]} fontSize={0.22} color={char.color} anchorX="center" anchorY="middle">
                  {char.worldName}
                </Text>
              </Float>
            </group>
          );
        })}
    </>
  );
}
