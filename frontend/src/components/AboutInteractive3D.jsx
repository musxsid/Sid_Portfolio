import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { useInViewport } from "../hooks/useInViewport";

class WebGL3DFallback extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

const LAYER_CONFIGS = [
  { id: 0, width: 2.32, depth: 2.32, thickness: 0.085, color: "#ff7a45" },
  { id: 1, width: 2.52, depth: 2.52, thickness: 0.095, color: "#f59e0b" },
  { id: 2, width: 2.32, depth: 2.32, thickness: 0.09, color: "#ff6b2b" },
];

const RISER_POSITIONS = [
  [-0.92, -0.92],
  [0.92, -0.92],
  [-0.92, 0.92],
  [0.92, 0.92],
];

function ArchitecturalGlassStack({ activeService, pointerRef, scrollProgress }) {
  const rootRef = useRef(null);
  const layerRefs = useRef([]);
  const coreCubeRef = useRef(null);
  const packetRefs = useRef([]);
  const packetPhase = useRef(0);

  const layerGlassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#110b09",
        metalness: 0.22,
        roughness: 0.14,
        transmission: 0.38,
        thickness: 0.65,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.5,
      }),
    []
  );

  const titaniumTrimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#524c48",
        metalness: 0.88,
        roughness: 0.24,
        envMapIntensity: 1.4,
      }),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const scrollVal = scrollProgress ? scrollProgress.get() : 0.35;

    // Smooth scroll-driven 3D turntable & exploded-view layer spacing
    const spread = 0.44 + scrollVal * 0.42;
    const baseRotY = -0.62 + scrollVal * 0.95;
    const baseRotX = 0.44 - scrollVal * 0.16;

    packetPhase.current += dt * (1.25 + scrollVal * 0.4);

    if (rootRef.current) {
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        baseRotY + px * 0.26,
        5,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        baseRotX - py * 0.16,
        5,
        dt
      );
    }

    // Animate each compute slab vertically along scroll-driven spread + highlight active service layer
    LAYER_CONFIGS.forEach((cfg, idx) => {
      const grp = layerRefs.current[idx];
      if (!grp) return;
      const offsetIndex = 1 - idx; // +1 top, 0 mid, -1 bottom
      const targetY = offsetIndex * spread;
      const isFocused = activeService === idx;
      const targetZ = isFocused ? 0.18 : 0;
      const targetScale = isFocused ? 1.03 : 1;

      grp.position.y = THREE.MathUtils.damp(grp.position.y, targetY, 6, dt);
      grp.position.z = THREE.MathUtils.damp(grp.position.z, targetZ, 6, dt);
      const s = THREE.MathUtils.damp(grp.scale.x, targetScale, 6, dt);
      grp.scale.set(s, 1, s);
    });

    if (coreCubeRef.current) {
      coreCubeRef.current.rotation.y += dt * 0.65;
      coreCubeRef.current.rotation.x += dt * 0.32;
    }

    // Animate luminous signal packets pulsing vertically along the corner risers
    RISER_POSITIONS.forEach(([rx, rz], i) => {
      const mesh = packetRefs.current[i];
      if (!mesh) return;
      const t = (packetPhase.current + i * 0.38) % 2;
      const pingPong = t <= 1 ? t : 2 - t;
      mesh.position.set(rx, THREE.MathUtils.lerp(-spread, spread, pingPong), rz);
    });
  });

  return (
    <Float speed={1.5} rotationIntensity={0.14} floatIntensity={0.28}>
      <group ref={rootRef}>
        {/* 4 Brushed Titanium Corner Interconnect Posts */}
        {RISER_POSITIONS.map(([rx, rz], idx) => (
          <mesh key={`riser-${idx}`} position={[rx, 0, rz]} material={titaniumTrimMat}>
            <cylinderGeometry args={[0.014, 0.014, 1.85, 16]} />
          </mesh>
        ))}

        {/* 4 Traveling Luminous Data Packets */}
        {RISER_POSITIONS.map(([rx, rz], idx) => (
          <mesh
            key={`packet-${idx}`}
            ref={(el) => {
              packetRefs.current[idx] = el;
            }}
            position={[rx, 0, rz]}
          >
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial
              color="#fff7ed"
              emissive="#ff6b2b"
              emissiveIntensity={2.2}
            />
          </mesh>
        ))}

        {/* 3 Stacked Beveled Obsidian Glass Compute Slabs */}
        {LAYER_CONFIGS.map((layer, idx) => {
          const isFocused = activeService === idx;
          return (
            <group
              key={layer.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
            >
              {/* Main Smoked Obsidian Glass Plate */}
              <RoundedBox
                args={[layer.width, layer.thickness, layer.depth]}
                radius={0.036}
                smoothness={4}
                material={layerGlassMat}
              />

              {/* Subtle Top Architectural Wireframe Plane */}
              <mesh position={[0, layer.thickness * 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[layer.width * 0.78, layer.depth * 0.78, 5, 5]} />
                <meshBasicMaterial
                  color={isFocused ? layer.color : "#ffffff"}
                  wireframe
                  transparent
                  opacity={isFocused ? 0.34 : 0.08}
                />
              </mesh>

              {/* Glowing Ember Perimeter Edge Rails */}
              <mesh position={[0, 0, layer.depth / 2 + 0.004]}>
                <boxGeometry args={[layer.width * 0.84, 0.016, 0.012]} />
                <meshStandardMaterial
                  color={layer.color}
                  emissive={layer.color}
                  emissiveIntensity={isFocused ? 2.1 : 0.65}
                />
              </mesh>
              <mesh position={[layer.width / 2 + 0.004, 0, 0]}>
                <boxGeometry args={[0.012, 0.016, layer.depth * 0.84]} />
                <meshStandardMaterial
                  color={layer.color}
                  emissive={layer.color}
                  emissiveIntensity={isFocused ? 1.8 : 0.45}
                />
              </mesh>

              {/* Center Illuminated Core Node on Middle Layer */}
              {idx === 1 && (
                <mesh ref={coreCubeRef} position={[0, 0.02, 0]}>
                  <octahedronGeometry args={[0.26, 0]} />
                  <meshStandardMaterial
                    color="#fff7ed"
                    emissive="#ff6b2b"
                    emissiveIntensity={isFocused ? 2.4 : 1.45}
                    roughness={0.18}
                    metalness={0.35}
                  />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    </Float>
  );
}

export default function AboutInteractive3D({ activeService = 0, scrollProgress }) {
  const wrapRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const isVisible = useInViewport(wrapRef, "250px");
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [dpr] = useState(() =>
    typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1
  );

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const handleMouseMove = (e) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleMouseLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[290px] sm:h-[360px] lg:h-[440px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
    >
      {/* Subtle Ambient Ember Studio Rim behind Glass Architecture Stack */}
      <div
        aria-hidden="true"
        className="absolute w-[240px] sm:w-[310px] lg:w-[350px] h-[240px] sm:h-[310px] lg:h-[350px] rounded-full blur-[90px] pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 107, 43, 0.24) 0%, rgba(234, 88, 12, 0.1) 50%, transparent 78%)",
        }}
      />

      <WebGL3DFallback
        fallback={
          <div className="w-48 h-48 rounded-2xl border border-accent-warm/30 bg-accent-warm/10 animate-pulse" />
        }
      >
        <Canvas
          dpr={dpr}
          frameloop={isVisible ? "always" : "demand"}
          camera={{ position: [0, 0.45, 5.4], fov: 37, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
          style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 6, 4]} intensity={1.85} color="#fff7ed" />
          <pointLight position={[-3.5, -1.5, 3.5]} intensity={1.55} color="#ff6b2b" distance={11} />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.6}
              color="#fff5eb"
              position={[0, 5, 3]}
              rotation={[Math.PI / 3, 0, 0]}
              scale={[8, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#ff7a45"
              position={[-5, 0, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[5, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2.0}
              color="#e2e8f0"
              position={[5, 1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[5, 4, 1]}
            />
          </Environment>

          <Suspense fallback={null}>
            <Sparkles
              count={20}
              scale={[3.4, 3.0, 2.8]}
              size={1.8}
              speed={0.3}
              opacity={0.45}
              color="#ff8a4c"
            />
            <ArchitecturalGlassStack
              activeService={activeService}
              pointerRef={pointerRef}
              scrollProgress={scrollProgress}
            />
          </Suspense>

          {!isTouchDevice && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.07}
            />
          )}
        </Canvas>
      </WebGL3DFallback>
    </div>
  );
}
