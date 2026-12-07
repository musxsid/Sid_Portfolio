import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useInViewport } from "../hooks/useInViewport";

const LEVEL_COLORS = [
  "#1e1513", // level 0: subtle obsidian slate
  "#7c2d12", // level 1: deep burnt copper
  "#c2410c", // level 2: warm rust orange
  "#ea580c", // level 3: vibrant ember
  "#ff7a45", // level 4: radiant signature coral
];

function ContributionBars({ weeks, onHoverDay }) {
  const meshRef = useRef(null);
  const items = useMemo(() => {
    const arr = [];
    const totalW = weeks.length || 52;
    weeks.forEach((week, wIdx) => {
      week.forEach((day, dIdx) => {
        const height = day.count > 0 ? Math.min(1.65, 0.22 + day.count * 0.16) : 0.06;
        const x = (wIdx - (totalW - 1) / 2) * 0.24;
        const z = (dIdx - 3) * 0.24;
        const color = new THREE.Color(LEVEL_COLORS[day.level] || LEVEL_COLORS[0]);
        arr.push({ day, x, z, height, color });
      });
    });
    return arr;
  }, [weeks]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const animProgress = useRef(0);

  useEffect(() => {
    animProgress.current = 0;
  }, [items.length]);

  useFrame((_, delta) => {
    if (!meshRef.current || items.length === 0) return;
    animProgress.current = Math.min(1, animProgress.current + delta * 1.8);
    // easeOutCubic
    const ease = 1 - Math.pow(1 - animProgress.current, 3);

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const h = Math.max(0.04, it.height * ease);
      dummy.position.set(it.x, h / 2, it.z);
      dummy.scale.set(0.17, h, 0.17);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, it.color);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  if (items.length === 0) return null;

  return (
    <group position={[0, -0.35, 0]}>
      {/* Dark architectural base plate */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[13.2, 0.08, 2.2]} />
        <meshStandardMaterial color="#0d0706" metalness={0.65} roughness={0.4} />
      </mesh>

      {/* Subtle warm rim outline on base */}
      <mesh position={[0, -0.082, 0]}>
        <boxGeometry args={[13.26, 0.015, 2.26]} />
        <meshBasicMaterial color="#ff6b2b" transparent opacity={0.35} />
      </mesh>

      <instancedMesh
        ref={meshRef}
        args={[null, null, items.length]}
        onPointerMove={(e) => {
          e.stopPropagation();
          if (typeof e.instanceId === "number" && items[e.instanceId]) {
            onHoverDay?.(items[e.instanceId].day, e.clientX, e.clientY);
          }
        }}
        onPointerOut={() => onHoverDay?.(null)}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.28} metalness={0.35} />
      </instancedMesh>
    </group>
  );
}

export default function GitHub3DSkyline({ weeks, onHoverDay }) {
  const wrapperRef = useRef(null);
  const isVisible = useInViewport(wrapperRef, "250px");
  const [dpr] = useState(() =>
    typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1
  );

  return (
    <div
      ref={wrapperRef}
      className="relative w-full h-[260px] sm:h-[320px] rounded-2xl border border-white/10 bg-[#080504]/80 overflow-hidden cursor-grab active:cursor-grabbing"
    >
      <Canvas
        dpr={dpr}
        frameloop={isVisible ? "always" : "demand"}
        camera={{ position: [4.2, 3.8, 7.6], fov: 36, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[6, 10, 6]} intensity={1.6} color="#fff7ed" />
        <pointLight position={[-5, 3, -3]} intensity={1.4} color="#ff6b2b" distance={16} />

        <Suspense fallback={null}>
          <ContributionBars weeks={weeks} onHoverDay={onHoverDay} />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.55}
          minPolarAngle={Math.PI * 0.18}
          maxPolarAngle={Math.PI * 0.43}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-4 text-[0.65rem] font-mono uppercase tracking-wider text-gray-400 bg-black/60 px-2.5 py-1 rounded-full border border-white/10">
        Drag to orbit 3D skyline
      </div>
    </div>
  );
}
