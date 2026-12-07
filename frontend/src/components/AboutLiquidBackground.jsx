import { useEffect, useRef } from "react";
import { observeElementVisibility } from "../hooks/useInViewport";

export default function AboutLiquidBackground() {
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
    // Soft ambient radial plasma needs no Retina oversampling — 0.75x scale cuts GPU fill by ~5x
    const renderScale = 0.75;

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * renderScale));
      canvas.height = Math.max(1, Math.floor(height * renderScale));
      ctx.setTransform(renderScale, 0, 0, renderScale, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Warm Ember, Burnt Copper & Golden Amber atmospheric orbs
    const orbs = [
      {
        x: (width || 1200) * 0.25,
        y: (height || 800) * 0.28,
        radius: 380,
        color: "rgba(255, 94, 26, 0.07)",
        vx: 0.24,
        vy: 0.18,
      },
      {
        x: (width || 1200) * 0.78,
        y: (height || 800) * 0.34,
        radius: 360,
        color: "rgba(234, 88, 12, 0.055)",
        vx: -0.22,
        vy: -0.18,
      },
      {
        x: (width || 1200) * 0.56,
        y: (height || 800) * 0.85,
        radius: 300,
        color: "rgba(245, 158, 11, 0.04)",
        vx: 0.2,
        vy: -0.24,
      },
    ];

    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top - 100 && e.clientY <= rect.bottom + 100) {
        mouse.targetX = e.clientX - rect.left;
        mouse.targetY = e.clientY - rect.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let time = 0;
    let lastTick = 0;

    const render = (now = 0) => {
      if (now - lastTick < 28) {
        if (isRunning) animationFrameId = requestAnimationFrame(render);
        return;
      }
      lastTick = now;
      time += 0.022;
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.1;
        mouse.y += (mouse.targetY - mouse.y) * 0.1;
      } else {
        mouse.x += (-1000 - mouse.x) * 0.06;
        mouse.y += (-1000 - mouse.y) * 0.06;
      }

      // 1. Warm Liquid Atmospheric Orbs (tightly bounded fillRect avoids full-canvas overdraw)
      orbs.forEach((orb) => {
        orb.x += orb.vx * 1.4;
        orb.y += orb.vy * 1.4;

        if (orb.x < 40 || orb.x > width - 40) orb.vx *= -1;
        if (orb.y < 40 || orb.y > height - 40) orb.vy *= -1;

        if (mouse.active && mouse.x > -500) {
          const dx = mouse.x - orb.x;
          const dy = mouse.y - orb.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 320 && dist > 1) {
            orb.x -= (dx / dist) * 0.6;
            orb.y -= (dy / dist) * 0.6;
          }
        }

        const r = orb.radius;
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, r);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(0.55, orb.color.replace(/[\d.]+\)$/, "0.04)"));
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.fillRect(orb.x - r, orb.y - r, r * 2, r * 2);
      });

      // 2. Soft Warm Cursor Ambient Sheen
      if (mouse.active && mouse.x > -500) {
        const cr = 280;
        const cursorGlow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, cr);
        cursorGlow.addColorStop(0, "rgba(255, 107, 43, 0.11)");
        cursorGlow.addColorStop(0.5, "rgba(245, 158, 11, 0.04)");
        cursorGlow.addColorStop(1, "transparent");

        ctx.fillStyle = cursorGlow;
        ctx.fillRect(mouse.x - cr, mouse.y - cr, cr * 2, cr * 2);
      }

      // 3. Subtle Organic Ember Wave Lines
      ctx.strokeStyle = "rgba(255, 132, 75, 0.028)";
      ctx.lineWidth = 1;
      const waveSpacing = 112;
      for (let y = 40; y < height; y += waveSpacing) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 48) {
          const waveY = y + Math.sin(x * 0.0045 + time + y * 0.01) * 14;
          if (x === 0) ctx.moveTo(x, waveY);
          else ctx.lineTo(x, waveY);
        }
        ctx.stroke();
      }

      if (isRunning) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const stopObserving = observeElementVisibility(
      canvas,
      (visible) => {
        if (visible && !isRunning) {
          isRunning = true;
          animationFrameId = requestAnimationFrame(render);
        } else if (!visible && isRunning) {
          isRunning = false;
          if (animationFrameId) cancelAnimationFrame(animationFrameId);
        }
      },
      "80px"
    );

    return () => {
      stopObserving();
      isRunning = false;
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
