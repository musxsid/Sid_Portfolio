import { useEffect, useRef } from "react";
import { observeElementVisibility } from "../hooks/useInViewport";

/**
 * Refined ambient obsidian + warm ember depth background for Selected Work
 * and More Systems & Repositories: subtle dot matrix, drifting soft aurora
 * ribbons, and a gentle mouse-following radial spotlight.
 */
export default function ProjectBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    let rafId = 0;
    let isVisible = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let time = 0;

    const pointer = {
      x: width * 0.5,
      y: height * 0.45,
      tx: width * 0.5,
      ty: height * 0.45,
      active: 0,
      inside: false,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width || window.innerWidth));
      height = Math.max(320, Math.round(rect.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const inside = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;
      pointer.inside = inside;
      if (inside) {
        pointer.tx = lx;
        pointer.ty = ly;
      }
    };

    const onMouseLeave = () => {
      pointer.inside = false;
    };

    const draw = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      time += 0.008;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.active += ((pointer.inside ? 1 : 0) - pointer.active) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Slow drifting warm ember aurora glows
      const g1x = width * (0.28 + Math.sin(time * 0.7) * 0.09);
      const g1y = height * (0.3 + Math.cos(time * 0.55) * 0.08);
      const g1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, Math.max(width, height) * 0.48);
      g1.addColorStop(0, "rgba(255, 107, 43, 0.08)");
      g1.addColorStop(0.5, "rgba(234, 88, 12, 0.025)");
      g1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2x = width * (0.76 + Math.cos(time * 0.5) * 0.08);
      const g2y = height * (0.68 + Math.sin(time * 0.65) * 0.09);
      const g2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, Math.max(width, height) * 0.44);
      g2.addColorStop(0, "rgba(245, 158, 11, 0.055)");
      g2.addColorStop(0.55, "rgba(180, 83, 9, 0.018)");
      g2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2. Subtle architectural dot grid illuminated softly near cursor
      const step = width < 640 ? 44 : 52;
      const haloR = 240;
      const haloR2 = haloR * haloR;

      for (let y = step * 0.5; y < height; y += step) {
        for (let x = step * 0.5; x < width; x += step) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;

          if (pointer.active > 0.02 && d2 < haloR2) {
            const p = (1 - d2 / haloR2) * pointer.active;
            ctx.fillStyle = `rgba(255, 130, 70, ${0.07 + p * 0.34})`;
            ctx.fillRect(x - (0.9 + p * 0.8), y - (0.9 + p * 0.8), 1.8 + p * 1.6, 1.8 + p * 1.6);
          } else {
            ctx.fillStyle = "rgba(255, 255, 255, 0.055)";
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }

      // 3. Soft cursor spotlight halo (subtle, zero hard ring)
      if (pointer.active > 0.02) {
        const sg = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        sg.addColorStop(0, `rgba(255, 107, 43, ${0.09 * pointer.active})`);
        sg.addColorStop(0.55, `rgba(255, 107, 43, ${0.025 * pointer.active})`);
        sg.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, width, height);
      }

      rafId = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!rafId && isVisible) rafId = requestAnimationFrame(draw);
    };

    resize();
    start();

    const stopObs = observeElementVisibility(canvas, (visible) => {
      isVisible = visible;
      if (visible) start();
    });

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      stopObs();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block pointer-events-none"
    />
  );
}
