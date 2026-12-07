import { useEffect, useRef } from "react";
import { observeElementVisibility } from "../hooks/useInViewport";

/**
 * NewsletterBackground: 3D Perspective Ember Horizon Grid & Rising Data Pillars
 * Visually distinct from Contact's concentric orbital rings:
 * - Tilted 3D perspective architectural plane vanishing into warm obsidian horizon
 * - Cursor-reactive vanishing point tilt + nearest-node warm ember illumination
 * - Rising vertical signal beams & crisp geometric sparks tuned for 60-120 FPS
 */
export default function NewsletterBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = null;
    let isRunning = false;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const mouse = {
      normX: 0,
      normY: 0,
      targetNormX: 0,
      targetNormY: 0,
      px: -1000,
      py: -1000,
      active: false,
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientY >= rect.top - 100 &&
        e.clientY <= rect.bottom + 100 &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right
      ) {
        mouse.px = e.clientX - rect.left;
        mouse.py = e.clientY - rect.top;
        mouse.targetNormX = (mouse.px / Math.max(1, width) - 0.5) * 2;
        mouse.targetNormY = (mouse.py / Math.max(1, height) - 0.5) * 2;
        mouse.active = true;
      } else {
        mouse.active = false;
        mouse.targetNormX = 0;
        mouse.targetNormY = 0;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetNormX = 0;
      mouse.targetNormY = 0;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    // Rising vertical telemetry beams across the horizon plane
    const beams = Array.from({ length: 24 }, (_, i) => ({
      lane: (i / 23) * 2 - 1, // -1 .. +1 perspective X lane
      depth: Math.random(),
      speed: 0.0018 + Math.random() * 0.0022,
      heightFactor: 0.14 + Math.random() * 0.24,
      color: i % 3 === 0 ? "255, 107, 43" : i % 3 === 1 ? "245, 158, 11" : "255, 160, 110",
    }));

    let scrollOffset = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouse.normX += (mouse.targetNormX - mouse.normX) * 0.06;
      mouse.normY += (mouse.targetNormY - mouse.normY) * 0.06;
      scrollOffset = (scrollOffset + 0.0045) % 1;

      const horizonY = height * (0.34 + mouse.normY * 0.04);
      const vanishX = width * (0.5 + mouse.normX * 0.06);

      // Subtle horizon glow band
      const horizonGlow = ctx.createLinearGradient(0, horizonY - 80, 0, horizonY + 120);
      horizonGlow.addColorStop(0, "transparent");
      horizonGlow.addColorStop(0.5, "rgba(255, 107, 43, 0.09)");
      horizonGlow.addColorStop(1, "transparent");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, horizonY - 80, width, 200);

      // Interactive cursor spotlight along perspective floor
      if (mouse.active && mouse.px > -400) {
        const spot = ctx.createRadialGradient(mouse.px, mouse.py, 0, mouse.px, mouse.py, 260);
        spot.addColorStop(0, "rgba(255, 107, 43, 0.11)");
        spot.addColorStop(0.5, "rgba(245, 158, 11, 0.04)");
        spot.addColorStop(1, "transparent");
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // ─── 1. Perspective 3D Perspective Floor Grid Lanes ───
      ctx.save();
      const laneCount = 16;
      for (let i = -laneCount; i <= laneCount; i++) {
        const spreadBottom = i * (width * 0.095);
        const startX = vanishX + spreadBottom * 0.08;
        const endX = vanishX + spreadBottom;

        const distWeight = 1 - Math.min(1, Math.abs(i) / laneCount);
        ctx.strokeStyle = `rgba(255, 107, 43, ${0.035 + distWeight * 0.075})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(startX, horizonY);
        ctx.lineTo(endX, height + 20);
        ctx.stroke();
      }

      // Scrolling horizontal depth cross-lines (non-linear perspective spacing)
      const rows = 12;
      for (let r = 0; r < rows; r++) {
        const tRaw = (r / rows + scrollOffset / rows) % 1;
        const p = Math.pow(tRaw, 2.35);
        const y = horizonY + p * (height - horizonY + 20);
        const alpha = 0.02 + p * 0.11;

        ctx.strokeStyle = `rgba(255, 138, 76, ${alpha})`;
        ctx.lineWidth = 0.8 + p * 0.7;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // ─── 2. Rising Vertical Telemetry Light Pillars Across Horizon ───
      beams.forEach((b) => {
        b.depth += b.speed;
        if (b.depth > 1) {
          b.depth = 0.04;
          b.lane = Math.random() * 2 - 1;
        }

        const p = Math.pow(b.depth, 2.1);
        const baseY = horizonY + p * (height - horizonY);
        const baseX = vanishX + b.lane * width * (0.08 + p * 0.65);
        const beamH = height * b.heightFactor * (0.35 + p * 0.85);
        const alpha = Math.sin(b.depth * Math.PI) * 0.42;

        if (alpha <= 0.01) return;

        const beamGrad = ctx.createLinearGradient(baseX, baseY, baseX, baseY - beamH);
        beamGrad.addColorStop(0, `rgba(${b.color}, ${alpha})`);
        beamGrad.addColorStop(0.55, `rgba(${b.color}, ${alpha * 0.45})`);
        beamGrad.addColorStop(1, "transparent");

        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 1.4 + p * 1.4;
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.lineTo(baseX, baseY - beamH);
        ctx.stroke();

        // Crisp Glowing Data Cap Node
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(baseX, baseY - beamH * 0.25, 1.5 + p * 1.3, 0, Math.PI * 2);
        ctx.fill();
      });

      if (isRunning) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const stopObserving = observeElementVisibility(canvas, (visible) => {
      if (visible && !isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      } else if (!visible && isRunning) {
        isRunning = false;
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      }
    });

    return () => {
      stopObserving();
      isRunning = false;
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.95 }}
    />
  );
}
