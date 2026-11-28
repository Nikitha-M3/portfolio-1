import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Line, OrbitControls, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import { animateCameraEntry } from '../../animations/gsapTransitions';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CharacterBillboard } from '../../components/common/CharacterBillboard';
import type { Skill } from '../../types';

function seeded(seed: number): number {
  const x = Math.sin(seed * 31.7 + 17.3) * 43758.5453;
  return x - Math.floor(x);
}

function createDataPoints(count: number) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      x: (seeded(i * 5 + 1) - 0.5) * 30,
      y: (seeded(i * 5 + 2) - 0.5) * 16,
      z: (seeded(i * 5 + 3) - 0.5) * 24 - 2,
      speed: 0.3 + seeded(i * 5 + 4) * 0.8,
      offset: seeded(i * 5 + 5) * Math.PI * 2,
    });
  }
  return arr;
}

function DataParticles({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const reducedMotion = useReducedMotion();
  const points = useMemo(() => createDataPoints(count), [count]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const tBase = clock.getElapsedTime();
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const t = reducedMotion ? p.offset : tBase * p.speed + p.offset;
      dummy.position.set(p.x + Math.sin(t * 0.6) * 0.35, p.y + Math.cos(t * 0.7) * 0.35, p.z);
      dummy.scale.setScalar(0.045 + Math.sin(t * 2) * 0.015);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#a855f7" transparent opacity={0.7} />
    </instancedMesh>
  );
}

function NeuralNetworkCluster() {
  const groupRef = useRef<THREE.Group>(null!);
  const reducedMotion = useReducedMotion();

  const { nodes, edges } = useMemo(() => {
    const layers = [
      [[-4.2, 0.8, -3.5], [-4.2, -0.4, -3.5], [-4.2, 2.0, -3.5]],
      [[-2.4, 1.8, -3.2], [-2.4, 0.6, -3.2], [-2.4, -0.6, -3.2]],
      [[-0.8, 1.2, -3.5], [-0.8, 0.0, -3.5]],
    ] as [number, number, number][][];

    const flatNodes = layers.flat();
    const edgeList: [[number, number, number], [number, number, number]][] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      for (const a of layers[l]) {
        for (const b of layers[l + 1]) {
          edgeList.push([a, b]);
        }
      }
    }
    return { nodes: flatNodes, edges: edgeList };
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.15;
  });

  return (
    <group ref={groupRef}>
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#39ff14' : '#22d3ee'}
            emissive={idx % 2 === 0 ? '#39ff14' : '#22d3ee'}
            emissiveIntensity={0.85}
          />
        </mesh>
      ))}
      {edges.map((pair, idx) => (
        <Line key={idx} points={pair} color="#a855f7" lineWidth={1.2} transparent opacity={0.55} />
      ))}
    </group>
  );
}

function Interactive3DBarGraph({ skills }: { skills: Skill[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const topSkills = skills.slice(0, 5);

  return (
    <group position={[2.6, -0.6, -2.2]} rotation={[0, -0.35, 0]}>
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[3.4, 0.12, 1.4]} />
        <meshStandardMaterial color="#14072b" metalness={0.7} roughness={0.25} />
      </mesh>
      {topSkills.map((s, i) => {
        const height = (s.level / 100) * 2.2;
        const x = (i - 2) * 0.62;
        const hovered = hoveredIdx === i;
        return (
          <group
            key={s.name}
            position={[x, height / 2, 0]}
            onPointerOver={() => setHoveredIdx(i)}
            onPointerOut={() => setHoveredIdx(null)}
          >
            <mesh>
              <boxGeometry args={[0.32, height, 0.32]} />
              <meshStandardMaterial
                color={hovered ? '#39ff14' : i % 2 === 0 ? '#a855f7' : '#22d3ee'}
                emissive={hovered ? '#39ff14' : '#a855f7'}
                emissiveIntensity={hovered ? 0.9 : 0.45}
              />
            </mesh>
            <Text position={[0, height / 2 + 0.22, 0]} fontSize={0.14} color="#39ff14" anchorX="center">
              {s.level}%
            </Text>
            <Text position={[0, -height / 2 - 0.18, 0.22]} fontSize={0.11} color="#e2e8f0" anchorX="center">
              {s.name.slice(0, 7)}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

function DigitalOrbitalSphere() {
  const sphereRef = useRef<THREE.Mesh>(null!);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (!sphereRef.current || reducedMotion) return;
    sphereRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    sphereRef.current.rotation.x = clock.getElapsedTime() * 0.15;
  });

  return (
    <group position={[0, 1.8, -5.8]}>
      <mesh ref={sphereRef}>
        <icosahedronGeometry args={[1.5, 2]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.3, 0.025, 16, 80]} />
        <meshBasicMaterial color="#39ff14" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

interface DataUniverseSceneProps {
  characterImage: string;
  skills: Skill[];
}

export function DataUniverseScene({ characterImage, skills }: DataUniverseSceneProps) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const { camera } = useThree();

  useEffect(() => {
    animateCameraEntry(camera, [0, 1.8, 9.0], [0, 3.2, 7.5], reducedMotion);
  }, [camera, reducedMotion]);

  return (
    <>
      <color attach="background" args={['#070012']} />
      <fog attach="fog" args={['#070012', 11, 35]} />

      <ambientLight intensity={0.45} />
      <pointLight position={[5, 6, 5]} intensity={1.7} color="#a855f7" />
      <pointLight position={[-6, 4, 4]} intensity={1.3} color="#22d3ee" />
      <pointLight position={[0, -2, 3]} intensity={0.9} color="#39ff14" />

      <Environment preset="night" />
      <Stars radius={85} depth={45} count={isMobile ? 1000 : 2400} factor={4} fade speed={reducedMotion ? 0 : 0.7} />

      <DataParticles count={isMobile ? 90 : 240} />
      <NeuralNetworkCluster />
      <DigitalOrbitalSphere />
      <Interactive3DBarGraph skills={skills} />

      <mesh position={[0, -0.75, 1.1]}>
        <cylinderGeometry args={[1.8, 2.2, 0.22, 32]} />
        <meshStandardMaterial color="#130529" metalness={0.8} roughness={0.25} />
      </mesh>

      <CharacterBillboard
        imagePath={characterImage}
        primaryColor="#a855f7"
        accentColor="#39ff14"
        position={[0, -0.45, 1.1]}
        scale={1.05}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={Math.PI / 3.2}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.32}
      />
    </>
  );
}
