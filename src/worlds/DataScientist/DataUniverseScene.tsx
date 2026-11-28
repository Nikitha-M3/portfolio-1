import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function DataUniverseScene() {
  const reducedMotion = useReducedMotion();
  const networkRef = useRef<THREE.Group>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { nodes, edges, pulseEdges } = useMemo(() => {
    const layers: [number, number, number][][] = [
      [
        [-1.35, 0.95, 0.1],
        [-1.35, 0, 0.45],
        [-1.35, -0.95, -0.2],
      ],
      [
        [0, 1.35, -0.25],
        [0, 0.45, 0.55],
        [0, -0.45, -0.35],
        [0, -1.35, 0.25],
      ],
      [
        [1.35, 0.55, 0.15],
        [1.35, -0.55, -0.15],
      ],
    ];
    const flatNodes = layers.flat();
    const edgeList: [[number, number, number], [number, number, number]][] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      for (const a of layers[l]) {
        for (const b of layers[l + 1]) {
          edgeList.push([a, b]);
        }
      }
    }

    // Pick 8 representative edges for live traveling signal pulses
    const selectedPulses = edgeList.filter((_, i) => i % 3 === 0).slice(0, 8);

    return { nodes: flatNodes, edges: edgeList, pulseEdges: selectedPulses };
  }, []);

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (networkRef.current) {
      const targetY = Math.sin(t * 0.28) * 0.35 + pointer.x * 0.35;
      const targetX = pointer.y * 0.2;
      networkRef.current.rotation.y = THREE.MathUtils.lerp(networkRef.current.rotation.y, targetY, 0.06);
      networkRef.current.rotation.x = THREE.MathUtils.lerp(networkRef.current.rotation.x, targetX, 0.06);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
      ringRef.current.rotation.x = Math.PI / 2.5 + Math.sin(t * 0.3) * 0.15;
    }

    pulseEdges.forEach(([start, end], i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const progress = (t * 0.55 + i * 0.21) % 1;
      mesh.position.set(
        THREE.MathUtils.lerp(start[0], end[0], progress),
        THREE.MathUtils.lerp(start[1], end[1], progress),
        THREE.MathUtils.lerp(start[2], end[2], progress)
      );
    });
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 7, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[3.1, 1.2, 1.5]} intensity={3.4} distance={11} color="#a78bfa" />
      <pointLight position={[-2.5, -1.5, 2]} intensity={1.6} distance={10} color="#6366f1" />

      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.12} floatIntensity={0.35}>
        <group position={[3.1, 0.08, -2]} ref={networkRef}>
          {/* Glossy neural nodes */}
          {nodes.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[0.095, 20, 20]} />
              <meshPhysicalMaterial
                color={idx % 2 === 0 ? '#ddd6fe' : '#a78bfa'}
                emissive={idx % 2 === 0 ? '#8b5cf6' : '#a78bfa'}
                emissiveIntensity={0.85}
                metalness={0.35}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
          ))}

          {/* Synaptic connections */}
          {edges.map((pair, idx) => (
            <Line
              key={idx}
              points={pair}
              color="#c4b5fd"
              lineWidth={1}
              transparent
              opacity={0.22}
            />
          ))}

          {/* Traveling signal pulses */}
          {pulseEdges.map(([start], idx) => (
            <mesh
              key={`pulse-${idx}`}
              ref={(el) => {
                pulseRefs.current[idx] = el;
              }}
              position={start}
            >
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#c4b5fd"
                emissiveIntensity={2.2}
              />
            </mesh>
          ))}

          {/* Outer tensor orbital ring */}
          <mesh ref={ringRef}>
            <torusGeometry args={[2.2, 0.014, 16, 100]} />
            <meshStandardMaterial
              color="#c4b5fd"
              emissive="#8b5cf6"
              emissiveIntensity={0.9}
              metalness={0.7}
              roughness={0.2}
              transparent
              opacity={0.45}
            />
          </mesh>
        </group>
      </Float>

      <Sparkles
        count={75}
        scale={[15, 8, 6]}
        size={1.7}
        speed={reducedMotion ? 0 : 0.35}
        opacity={0.45}
        color="#c4b5fd"
      />
    </>
  );
}
