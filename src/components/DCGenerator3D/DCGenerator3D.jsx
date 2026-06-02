import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

import styles from "./DCGenerator3D.module.css";

function Rotor() {
  const rotorRef = useRef();

  useFrame(() => {
    if (rotorRef.current) {
      rotorRef.current.rotation.z += 0.03;
    }
  });

  return (
    <mesh ref={rotorRef}>
      <cylinderGeometry args={[1.2, 1.2, 0.5, 32]} />
      <meshStandardMaterial color="#00e5ff" />
    </mesh>
  );
}

function Shaft() {
  return (
    <mesh rotation={[0, 1.57, 0]}>
      <cylinderGeometry args={[0.2, 0.2, 4, 16]} />
      <meshStandardMaterial color="#d1d5db" />
    </mesh>
  );
}

function Pole({ position, color }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.6, 2.2, 0.8]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Frame() {
  return (
    <mesh>
      <boxGeometry args={[5, 3.5, 0.8]} />
      <meshStandardMaterial
        color="#1f2937"
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}

export default function DCGenerator3D() {
  return (
    <div className={styles.viewer}>
      <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
        <ambientLight intensity={2} />

        <pointLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <Frame />

        <Pole
          position={[-2.2, 0, 0]}
          color="#ef4444"
        />

        <Pole
          position={[2.2, 0, 0]}
          color="#22c55e"
        />

        <Rotor />

        <Shaft />
      </Canvas>
    </div>
  );
}