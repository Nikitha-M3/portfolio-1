import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, OrbitControls, Stars, Text } from '@react-three/drei';
import * as THREE from 'three';
import { animateCameraEntry } from '../../animations/gsapTransitions';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CharacterBillboard } from '../../components/common/CharacterBillboard';

function createBrickTexture(baseColor: string, mortarColor: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = mortarColor;
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = baseColor;
    // Row 1
    ctx.fillRect(2, 2, 28, 28);
    ctx.fillRect(34, 2, 28, 28);
    // Row 2 offset
    ctx.fillRect(0, 34, 14, 28);
    ctx.fillRect(18, 34, 28, 28);
    ctx.fillRect(50, 34, 14, 28);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  return tex;
}

function PixelPlatform({
  position,
  size,
  brickTexture,
}: {
  position: [number, number, number];
  size: [number, number, number];
  brickTexture: THREE.CanvasTexture;
}) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial map={brickTexture} roughness={0.8} />
      </mesh>
      {/* Cream/Gold top trim */}
      <mesh position={[0, size[1] / 2 + 0.04, 0]}>
        <boxGeometry args={[size[0] + 0.06, 0.08, size[2] + 0.06]} />
        <meshStandardMaterial color="#ffd700" metalness={0.4} roughness={0.35} />
      </mesh>
    </group>
  );
}

function QuestionBlock({ position, onHit }: { position: [number, number, number]; onHit?: () => void }) {
  const ref = useRef<THREE.Group>(null!);
  const [bounced, setBounced] = useState(false);

  useFrame(() => {
    if (!ref.current) return;
    const targetY = bounced ? position[1] + 0.25 : position[1];
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, 0.2);
  });

  return (
    <group
      ref={ref}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        setBounced(true);
        onHit?.();
        window.setTimeout(() => setBounced(false), 180);
      }}
    >
      <mesh>
        <boxGeometry args={[0.62, 0.62, 0.62]} />
        <meshStandardMaterial color="#ff9f1c" emissive="#ff6b35" emissiveIntensity={0.25} roughness={0.35} />
      </mesh>
      <Text position={[0, 0, 0.33]} fontSize={0.36} color="#fff8e7" anchorX="center" anchorY="middle">
        ?
      </Text>
      <Text position={[0, 0, -0.33]} rotation={[0, Math.PI, 0]} fontSize={0.36} color="#fff8e7" anchorX="center" anchorY="middle">
        ?
      </Text>
    </group>
  );
}

function CollectibleCoin({ position, onCollect }: { position: [number, number, number]; onCollect?: () => void }) {
  const ref = useRef<THREE.Mesh>(null!);
  const [collected, setCollected] = useState(false);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y = clock.getElapsedTime() * 3;
  });

  if (collected) return null;

  return (
    <Float speed={reducedMotion ? 0 : 2.2} floatIntensity={0.35}>
      <mesh
        ref={ref}
        position={position}
        onClick={(e) => {
          e.stopPropagation();
          setCollected(true);
          onCollect?.();
        }}
      >
        <cylinderGeometry args={[0.24, 0.24, 0.06, 18]} />
        <meshStandardMaterial color="#ffd700" emissive="#ff9f1c" emissiveIntensity={0.45} metalness={0.9} roughness={0.15} />
      </mesh>
    </Float>
  );
}

function CastleFortress({ brickTexture }: { brickTexture: THREE.CanvasTexture }) {
  return (
    <group position={[0, -0.4, -5.2]}>
      {/* Main castle keep */}
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[4.2, 2.8, 2.2]} />
        <meshStandardMaterial map={brickTexture} roughness={0.75} />
      </mesh>
      {/* Left & Right turrets */}
      {[-2.4, 2.4].map((x, idx) => (
        <group key={idx} position={[x, 1.8, 0.2]}>
          <mesh>
            <cylinderGeometry args={[0.7, 0.78, 3.8, 8]} />
            <meshStandardMaterial color="#8b1a1a" roughness={0.65} />
          </mesh>
          <mesh position={[0, 2.35, 0]}>
            <coneGeometry args={[0.92, 1.15, 8]} />
            <meshStandardMaterial color="#ff6b35" roughness={0.4} />
          </mesh>
        </group>
      ))}
      {/* Center spire & golden banner */}
      <mesh position={[0, 3.2, 0]}>
        <boxGeometry args={[1.4, 1.3, 1.4]} />
        <meshStandardMaterial color="#6e1414" roughness={0.7} />
      </mesh>
      <mesh position={[0, 4.4, 0]}>
        <coneGeometry args={[1.05, 1.35, 4]} />
        <meshStandardMaterial color="#ffd700" metalness={0.7} roughness={0.25} />
      </mesh>
      {/* Arched gate */}
      <mesh position={[0, 0.65, 1.12]}>
        <boxGeometry args={[1.1, 1.4, 0.1]} />
        <meshStandardMaterial color="#1a0707" />
      </mesh>
    </group>
  );
}

function VoxelCloud({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null!);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    ref.current.position.x = position[0] + Math.sin(clock.getElapsedTime() * 0.22 + position[2]) * 0.55;
  });

  return (
    <group ref={ref} position={position}>
      {[
        [-0.45, 0, 0],
        [0, 0.12, 0],
        [0.45, 0, 0],
        [-0.2, 0.28, 0],
        [0.22, 0.26, 0],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]}>
          <boxGeometry args={[0.45, 0.38, 0.38]} />
          <meshStandardMaterial color="#fff8e7" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingCodeSymbols() {
  const symbols = [
    { text: '{ }', pos: [-3.8, 2.3, -1.6] as [number, number, number], color: '#ffd700' },
    { text: '</>', pos: [3.9, 2.1, -1.8] as [number, number, number], color: '#ff6b35' },
    { text: 'PHP', pos: [-2.6, 3.4, -3.2] as [number, number, number], color: '#fff8e7' },
    { text: '=>', pos: [2.7, 3.3, -3.1] as [number, number, number], color: '#ffd700' },
  ];
  const reducedMotion = useReducedMotion();

  return (
    <group>
      {symbols.map((sym, i) => (
        <Float key={i} speed={reducedMotion ? 0 : 1.7 + i * 0.2} floatIntensity={0.45}>
          <Text position={sym.pos} fontSize={0.42} color={sym.color} anchorX="center" anchorY="middle">
            {sym.text}
          </Text>
        </Float>
      ))}
    </group>
  );
}

interface CodeKingdomSceneProps {
  characterImage: string;
  onCollectCoin?: () => void;
}

export function CodeKingdomScene({ characterImage, onCollectCoin }: CodeKingdomSceneProps) {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const { camera } = useThree();

  const brickTexture = useMemo(() => createBrickTexture('#9e2a2b', '#431111'), []);

  useEffect(() => {
    animateCameraEntry(camera, [0, 2.4, 9.6], [-2, 3.5, 7], reducedMotion);
  }, [camera, reducedMotion]);

  return (
    <>
      <color attach="background" args={['#1c0809']} />
      <fog attach="fog" args={['#1c0809', 12, 34]} />

      <ambientLight intensity={0.55} />
      <pointLight position={[4, 6, 5]} intensity={1.8} color="#ff6b35" />
      <pointLight position={[-5, 5, 4]} intensity={1.4} color="#ffd700" />
      <pointLight position={[0, 3, -2]} intensity={1.0} color="#dc2626" />

      <Environment preset="sunset" />
      <Stars radius={80} depth={40} count={isMobile ? 700 : 1600} factor={3.2} fade speed={reducedMotion ? 0 : 0.45} />

      {/* Ground Base & Floating Brick Platforms */}
      <PixelPlatform position={[0, -1.35, 0.8]} size={[5.2, 0.45, 3.0]} brickTexture={brickTexture} />
      <PixelPlatform position={[-3.3, -0.35, -1.2]} size={[2.1, 0.35, 1.4]} brickTexture={brickTexture} />
      <PixelPlatform position={[3.4, 0.15, -1.3]} size={[2.1, 0.35, 1.4]} brickTexture={brickTexture} />

      {/* Interactive ?-Blocks */}
      <QuestionBlock position={[-3.3, 1.05, -1.2]} onHit={onCollectCoin} />
      <QuestionBlock position={[3.4, 1.55, -1.3]} onHit={onCollectCoin} />

      {/* Interactive Level Markers */}
      {[
        { label: 'LVL 1', pos: [-3.3, 0.35, -0.4] as [number, number, number] },
        { label: 'LVL 2', pos: [0, 2.4, -2.5] as [number, number, number] },
        { label: 'LVL 3', pos: [3.4, 0.85, -0.5] as [number, number, number] },
      ].map((m, idx) => (
        <Float key={idx} speed={reducedMotion ? 0 : 1.4} floatIntensity={0.2}>
          <Text position={m.pos} fontSize={0.24} color="#ffd700" anchorX="center">
            {m.label}
          </Text>
        </Float>
      ))}

      {/* Collectible Spinning Coins */}
      <CollectibleCoin position={[-1.8, 0.1, 0.9]} onCollect={onCollectCoin} />
      <CollectibleCoin position={[1.8, 0.1, 0.9]} onCollect={onCollectCoin} />
      <CollectibleCoin position={[-3.3, 1.85, -1.2]} onCollect={onCollectCoin} />
      <CollectibleCoin position={[3.4, 2.35, -1.3]} onCollect={onCollectCoin} />

      {/* Clouds & Castle */}
      <VoxelCloud position={[-4.5, 3.4, -4.5]} />
      <VoxelCloud position={[4.5, 3.8, -5]} />
      <VoxelCloud position={[0.4, 4.4, -6.5]} />
      <CastleFortress brickTexture={brickTexture} />
      <FloatingCodeSymbols />

      {/* Supplied Laravel Developer 2.5D Billboard Character */}
      <CharacterBillboard
        imagePath={characterImage}
        primaryColor="#ff6b35"
        accentColor="#ffd700"
        position={[0, -0.55, 1.1]}
        scale={1.08}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={Math.PI / 3.2}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.3}
      />
    </>
  );
}
