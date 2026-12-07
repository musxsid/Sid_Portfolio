import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useInViewport } from "../hooks/useInViewport";

// ---------------------------------------------------------------------------
// Error boundary so non-WebGL browsers gracefully degrade without crashing
// ---------------------------------------------------------------------------
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

// ---------------------------------------------------------------------------
// Utility smoothstep / clamped piecewise interpolation (mirrors Framer curves)
// ---------------------------------------------------------------------------
function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerpRange(val, inMin, inMax, outMin, outMax) {
  if (inMax === inMin) return outMax;
  const t = clamp01((val - inMin) / (inMax - inMin));
  return outMin + (outMax - outMin) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Procedural Canvas Textures for authentic Lenovo Yoga Luna Grey details
// ---------------------------------------------------------------------------
function createBrushedAluminumTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#8a8f96";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle horizontal brushed anodized micro-grain
  for (let y = 0; y < 512; y++) {
    const shade = 132 + Math.floor((Math.sin(y * 0.7) + Math.random() * 0.8) * 6);
    ctx.fillStyle = `rgb(${shade}, ${shade + 3}, ${shade + 8})`;
    ctx.fillRect(0, y, 512, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createYogaTopLidTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1100;
  const ctx = canvas.getContext("2d");

  // Luna Grey metallic gradient base matching Lenovo Yoga Slim 7i anodized finish
  const grad = ctx.createLinearGradient(0, 0, 1600, 1100);
  grad.addColorStop(0, "#aeb4bc");
  grad.addColorStop(0.5, "#949aa3");
  grad.addColorStop(1, "#7e848d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1600, 1100);

  // Subtle brushed aluminum sheen lines
  ctx.globalAlpha = 0.055;
  for (let y = 0; y < 1100; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? "#ffffff" : "#000000";
    ctx.fillRect(0, y, 1600, 1);
  }
  ctx.globalAlpha = 1;

  // Vertical "YOGA" wordmark on top-left (high-contrast etched chrome matching Lenovo Yoga Slim 7i lid)
  ctx.save();
  ctx.translate(120, 260);
  ctx.rotate(-Math.PI / 2);
  ctx.font = "700 58px 'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("YOGA", 1.8, -1.8);
  ctx.fillStyle = "rgba(20, 23, 28, 0.92)";
  ctx.fillText("YOGA", 0, 0);
  ctx.restore();

  // Vertical brushed "Lenovo" badge on bottom-right edge
  ctx.save();
  ctx.translate(1526, 915);
  ctx.rotate(-Math.PI / 2);

  // Badge plate
  ctx.fillStyle = "#6c7178";
  ctx.fillRect(-76, -23, 152, 46);
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 2;
  ctx.strokeRect(-76, -23, 152, 46);

  // Engraved Lenovo text
  ctx.font = "700 26px 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif";
  ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Lenovo", 1, 0);
  ctx.fillStyle = "rgba(20, 22, 26, 0.9)";
  ctx.fillText("Lenovo", 0, 1);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 16;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createKeyboardDeckTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1100;
  const ctx = canvas.getContext("2d");

  // Brushed aluminum unibody palmrest & deck
  const baseGrad = ctx.createLinearGradient(0, 0, 0, 1100);
  baseGrad.addColorStop(0, "#7b8087");
  baseGrad.addColorStop(0.45, "#878c93");
  baseGrad.addColorStop(1, "#797e85");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 1600, 1100);

  // Micro-brushed lines
  ctx.globalAlpha = 0.045;
  for (let y = 0; y < 1100; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? "#ffffff" : "#000000";
    ctx.fillRect(0, y, 1600, 1);
  }
  ctx.globalAlpha = 1;

  // Recessed keyboard well
  const kbX = 118;
  const kbY = 92;
  const kbW = 1364;
  const kbH = 490;
  ctx.fillStyle = "#484c52";
  ctx.beginPath();
  ctx.roundRect(kbX, kbY, kbW, kbH, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Island-style Yoga keyboard rows (6 rows)
  const rows = [
    // Function row (14 compact keys)
    Array(14).fill(1),
    // Number row
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.85],
    // QWERTY row
    [1.45, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
    // ASDF row
    [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.1],
    // ZXCV row
    [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.65],
    // Bottom modifier + Spacebar + Arrows row
    [1.2, 1.1, 1.1, 1.2, 5.25, 1.1, 1.1, 1, 1, 1],
  ];

  const pad = 14;
  const innerW = kbW - pad * 2;
  const innerH = kbH - pad * 2;
  const rowGap = 9;
  const fnHeight = 46;
  const stdHeight = (innerH - fnHeight - rowGap * 5) / 5;

  let curY = kbY + pad;
  rows.forEach((row, rIdx) => {
    const h = rIdx === 0 ? fnHeight : stdHeight;
    const totalUnits = row.reduce((a, b) => a + b, 0);
    const keyGap = 9;
    const availW = innerW - keyGap * (row.length - 1);
    let curX = kbX + pad;

    row.forEach((unit) => {
      const w = (unit / totalUnits) * availW;

      // Key drop shadow
      ctx.fillStyle = "rgba(10, 12, 15, 0.7)";
      ctx.beginPath();
      ctx.roundRect(curX, curY + 2, w, h, 7);
      ctx.fill();

      // Keycap surface (charcoal slate with subtle top bevel)
      const keyGrad = ctx.createLinearGradient(0, curY, 0, curY + h);
      keyGrad.addColorStop(0, "#3b3f46");
      keyGrad.addColorStop(1, "#2a2d33");
      ctx.fillStyle = keyGrad;
      ctx.beginPath();
      ctx.roundRect(curX, curY, w, h, 7);
      ctx.fill();

      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle orange/white backlit key legend tick
      ctx.fillStyle = "rgba(235, 240, 245, 0.25)";
      ctx.fillRect(curX + 9, curY + 9, Math.min(10, w * 0.28), 2.5);

      curX += w + keyGap;
    });

    curY += h + rowGap;
  });

  // Seamless wide glass trackpad (centered under spacebar)
  const tpW = 560;
  const tpH = 365;
  const tpX = (1600 - tpW) / 2;
  const tpY = 640;

  const tpGrad = ctx.createLinearGradient(tpX, tpY, tpX + tpW, tpY + tpH);
  tpGrad.addColorStop(0, "#757a82");
  tpGrad.addColorStop(1, "#6b7078");
  ctx.fillStyle = tpGrad;
  ctx.beginPath();
  ctx.roundRect(tpX, tpY, tpW, tpH, 16);
  ctx.fill();

  ctx.strokeStyle = "rgba(20, 22, 26, 0.55)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Bottom-right Lenovo badge on palmrest (matches Yoga Slim 7i chassis)
  ctx.save();
  ctx.translate(1542, 955);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#62676f";
  ctx.fillRect(-55, -16, 110, 32);
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-55, -16, 110, 32);
  ctx.font = "700 19px 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif";
  ctx.fillStyle = "rgba(22, 24, 28, 0.85)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Lenovo", 0, 1);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 16;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------------------------------------------------------------------------
// Crisp 1280x800 Dynamic Display Renderer (Fast Zero-Mipmap OLED Canvas)
// ---------------------------------------------------------------------------
function drawVectorIcon(ctx, type, cx, cy, size, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const r = size * 0.44;

  const traceShape = () => {
    if (type === "globe") {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.46, r, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.moveTo(-r * 0.86, -r * 0.45);
      ctx.lineTo(r * 0.86, -r * 0.45);
      ctx.moveTo(-r * 0.86, r * 0.45);
      ctx.lineTo(r * 0.86, r * 0.45);
      ctx.stroke();
    } else if (type === "shield") {
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.05);
      ctx.lineTo(r * 0.9, -r * 0.65);
      ctx.quadraticCurveTo(r * 0.92, r * 0.45, 0, r * 1.05);
      ctx.quadraticCurveTo(-r * 0.92, r * 0.45, -r * 0.9, -r * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-r * 0.34, r * 0.04);
      ctx.lineTo(-r * 0.08, r * 0.3);
      ctx.lineTo(r * 0.38, -r * 0.24);
      ctx.stroke();
    } else if (type === "database") {
      const rx = r * 0.85;
      const ry = r * 0.32;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.58, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-rx, -r * 0.58);
      ctx.lineTo(-rx, r * 0.58);
      ctx.ellipse(0, r * 0.58, rx, ry, 0, Math.PI, 0, true);
      ctx.lineTo(rx, -r * 0.58);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI, false);
      ctx.stroke();
    } else if (type === "chevron") {
      ctx.beginPath();
      ctx.moveTo(-r * 0.65, -r * 0.26);
      ctx.lineTo(0, r * 0.36);
      ctx.lineTo(r * 0.65, -r * 0.26);
      ctx.stroke();
    }
  };

  // Lightweight dual-stroke outer glow replaces expensive software shadowBlur
  ctx.strokeStyle = `rgba(255, 107, 43, ${alpha * 0.24})`;
  ctx.fillStyle = `rgba(255, 114, 53, ${alpha * 0.14})`;
  ctx.lineWidth = 15;
  traceShape();

  ctx.strokeStyle = `rgba(255, 114, 53, ${alpha})`;
  ctx.fillStyle = "transparent";
  ctx.lineWidth = 5.5;
  traceShape();

  ctx.restore();
}

function createFloorGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
  grad.addColorStop(0, "rgba(255, 114, 53, 0.9)");
  grad.addColorStop(0.45, "rgba(234, 88, 12, 0.38)");
  grad.addColorStop(0.8, "rgba(234, 88, 12, 0.06)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScreenBackdropCanvas(w, h) {
  const bgCanvas = document.createElement("canvas");
  bgCanvas.width = w;
  bgCanvas.height = h;
  const ctx = bgCanvas.getContext("2d");

  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, "rgba(12, 7, 5, 0.98)");
  bgGrad.addColorStop(0.55, "rgba(38, 16, 8, 0.92)");
  bgGrad.addColorStop(1, "rgba(125, 45, 16, 0.55)");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  const radialGlow = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.52, w * 0.55);
  radialGlow.addColorStop(0, "rgba(255, 108, 45, 0.18)");
  radialGlow.addColorStop(0.6, "rgba(229, 90, 40, 0.06)");
  radialGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = radialGlow;
  ctx.fillRect(0, 0, w, h);

  return bgCanvas;
}

const SLIDES = [
  {
    icon: "globe",
    title: "Web Architecture",
    subtitle: "Building premium frontend experiences.",
  },
  {
    icon: "shield",
    title: "Enterprise Security",
    subtitle: "Configuring advanced authentication.",
  },
  {
    icon: "database",
    title: "Infinite Scalability",
    subtitle: "Architecting distributed databases.",
  },
  {
    icon: "chevron",
    title: "Windows 11 Desktop",
    subtitle: "Click laptop to open desktop.",
  },
];

function paintDisplayCanvas(ctx, w, h, scrollVal, elapsed, backdropCanvas, hoverIntensity) {
  // Base dark OLED screen surface
  ctx.fillStyle = "#060404";
  ctx.fillRect(0, 0, w, h);

  // Screen powers on cleanly as the lid opens (0.31 -> 0.37)
  const screenGlow = smoothstep(0.31, 0.37, scrollVal);
  if (screenGlow <= 0.005) return;

  ctx.save();
  ctx.globalAlpha = screenGlow;

  // Blit pre-baked gradient backdrop in 1 draw call (zero per-frame gradient allocation)
  ctx.drawImage(backdropCanvas, 0, 0, w, h);

  // Subtle architectural frame border inside screen (brightens warmly on hover)
  ctx.strokeStyle =
    hoverIntensity > 0.1
      ? `rgba(255, 122, 69, ${0.14 + hoverIntensity * 0.35})`
      : "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = hoverIntensity > 0.1 ? 3 : 2;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // Slide coordinate system cleanly scaled from virtual 1920x1200 layout
  const sx = w / 1920;
  const sy = h / 1200;
  ctx.save();
  ctx.scale(sx, sy);

  const vw = 1920;
  const vh = 1200;

  const slideStates = [
    {
      opacity:
        scrollVal < 0.47
          ? lerpRange(scrollVal, 0.32, 0.37, 0, 1)
          : lerpRange(scrollVal, 0.47, 0.52, 1, 0),
      scale:
        scrollVal < 0.44
          ? lerpRange(scrollVal, 0.32, 0.37, 0.88, 1)
          : lerpRange(scrollVal, 0.45, 0.52, 1, 0.9),
    },
    {
      opacity:
        scrollVal < 0.65
          ? lerpRange(scrollVal, 0.49, 0.54, 0, 1)
          : lerpRange(scrollVal, 0.65, 0.70, 1, 0),
      scale:
        scrollVal < 0.62
          ? lerpRange(scrollVal, 0.49, 0.54, 0.88, 1)
          : lerpRange(scrollVal, 0.63, 0.70, 1, 0.9),
    },
    {
      opacity:
        scrollVal < 0.83
          ? lerpRange(scrollVal, 0.67, 0.72, 0, 1)
          : lerpRange(scrollVal, 0.83, 0.88, 1, 0),
      scale:
        scrollVal < 0.80
          ? lerpRange(scrollVal, 0.67, 0.72, 0.88, 1)
          : lerpRange(scrollVal, 0.81, 0.88, 1, 0.9),
    },
    {
      opacity: lerpRange(scrollVal, 0.85, 0.9, 0, 1),
      scale: lerpRange(scrollVal, 0.85, 0.9, 0.88, 1),
    },
  ];

  let activeSlideIdx = 0;
  slideStates.forEach((st, idx) => {
    if (st.opacity > 0.35) activeSlideIdx = idx;
  });

  SLIDES.forEach((slide, idx) => {
    const { opacity, scale } = slideStates[idx];
    if (opacity <= 0.01) return;

    ctx.save();
    ctx.globalAlpha = screenGlow * opacity;
    ctx.translate(vw / 2, vh / 2);
    ctx.scale(scale, scale);

    const bounceY = idx === 3 ? Math.sin(elapsed * 3.1) * 14 : 0;
    drawVectorIcon(ctx, slide.icon, 0, -125 + bounceY, 155, opacity);

    ctx.font = "800 84px 'Outfit', system-ui, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(slide.title, 0, 32);

    ctx.font = "400 42px 'Inter', system-ui, sans-serif";
    ctx.fillStyle = "rgba(214, 207, 201, 0.9)";
    ctx.fillText(slide.subtitle, 0, 118);

    ctx.restore();
  });

  // Minimalist slide progress indicators + subtle interactive badge at bottom of screen
  const pillY = vh - 78;
  const totalDots = SLIDES.length;
  const dotSpacing = 44;
  const startX = vw / 2 - ((totalDots - 1) * dotSpacing) / 2;

  for (let i = 0; i < totalDots; i++) {
    const isActive = i === activeSlideIdx;
    ctx.fillStyle = isActive ? "#ff7235" : "rgba(255, 255, 255, 0.22)";
    ctx.beginPath();
    if (isActive) {
      ctx.roundRect(startX + i * dotSpacing - 14, pillY - 4, 28, 8, 4);
    } else {
      ctx.arc(startX + i * dotSpacing, pillY, 4.5, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 3D Lenovo Yoga Laptop Mesh, Raycast Hit Testing & Zoom-Focus Animation
// ---------------------------------------------------------------------------
function LenovoYogaMesh({
  scrollYProgress,
  pointerRef,
  isFocused,
  isHovered,
  onOpenWorkstation,
  onHoverChange,
}) {
  const { size, camera } = useThree();
  const isMobile = size.width < 768;

  const positionGroupRef = useRef(null);
  const tiltGroupRef = useRef(null);
  const spinGroupRef = useRef(null);
  const lidGroupRef = useRef(null);

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const ndcVec = useMemo(() => new THREE.Vector2(), []);
  const lastHoverSent = useRef(false);
  const currentScrollRef = useRef(0);

  // Materials & Procedural Textures
  const aluminumTex = useMemo(() => createBrushedAluminumTexture(), []);
  const topLidTex = useMemo(() => createYogaTopLidTexture(), []);
  const keyboardDeckTex = useMemo(() => createKeyboardDeckTexture(), []);
  const floorGlowTex = useMemo(() => createFloorGlowTexture(), []);

  // Screen 1280x800 Dynamic Canvas + Zero-Mipmap Linear Texture (zero GPU upload stalls!)
  const { screenCanvas, screenCtx, screenTexture, screenBackdrop } = useMemo(() => {
    const w = 1280;
    const h = 800;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    const tex = new THREE.CanvasTexture(canvas);
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    return {
      screenCanvas: canvas,
      screenCtx: ctx,
      screenTexture: tex,
      screenBackdrop: createScreenBackdropCanvas(w, h),
    };
  }, []);

  useEffect(() => {
    return () => {
      aluminumTex.dispose();
      topLidTex.dispose();
      keyboardDeckTex.dispose();
      floorGlowTex.dispose();
      screenTexture.dispose();
    };
  }, [aluminumTex, topLidTex, keyboardDeckTex, floorGlowTex, screenTexture]);

  const baseMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: aluminumTex,
        color: "#a7acb3",
        metalness: 0.85,
        roughness: 0.28,
        envMapIntensity: 1.4,
      }),
    [aluminumTex]
  );

  const darkTrimMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#15171b",
        metalness: 0.35,
        roughness: 0.45,
      }),
    []
  );

  const bezelGlassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#090a0d",
        metalness: 0.1,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      }),
    []
  );

  const topLidMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: topLidTex,
        metalness: 0.82,
        roughness: 0.27,
        envMapIntensity: 1.45,
      }),
    [topLidTex]
  );

  const deckMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: keyboardDeckTex,
        metalness: 0.72,
        roughness: 0.34,
        envMapIntensity: 1.25,
      }),
    [keyboardDeckTex]
  );

  const screenPanelMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: screenTexture,
        emissiveMap: screenTexture,
        emissive: new THREE.Color("#ffffff"),
        emissiveIntensity: 1.05,
        roughness: 0.15,
        metalness: 0.05,
      }),
    [screenTexture]
  );

  // Dimensions (16:10 sleek Yoga ultrabook proportions)
  const W = 3.28;
  const D = 2.24;
  const baseH = 0.088;
  const lidH = 0.044;

  const shadowMatRef = useRef(null);

  // Raycast pointer interactions against 3D laptop mesh without blocking Hero wheel scroll or buttons
  useEffect(() => {
    if (isFocused) {
      if (lastHoverSent.current) {
        lastHoverSent.current = false;
        onHoverChange?.(false);
      }
      return;
    }

    const hitTestMesh = (clientX, clientY, target) => {
      if (!spinGroupRef.current || currentScrollRef.current < 0.08) return false;
      if (target instanceof Element) {
        if (target.closest("a, button, .chatbot-container, nav, [role='dialog']")) {
          return false;
        }
      }
      ndcVec.x = (clientX / window.innerWidth) * 2 - 1;
      ndcVec.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(ndcVec, camera);
      const hits = raycaster.intersectObject(spinGroupRef.current, true);
      return hits.length > 0;
    };

    const onPointerMove = (e) => {
      const hit = hitTestMesh(e.clientX, e.clientY, e.target);
      if (hit !== lastHoverSent.current) {
        lastHoverSent.current = hit;
        onHoverChange?.(hit);
      }
    };

    const onClick = (e) => {
      const hit = hitTestMesh(e.clientX, e.clientY, e.target);
      if (hit) {
        onOpenWorkstation?.();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("click", onClick);
    };
  }, [camera, raycaster, ndcVec, isFocused, onHoverChange, onOpenWorkstation]);

  // Scroll + Pointer + Zoom Focus Frame Loop (zero React re-renders!)
  const smoothedScroll = useRef(0);
  const focusProgress = useRef(0);
  const hoverProgress = useRef(0);
  const lastPaintedVal = useRef(-1);
  const lastPaintedHover = useRef(-1);
  const lastBouncePaintTime = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetScroll = scrollYProgress ? scrollYProgress.get() : 0;

    smoothedScroll.current = THREE.MathUtils.damp(smoothedScroll.current, targetScroll, 10, dt);
    focusProgress.current = THREE.MathUtils.damp(focusProgress.current, isFocused ? 1 : 0, 8, dt);
    hoverProgress.current = THREE.MathUtils.damp(hoverProgress.current, isHovered ? 1 : 0, 9, dt);

    const p = smoothedScroll.current;
    const f = focusProgress.current;
    const hv = hoverProgress.current;
    currentScrollRef.current = p;

    // 1. Compute resting world width strictly from fixed base camera (z=6.7, fov=34) so zooming never corrupts layout size on close
    const baseViewHeight = 2 * Math.tan((34 * Math.PI) / 360) * 6.7;
    const baseViewWidth = baseViewHeight * (size.width / Math.max(1, size.height));

    const entryEase = smoothstep(0.02, 0.34, p);
    const baseOpen = smoothstep(0.08, 0.35, p);
    const openProgress = Math.max(baseOpen, f);

    const mobileMaxScale = Math.min(0.72, (baseViewWidth * 0.86) / 3.28);
    const desktopScaleEnd = Math.min(0.86, (baseViewWidth * 0.44) / 3.28);

    const scrollScale = isMobile
      ? THREE.MathUtils.lerp(mobileMaxScale * 0.86, mobileMaxScale, smoothstep(0.05, 0.95, p))
      : THREE.MathUtils.lerp(desktopScaleEnd * 0.84, desktopScaleEnd, smoothstep(0.05, 0.95, p));
    const targetScale = THREE.MathUtils.lerp(scrollScale, isMobile ? 0.92 : 1.04, f);

    const scrollX = isMobile
      ? THREE.MathUtils.lerp(baseViewWidth * 1.45, 0.0, entryEase)
      : THREE.MathUtils.lerp(baseViewWidth * 0.78, baseViewWidth * 0.24, entryEase);
    const targetX = THREE.MathUtils.lerp(scrollX, 0, f);

    const scrollY = isMobile
      ? THREE.MathUtils.lerp(-0.9, -0.96, baseOpen)
      : THREE.MathUtils.lerp(-0.22, -0.68, baseOpen);
    const targetY = THREE.MathUtils.lerp(scrollY, -0.82, f);

    const floatY = Math.sin(state.clock.elapsedTime * 1.4) * 0.028 * entryEase * (1 - f);

    if (positionGroupRef.current) {
      positionGroupRef.current.position.set(targetX, targetY + floatY, 0);
      positionGroupRef.current.scale.setScalar(targetScale);
    }

    if (shadowMatRef.current) {
      shadowMatRef.current.opacity = Math.max(entryEase * 0.26, f * 0.2) + hv * 0.08;
    }

    // Smooth camera dive into OLED center when workstation launches
    const pointerX = isMobile || f > 0.2 ? 0 : (pointerRef?.current?.x ?? 0);
    const pointerY = isMobile || f > 0.2 ? 0 : (pointerRef?.current?.y ?? 0);
    const desiredCamX = THREE.MathUtils.lerp(pointerX * 0.14, 0, f);
    const desiredCamY = THREE.MathUtils.lerp(0.22 - pointerY * 0.09, 0.12, f);
    const desiredCamZ = THREE.MathUtils.lerp(6.7, 2.75, f);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCamX, 7, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamY, 7, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamZ, 7, dt);
    camera.lookAt(0, THREE.MathUtils.lerp(0.15, 0.1, f), 0);

    // 2. 180-Degree Turnaround & Pitch Alignment (levels flat to camera during zoom)
    const turnProgress = Math.max(smoothstep(0.04, 0.35, p), f);
    const baseSpinY = THREE.MathUtils.lerp(Math.PI * 0.95, 0, turnProgress);
    const baseTiltX = THREE.MathUtils.lerp(THREE.MathUtils.lerp(0.52, 0.18, turnProgress), 0.04, f);

    const mouseSpinOffset = pointerX * 0.075 * entryEase * (1 - f);
    const mouseTiltOffset = -pointerY * 0.045 * entryEase * (1 - f);

    if (spinGroupRef.current) {
      spinGroupRef.current.rotation.y = THREE.MathUtils.damp(
        spinGroupRef.current.rotation.y,
        baseSpinY + mouseSpinOffset,
        8,
        dt
      );
    }

    if (tiltGroupRef.current) {
      tiltGroupRef.current.rotation.x = THREE.MathUtils.damp(
        tiltGroupRef.current.rotation.x,
        baseTiltX + mouseTiltOffset,
        8,
        dt
      );
    }

    // 3. Lid Opens Smoothly While Turning Around (0deg closed -> ~100deg open)
    const lidAngle = -openProgress * THREE.MathUtils.lerp(1.745, 1.61, f);
    if (lidGroupRef.current) {
      lidGroupRef.current.rotation.x = lidAngle;
    }

    screenPanelMaterial.emissiveIntensity = 1.05 + hv * 0.16 + f * 0.35;

    // 4. Redraw 1280x800 screen canvas only on meaningful scroll/hover/bounce delta
    const now = state.clock.elapsedTime;
    const bounceActive = p > 0.85 && now - lastBouncePaintTime.current > 0.033;
    const scrollChanged = Math.abs(p - lastPaintedVal.current) > 0.004;
    const hoverChanged = Math.abs(hv - lastPaintedHover.current) > 0.025;
    if (scrollChanged || hoverChanged || bounceActive) {
      lastPaintedVal.current = p;
      lastPaintedHover.current = hv;
      if (bounceActive) lastBouncePaintTime.current = now;
      paintDisplayCanvas(
        screenCtx,
        screenCanvas.width,
        screenCanvas.height,
        p,
        now,
        screenBackdrop,
        hv
      );
      screenTexture.needsUpdate = true;
    }
  });

  return (
    <group ref={positionGroupRef}>
      {/* Grounded warm ambient floor glow plane beneath the 3D chassis (soft radial dissolve, zero hard rim) */}
      <mesh position={[0, -0.24, 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.4, 4.4]} />
        <meshBasicMaterial
          ref={shadowMatRef}
          map={floorGlowTex}
          color="#ff6b2b"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Outer pitch turntable so rotation.x always tilts toward/away from camera */}
      <group ref={tiltGroupRef}>
        {/* Inner Y turntable so laptop rotates smoothly 180 deg around vertical axis */}
        <group ref={spinGroupRef}>
          {/* ==================== BASE / LOWER CHASSIS ==================== */}
          <group position={[0, -0.02, 0]}>
            {/* Main chamfered Luna Grey aluminum chassis */}
            <RoundedBox
              args={[W, baseH, D]}
              radius={0.032}
              smoothness={4}
              material={baseMaterial}
            />

            {/* Top Keyboard & Trackpad Deck Surface */}
            <mesh
              position={[0, baseH / 2 + 0.001, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              material={deckMaterial}
            >
              <planeGeometry args={[W - 0.07, D - 0.07]} />
            </mesh>

            {/* Rear Hinge Barrel (sleek dark aluminum cylinder) */}
            <mesh
              position={[0, baseH / 2 + 0.005, -D / 2 + 0.055]}
              rotation={[0, 0, Math.PI / 2]}
              material={darkTrimMaterial}
            >
              <cylinderGeometry args={[0.026, 0.026, W * 0.72, 16]} />
            </mesh>

            {/* Left Side Ports (HDMI + Dual USB-C) matching Yoga profile */}
            <mesh position={[-W / 2 - 0.001, 0, -0.52]} material={darkTrimMaterial}>
              <boxGeometry args={[0.008, 0.026, 0.16]} />
            </mesh>
            <mesh position={[-W / 2 - 0.001, 0, -0.25]} material={darkTrimMaterial}>
              <boxGeometry args={[0.008, 0.022, 0.1]} />
            </mesh>
            <mesh position={[-W / 2 - 0.001, 0, -0.06]} material={darkTrimMaterial}>
              <boxGeometry args={[0.008, 0.022, 0.1]} />
            </mesh>

            {/* Right Side Ports (USB-A + Audio Jack + Camera Shutter / Power) */}
            <mesh position={[W / 2 + 0.001, 0, -0.46]} material={darkTrimMaterial}>
              <boxGeometry args={[0.008, 0.028, 0.17]} />
            </mesh>
            <mesh position={[W / 2 + 0.001, 0, -0.18]} rotation={[0, 0, Math.PI / 2]} material={darkTrimMaterial}>
              <cylinderGeometry args={[0.015, 0.015, 0.01, 12]} />
            </mesh>
            <mesh position={[W / 2 + 0.001, 0, 0.08]} material={darkTrimMaterial}>
              <boxGeometry args={[0.008, 0.018, 0.09]} />
            </mesh>

            {/* 4 Subtle Bottom Rubber Feet */}
            {[
              [-W * 0.41, -D * 0.4],
              [W * 0.41, -D * 0.4],
              [-W * 0.41, D * 0.4],
              [W * 0.41, D * 0.4],
            ].map(([fx, fz], idx) => (
              <mesh
                key={idx}
                position={[fx, -baseH / 2 - 0.006, fz]}
                material={darkTrimMaterial}
              >
                <cylinderGeometry args={[0.05, 0.055, 0.016, 12]} />
              </mesh>
            ))}
          </group>

          {/* ==================== HINGE & UPPER LID ASSEMBLY ==================== */}
          <group ref={lidGroupRef} position={[0, baseH / 2 - 0.005, -D / 2 + 0.05]}>
            {/* Lid center offset forward from hinge */}
            <group position={[0, lidH / 2 + 0.004, (D - 0.06) / 2]}>
              {/* Ultra-thin Aluminum Lid Shell */}
              <RoundedBox
                args={[W, lidH, D - 0.06]}
                radius={0.02}
                smoothness={4}
                material={baseMaterial}
              />

              {/* Signature Lenovo Yoga Raised Top Camera Lip / Notch */}
              <RoundedBox
                args={[0.74, lidH * 0.85, 0.055]}
                radius={0.014}
                smoothness={3}
                position={[0, 0, (D - 0.06) / 2 + 0.015]}
                material={baseMaterial}
              />

              {/* Top Exterior Lid Surface with YOGA & Lenovo branding */}
              <mesh
                position={[0, lidH / 2 + 0.001, 0]}
                rotation={[-Math.PI / 2, 0, Math.PI]}
                material={topLidMaterial}
              >
                <planeGeometry args={[W - 0.04, D - 0.1]} />
              </mesh>

              {/* Inner Display Glass Bezel (faces -Y when closed => +Z when open!) */}
              <mesh
                position={[0, -lidH / 2 - 0.001, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                material={bezelGlassMaterial}
              >
                <planeGeometry args={[W - 0.045, D - 0.1]} />
              </mesh>

              {/* Webcam Lens Dot inside top bezel */}
              <mesh
                position={[0, -lidH / 2 - 0.0025, (D - 0.06) / 2 - 0.015]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <circleGeometry args={[0.014, 16]} />
                <meshBasicMaterial color="#2a2d33" />
              </mesh>
              <mesh
                position={[0.045, -lidH / 2 - 0.0025, (D - 0.06) / 2 - 0.015]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <circleGeometry args={[0.006, 12]} />
                <meshBasicMaterial color="#ff7235" />
              </mesh>

              {/* Active 16:10 OLED Screen Panel (faces +Z upright when lid opens -90deg!) */}
              <mesh
                position={[0, -lidH / 2 - 0.003, -0.02]}
                rotation={[Math.PI / 2, 0, 0]}
                material={screenPanelMaterial}
              >
                <planeGeometry args={[W - 0.14, D - 0.25]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Exported 3D Stage Wrapper
// ---------------------------------------------------------------------------
export default function Laptop3D({
  scrollYProgress,
  isFocused = false,
  isHovered = false,
  onOpenWorkstation,
  onHoverChange,
}) {
  const containerRef = useRef(null);
  const isVisible = useInViewport(containerRef, "60px");
  const pointerRef = useRef({ x: 0, y: 0 });
  const [dpr] = useState(() =>
    typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 1.5) : 1
  );

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full pointer-events-none select-none">
      <WebGLErrorBoundary
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="px-6 py-4 rounded-2xl border border-white/10 bg-black/50 text-center">
              <p className="font-display font-bold text-white text-lg">
                Web Architecture • Security • Scalability
              </p>
            </div>
          </div>
        }
      >
        <Canvas
          dpr={dpr}
          frameloop={isVisible ? "always" : "demand"}
          camera={{ position: [0, 0.22, 6.7], fov: 34, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          style={{ width: "100%", height: "100%", pointerEvents: "none" }}
        >
          {/* Studio Lighting tuned for brushed Luna Grey aluminum & warm ember accents */}
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 6, 5]} intensity={1.7} color="#fff7ed" />
          <directionalLight position={[-5, 3, -3]} intensity={0.9} color="#ff7a45" />
          <pointLight position={[2.2, -1.5, 3.2]} intensity={1.2} color="#ff6b2b" distance={10} />

          {/* Procedural Local Studio Environment baked once at frame 1 for peak GPU efficiency */}
          <Environment frames={1} resolution={64}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#fff5eb"
              position={[0, 5, 3]}
              rotation={[Math.PI / 3, 0, 0]}
              scale={[10, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#ff8a4c"
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2.1}
              color="#e2e8f0"
              position={[6, 2, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={1.1}
              color="#ff6224"
              position={[0, -4, 1]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[8, 8, 1]}
            />
          </Environment>

          <Suspense fallback={null}>
            {/* Ambient 3D depth embers floating behind and around the 3D workstation */}
            <Sparkles
              count={24}
              scale={[8.5, 4.8, 3.6]}
              size={2.1}
              speed={0.32}
              opacity={0.48}
              color="#ff7a45"
            />
            <LenovoYogaMesh
              scrollYProgress={scrollYProgress}
              pointerRef={pointerRef}
              isFocused={isFocused}
              isHovered={isHovered}
              onOpenWorkstation={onOpenWorkstation}
              onHoverChange={onHoverChange}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
