import { Component, Suspense, useEffect, useRef, type ReactNode } from 'react';
import { Billboard, Float, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { animateCharacterEntry } from '../../animations/gsapTransitions';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface BillboardErrorState {
  errored: boolean;
}

class BillboardErrorBoundary extends Component<{ children: ReactNode; color: string }, BillboardErrorState> {
  state: BillboardErrorState = { errored: false };
  static getDerivedStateFromError(): BillboardErrorState {
    return { errored: true };
  }
  render() {
    if (this.state.errored) {
      return (
        <mesh position={[0, 1.2, 0]}>
          <octahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color={this.props.color} emissive={this.props.color} emissiveIntensity={0.6} wireframe />
        </mesh>
      );
    }
    return this.props.children;
  }
}

interface SpriteProps {
  imagePath: string;
  accentColor: string;
  primaryColor: string;
  position?: [number, number, number];
  scale?: number;
}

function CharacterSpriteMesh({
  imagePath,
  accentColor,
  primaryColor,
  position = [0, 0.35, 1.2],
  scale = 1,
}: SpriteProps) {
  const texture = useTexture(imagePath);
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    animateCharacterEntry(groupRef.current, position[1], reducedMotion);
  }, [position, reducedMotion]);

  useFrame(({ clock }) => {
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = clock.getElapsedTime() * 0.8;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <Float
        speed={reducedMotion ? 0 : 2.2}
        rotationIntensity={0}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* 2.5D Billboard Sprite displaying user's supplied character PNG */}
        <Billboard follow lockX={false} lockY={false} lockZ={false}>
          <mesh position={[0, 1.15 * scale, 0]}>
            <planeGeometry args={[1.95 * scale, 2.5 * scale]} />
            <meshBasicMaterial
              map={texture}
              transparent
              alphaTest={0.05}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </Billboard>
      </Float>

      {/* Glowing 3D holo-pedestal ring beneath the 2.5D character sprite */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
        <ringGeometry args={[0.85 * scale, 1.05 * scale, 32]} />
        <meshBasicMaterial color={primaryColor} transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]}>
        <circleGeometry args={[0.82 * scale, 32]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

export function CharacterBillboard(props: SpriteProps) {
  return (
    <BillboardErrorBoundary color={props.primaryColor}>
      <Suspense fallback={null}>
        <CharacterSpriteMesh {...props} />
      </Suspense>
    </BillboardErrorBoundary>
  );
}
