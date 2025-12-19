"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import * as THREE from "three";

function Tree() {
  const levels = 4;

  return (
    <group position={[0, -1, 0]}>
      {/* 🌲 Tán cây */}
      {Array.from({ length: levels }).map((_, i) => (
        <mesh key={i} position={[0, i * 0.6, 0]}>
          <coneGeometry args={[1.4 - i * 0.25, 1.2, 32]} />
          <meshStandardMaterial color="#0f9d58" />
        </mesh>
      ))}

      {/* 🪵 Thân cây */}
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.6, 16]} />
        <meshStandardMaterial color="#6d4c41" />
      </mesh>

      {/* ⭐ Ngôi sao */}
      <mesh position={[0, levels * 0.6, 0]}>
        <icosahedronGeometry args={[0.2]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={1}
        />
      </mesh>
    </group>
  );
}

function Lights() {
  const colors = ["#ff5252", "#ffd740", "#40c4ff"];

  return (
    <group>
      {Array.from({ length: 30 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 2,
            Math.random() * 2,
            (Math.random() - 0.5) * 2,
          ]}
        >
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color={colors[i % colors.length]}
            emissive={colors[i % colors.length]}
            emissiveIntensity={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function PhotoOrnament({ url, position }: any) {
  const texture = new THREE.TextureLoader().load(url);

  return (
    <Float speed={1} rotationIntensity={0.5}>
      <mesh position={position}>
        <planeGeometry args={[0.4, 0.4]} />
        <meshBasicMaterial map={texture} transparent />
      </mesh>
    </Float>
  );
}

export default function ChristmasTree3D() {
  return (
    <Canvas camera={{ position: [0, 1.5, 4], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 3]} intensity={1} />

      <Tree />
      <Lights />

      {/* 🖼️ Ảnh treo */}
      <PhotoOrnament url="/love1.jpg" position={[0.8, 1, 0.5]} />
      <PhotoOrnament url="/love2.jpg" position={[-0.6, 1.5, -0.5]} />

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}
