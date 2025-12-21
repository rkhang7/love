"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import * as THREE from "three";

// ---------------------------
// Lá cây tự nhiên
// ---------------------------
function PineLeaves({ levelY, levelRadius }: { levelY: number; levelRadius: number }) {
  const leavesCount = 40; // số lá mỗi tầng

  return (
    <>
      {Array.from({ length: leavesCount }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = levelRadius * (0.6 + Math.random() * 0.4);
        const height = levelY + Math.random() * 0.5;

        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, height, Math.sin(angle) * radius]}
            rotation={[Math.random() * 0.5, angle, Math.random() * 0.5]}
          >
            <coneGeometry args={[0.05, 0.25, 6]} />
            <meshStandardMaterial color="#0b6623" roughness={0.8} />
          </mesh>
        );
      })}
    </>
  );
}

// ---------------------------
// Cây thông
// ---------------------------
function Tree() {
  const levels = 5; // số tầng cây

  return (
    <group position={[0, -1, 0]}>
      {Array.from({ length: levels }).map((_, i) => {
        const y = i * 0.7;
        const radius = 1.5 - i * 0.25;

        return (
          <group key={i}>
            {/* Khối tán cây */}
            <mesh position={[0, y, 0]}>
              <coneGeometry args={[radius, 1, 32]} />
              <meshStandardMaterial color="#0f9d58" />
            </mesh>

            {/* Lá rải tự nhiên */}
            <PineLeaves levelY={y} levelRadius={radius} />
          </group>
        );
      })}

      {/* Thân cây */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.8, 16]} />
        <meshStandardMaterial color="#6d4c41" />
      </mesh>

      {/* Ngôi sao */}
      <mesh position={[0, levels * 0.7, 0]}>
        <icosahedronGeometry args={[0.25]} />
        <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

// ---------------------------
// Đèn sáng
// ---------------------------
function Lights() {
  const colors = ["#ff5252", "#ffd740", "#40c4ff", "#00e676"];

  return (
    <group>
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 2,
            Math.random() * 3,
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

// ---------------------------
// Trái châu lơ lửng
// ---------------------------
function OrnamentBall({
  position,
  color = "#ff1744",
}: {
  position: [number, number, number];
  color?: string;
}) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={0.3}>
      <mesh position={position} castShadow>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.4}
        />
      </mesh>
    </Float>
  );
}

function Ornaments() {
  const colors = ["#ff1744", "#ffd740", "#40c4ff", "#e040fb"];
  const levels = 5;

  return (
    <>
      {Array.from({ length: 30 }).map((_, i) => {
        const level = Math.floor(Math.random() * levels);
        const y = level * 0.7 + Math.random() * 0.5;
        const angle = Math.random() * Math.PI * 2;
        const radius = 0.5 + Math.random() * (1.5 - level * 0.25);

        return (
          <OrnamentBall
            key={i}
            color={colors[i % colors.length]}
            position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}
          />
        );
      })}
    </>
  );
}

// ---------------------------
// Ảnh treo trên cây
// ---------------------------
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

// ---------------------------
// Canvas chính
// ---------------------------
export default function ChristmasTree3D() {
  return (
    <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 3]} intensity={1} />

      <Tree />
      <Lights />
      <Ornaments />

      {/* Ảnh trang trí */}
      <PhotoOrnament url="/love1.jpg" position={[0.8, 1.2, 0.5]} />
      <PhotoOrnament url="/love2.jpg" position={[-0.6, 1.8, -0.5]} />

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}
