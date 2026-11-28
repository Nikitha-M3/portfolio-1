import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Grid, OrbitControls, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import { animateCameraEntry } from '../../animations/gsapTransitions';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CharacterBillboard } from '../../components/common/CharacterBillboard';

function seeded(seed: number): number {
  const x = Math.sin(seed * 19.31 + 41.7) * 43758.5453;
  return x - Math.floor(x);
}

function createCyberParticles(count: number) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      x: (seeded(i * 5 + 1) - 0.5) * 28,
      y: seeded(i * 5 + 2) * 11 - 1.5,
      z: (seeded(i * 5 + 3) - 0.5) * 28 - 4,
      speed: 0.4 + seeded(i * 5 + 4) * 1.1,
      offset: seeded(i * 5 + 5) * Math.PI * 2,
    });
  }
  return arr;
}

function CyberParticles({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const reducedMotion = useReducedMotion();
  const particles = useMemo(() => createCyberParticles(count), [count]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const tBase = clock.getElapsedTime();
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const t = reducedMotion ? p.offset : tBase * p.speed + p.offset;
      dummy.position.set(p.x, ((p.y + t * 0.4) % 10) - 1, p.z);
      dummy.scale.setScalar(0.045);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 2.2, 1]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={0.65} />
    </instancedMesh>
  );
}

function NeonSkyscrapers() {
  const buildings = useMemo(
    () => [
      { pos: [-7.5, 2.5, -10] as [number, number, number], size: [1.8, 8, 1.8] as [number, number, number], color: '#0a84ff' },
      { pos: [-5.2, 1.8, -7.5] as [number, number, number], size: [1.4, 6.2, 1.4] as [number, number, number], color: '#00f0ff' },
      { pos: [-8.5, 3.2, -5] as [number, number, number], size: [1.6, 9, 1.6] as [number, number, number], color: '#0a84ff' },
      { pos: [7.5, 2.8, -10] as [number, number, number], size: [1.8, 8.6, 1.8] as [number, number, number], color: '#00f0ff' },
      { pos: [5.4, 1.6, -7.2] as [number, number, number], size: [1.4, 5.8, 1.4] as [number, number, number], color: '#0a84ff' },
      { pos: [8.4, 3.0, -4.5] as [number, number, number], size: [1.5, 8.2, 1.5] as [number, number, number], color: '#00f0ff' },
      { pos: [-4.2, 3.5, -14] as [number, number, number], size: [2.2, 10, 2.2] as [number, number, number], color: '#0a84ff' },
      { pos: [4.2, 3.8, -14] as [number, number, number], size: [2.2, 10.6, 2.2] as [number, number, number], color: '#00f0ff' },
    ],
    []
  );

  return (
    <group>
      {buildings.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color="#071124" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh>
            <boxGeometry args={[b.size[0] + 0.04, b.size[1] + 0.04, b.size[2] + 0.04]} />
            <meshBasicMaterial color={b.color} wireframe transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FloatingDigitalPlatforms() {
  const platforms = useMemo(
    () => [
      { pos: [-3.4, 0.2, -1.8] as [number, number, number], size: [1.9, 0.14, 1.2] as [number, number, number] },
      { pos: [3.5, 0.8, -2.1] as [number, number, number], size: [1.8, 0.14, 1.2] as [number, number, number] },
      { pos: [0, -0.7, 1.2] as [number, number, number], size: [2.8, 0.16, 2.2] as [number, number, number] },
    ],
    []
  );

  return (
    <group>
      {platforms.map((p, i) => (
        <Float key={i} speed={i === 2 ? 0 : 1.6} floatIntensity={i === 2 ? 0 : 0.35}>
          <group position={p.pos}>
            <mesh>
              <boxGeometry args={p.size} />
              <meshStandardMaterial color="#091a32" metalness={0.75} roughness={0.2} />
            </mesh>
            <mesh>
              <boxGeometry args={[p.size[0] + 0.05, p.size[1] + 0.03, p.size[2] + 0.05]} />
              <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.55} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function HolographicScreens() {
  const screens = [
    { pos: [-3.3, 1.5, -1.7] as [number, number, number], rot: [0, 0.4, 0] as [number, number, number], text: 'TEST SUITE\nPASS: 100%' },
    { pos: [3.4, 2.0, -2.0] as [number, number, number], rot: [0, -0.45, 0] as [number, number, number], text: 'API PROBE\n200 OK' },
  ];

  return (
    <group>
      {screens.map((s, idx) => (
        <Float key={idx} speed={2} floatIntensity={0.25}>
          <group position={s.pos} rotation={s.rot}>
            <mesh>
              <planeGeometry args={[1.9, 1.05]} />
              <meshBasicMaterial color="#00f0ff" transparent opacity={0.14} side={THREE.DoubleSide} />
            </mesh>
            <mesh>
              <planeGeometry args={[1.94, 1.09]} />
              <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.55} />
            </mesh>
            <Text position={[0, 0, 0.03]} fontSize={0.14} color="#00f0ff" anchorX="center" anchorY="middle" textAlign="center">
              {s.text}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}

function CyberBugDrone({ position, onSquash }: { position: [number, number, number]; onSquash?: () => void }) {
  const ref = useRef<THREE.Group>(null!);
  const [squashed, setSquashed] = useState(false);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 2.4 + position[0]) * 0.22;
    ref.current.rotation.y = t * 1.4;
  });

  if (squashed) return null;

  return (
    <group
      ref={ref}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        setSquashed(true);
        onSquash?.();
      }}
    >
      <mesh>
        <icosahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color="#ff007f" emissive="#ff007f" emissiveIntensity={0.8} wireframe />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.02, 8, 24]} />
        <meshBasicMaterial color="#ff007f" />
      </mesh>
      <Text position={[0, 0.42, 0]} fontSize={0.11} color="#ff007f" anchorX="center">
        BUG
      </Text>
    </group>
  );
}

interface CyberTestingSceneProps {
  characterImage: string;
  scrollProgress: number;
  onBugSquash?: () => void;
}

export function CyberTestingScene({ characterImage, scrollProgress, onBugSquash }: CyberTestingSceneProps) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const { camera } = useThree();

  useEffect(() => {
    animateCameraEntry(camera, [0, 2.0, 8.6], [2, 3, 8], reducedMotion);
  }, [camera, reducedMotion]);

  useFrame((state) => {
    if (reducedMotion) return;
    const targetZ = 8.6 - scrollProgress * 2.2;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
  });

  return (
    <>
      <color attach="background" args={['#050a14']} />
      <fog attach="fog" args={['#050a14', 10, 32]} />

      <ambientLight intensity={0.45} />
      <pointLight position={[5, 6, 6]} intensity={1.8} color="#00f0ff" />
      <pointLight position={[-6, 4, 2]} intensity={1.4} color="#0a84ff" />
      <pointLight position={[0, 2, -4]} intensity={1.0} color="#ff007f" />

      <Environment preset="city" />
      <Stars radius={70} depth={40} count={isMobile ? 900 : 2000} factor={3.5} fade speed={reducedMotion ? 0 : 0.7} />

      <Grid
        position={[0, -1.2, 0]}
        args={[50, 50]}
        cellSize={1}
        cellThickness={0.7}
        cellColor="#00f0ff"
        sectionSize={5}
        sectionThickness={1.3}
        sectionColor="#0a84ff"
        fadeDistance={28}
        fadeStrength={1.5}
        infiniteGrid
      />

      <CyberParticles count={isMobile ? 70 : 180} />
      <NeonSkyscrapers />
      <FloatingDigitalPlatforms />
      <HolographicScreens />

      <CyberBugDrone position={[-2.1, 1.4, 0.2]} onSquash={onBugSquash} />
      <CyberBugDrone position={[2.2, 1.7, -0.4]} onSquash={onBugSquash} />
      <CyberBugDrone position={[0.4, 2.6, -2.6]} onSquash={onBugSquash} />

      <CharacterBillboard
        imagePath={characterImage}
        primaryColor="#00f0ff"
        accentColor="#0a84ff"
        position={[0, -0.42, 1.2]}
        scale={1.05}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={Math.PI / 3.2}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.35}
      />
    </>
  );
}
