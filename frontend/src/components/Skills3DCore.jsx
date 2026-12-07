import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useInViewport } from "../hooks/useInViewport";

function GyroCoreMesh({ activeIndex }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const boostRef = useRef(0);

  useEffect(() => {
    boostRef.current = 4.5;
  }, [activeIndex]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    boostRef.current = THREE.MathUtils.damp(boostRef.current, 0, 3.2, dt);
    const speed = 0.55 + boostRef.current;

    if (outerRef.current) {
      outerRef.current.rotation.y += dt * speed;
      outerRef.current.rotation.x += dt * (speed * 0.55);
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * (speed * 1.3);
      innerRef.current.rotation.z += dt * (speed * 0.7);
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.08, 0]} />
        <meshStandardMaterial
          color="#ff7a45"
          wireframe
          emissive="#ff6b2b"
          emissiveIntensity={0.65}
        />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.58, 0]} />
        <meshStandardMaterial
          color="#fbbf24"
          metalness={0.8}
          roughness={0.2}
          emissive="#ea580c"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

export default function Skills3DCore({ activeIndex }) {
  const ref = useRef(null);
  const isVisible = useInViewport(ref, "200px");
  const [dpr] = useState(() =>
    typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1
  );

  return (
    <div ref={ref} className="w-12 h-12 sm:w-14 sm:h-14 pointer-events-none">
      <Canvas
        dpr={dpr}
        frameloop={isVisible ? "always" : "demand"}
        camera={{ position: [0, 0, 3.3], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 3, 3]} intensity={1.8} color="#fff5eb" />
        <GyroCoreMesh activeIndex={activeIndex} />
      </Canvas>
    </div>
  );
}
