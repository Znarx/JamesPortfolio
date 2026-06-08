"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count = 180 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const t = Math.random();
      colors[i * 3] = 1;
      colors[i * 3 + 1] = t * 0.3;
      colors[i * 3 + 2] = t * 0.3;
    }
    return { positions, colors };
  }, [count]);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [positions, colors]);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    meshRef.current.rotation.x = mouse.y * 0.05;
    meshRef.current.rotation.z = mouse.x * 0.05;
  });

  return (
    <points ref={meshRef} geometry={geo}>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function EnergyLines() {
  const linesRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const points = [];
      const startX = (Math.random() - 0.5) * 20;
      const startY = (Math.random() - 0.5) * 20;
      for (let j = 0; j < 10; j++) {
        points.push(new THREE.Vector3(
          startX + (Math.random() - 0.5) * 3,
          startY + j * 0.8 - 4,
          (Math.random() - 0.5) * 5
        ));
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const geometry = new THREE.TubeGeometry(curve, 20, 0.003, 4, false);
      return { geometry, phase: i * Math.PI * 0.25 };
    });
  }, []);

  useFrame((state) => {
    if (!linesRef.current) return;
    linesRef.current.children.forEach((line, i) => {
      const mesh = line as THREE.Mesh;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.2 + Math.sin(state.clock.elapsedTime * 0.8 + lines[i].phase) * 0.3;
    });
  });

  return (
    <group ref={linesRef}>
      {lines.map(({ geometry }, i) => (
        <mesh key={i} geometry={geometry}>
          <meshBasicMaterial color="#ff2d2d" transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingSpheres() {
  const groupRef = useRef<THREE.Group>(null);

  const spheres = useMemo(() =>
    Array.from({ length: 5 }, (_, i) => ({
      pos: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 6,
      ] as [number, number, number],
      size: 0.05 + Math.random() * 0.15,
      phase: i * 1.2,
      speed: 0.3 + Math.random() * 0.4,
    })), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      mesh.position.y = spheres[i].pos[1] + Math.sin(state.clock.elapsedTime * spheres[i].speed + spheres[i].phase) * 0.8;
    });
  });

  return (
    <group ref={groupRef}>
      {spheres.map((s, i) => (
        <mesh key={i} position={s.pos}>
          <sphereGeometry args={[s.size, 8, 8]} />
          <meshBasicMaterial color="#ff2d2d" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: false, alpha: true }}>
        <Particles count={180} />
        <EnergyLines />
        <FloatingSpheres />
      </Canvas>
    </div>
  );
}