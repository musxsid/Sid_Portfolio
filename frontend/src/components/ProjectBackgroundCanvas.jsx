import { useEffect, useRef } from "react";
import { observeElementVisibility } from "../hooks/useInViewport";

/**
 * Viewport-locked 1:1 Interactive Ember Force-Field & Constellation Lattice.
 * Mounted inside a sticky h-screen container so canvas coordinates always match
 * mouse coordinates 1:1 with zero vertical stretching regardless of section height.
 */
export default function ProjectBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    let animationFrameId = 0;
    let isVisible = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;

    let nodes = [];
    let embers = [];
    let ripples = [];

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      vx: 0,
      vy: 0,
      active: 0,
      inside: false,
      lastDistRipple: 0,
    };

    const buildScene = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width || window.innerWidth));
      height = Math.max(320, Math.round(rect.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Clean hex-staggered architectural constellation nodes
      const spacing = width < 640 ? 78 : 96;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;
      nodes = [];

      for (let r = 0; r < rows; r += 1) {
        const xShift = r % 2 === 1 ? spacing * 0.5 : 0;
        for (let c = 0; c < cols; c += 1) {
          const seed = Math.sin(r * 29.1 + c * 53.7) * 43758.5453;
          const rnd = seed - Math.floor(seed);
          const rnd2 = Math.sin(r * 13.7 + c * 89.3) * 0.5 + 0.5;
          const bx = -spacing * 0.5 + c * spacing + xShift + (rnd - 0.5) * spacing * 0.34;
          const by = -spacing * 0.5 + r * spacing + (rnd2 - 0.5) * spacing * 0.34;
          nodes.push({
            bx,
            by,
            x: bx,
            y: by,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            phase: rnd * Math.PI * 2,
            speed: 0.7 + rnd2 * 0.7,
            heat: 0,
            tone: rnd2,
          });
        }
      }

      const emberCount = width < 640 ? 26 : 52;
      embers = Array.from({ length: emberCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.35 - Math.random() * 0.45,
        r: 1.3 + (i % 3) * 0.7,
        alpha: 0.3 + (i % 5) * 0.12,
        tone: i % 3,
      }));
    };

    const spawnRipple = (x, y, maxR = 260, alpha = 0.55) => {
      if (ripples.length > 6) ripples.shift();
      ripples.push({ x, y, r: 8, maxR, alpha });
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const inBounds = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;

      pointer.inside = inBounds;
      if (inBounds) {
        if (pointer.x < -1000) {
          pointer.smoothX = lx;
          pointer.smoothY = ly;
        } else {
          pointer.vx = Math.max(-45, Math.min(45, lx - pointer.x));
          pointer.vy = Math.max(-45, Math.min(45, ly - pointer.y));
        }
        pointer.x = lx;
        pointer.y = ly;
        pointer.active = 1;

        const stepDist = Math.hypot(pointer.vx, pointer.vy);
        pointer.lastDistRipple += stepDist;
        if (pointer.lastDistRipple > 110) {
          pointer.lastDistRipple = 0;
          spawnRipple(lx, ly, 190, 0.35);
        }
      }
    };

    const onMouseDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height) {
        spawnRipple(lx, ly, 340, 0.75);
      }
    };

    const onMouseLeave = () => {
      pointer.inside = false;
    };

    buildScene();

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      resizeObserver = new ResizeObserver(() => buildScene());
      resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener("resize", buildScene, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now) => {
      animationFrameId = 0;
      if (!isVisible) return;

      const dt = Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      if (pointer.inside) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.28;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.28;
        pointer.active = Math.min(1, pointer.active + dt * 4);
      } else {
        pointer.active *= Math.pow(0.08, dt);
      }
      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      const mx = pointer.smoothX;
      const my = pointer.smoothY;
      const hasCursor = pointer.active > 0.02 && mx > -500 && Number.isFinite(mx) && Number.isFinite(my);
      const radius = width < 640 ? 190 : 280;
      const maxConnectDist = width < 640 ? 105 : 130;

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += 260 * dt;
        rp.alpha *= Math.pow(0.18, dt);
        if (rp.r >= rp.maxR || rp.alpha <= 0.02) ripples.splice(i, 1);
      }

      // 1. Physics update for constellation nodes (crisp spring + magnetic cursor repulsion/swirl)
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const idleX = Math.cos(elapsed * n.speed + n.phase) * 5;
        const idleY = Math.sin(elapsed * n.speed * 0.9 + n.phase * 1.3) * 5;

        let targetX = idleX;
        let targetY = idleY;
        let targetHeat = 0;

        if (hasCursor) {
          const dx = n.bx - mx;
          const dy = n.by - my;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.5) {
            const falloff = 1 - dist / radius;
            const eased = falloff * falloff;
            const nx = dx / dist;
            const ny = dy / dist;
            // Repel radially + slight orbital swirl so it visibly parts around the mouse!
            const push = eased * 42 * pointer.active;
            const swirl = eased * 18 * pointer.active;
            targetX += nx * push - ny * swirl;
            targetY += ny * push + nx * swirl;
            targetHeat = Math.min(1, eased * 1.35 * pointer.active);
          }
        }

        for (let r = 0; r < ripples.length; r += 1) {
          const rp = ripples[r];
          const rdx = n.bx - rp.x;
          const rdy = n.by - rp.y;
          const rDist = Math.hypot(rdx, rdy);
          const delta = Math.abs(rDist - rp.r);
          if (delta < 55 && rDist > 0.5) {
            const rf = (1 - delta / 55) * rp.alpha;
            targetX += (rdx / rDist) * rf * 18;
            targetY += (rdy / rDist) * rf * 18;
            targetHeat = Math.max(targetHeat, rf * 0.95);
          }
        }

        // Spring return
        n.vx += (targetX - n.ox) * 0.16;
        n.vy += (targetY - n.oy) * 0.16;
        n.vx *= 0.74;
        n.vy *= 0.74;
        n.ox += n.vx;
        n.oy += n.vy;
        n.heat += (targetHeat - n.heat) * 0.22;
        n.x = n.bx + n.ox;
        n.y = n.by + n.oy;
      }

      // 2. Crisp magnetic cursor thermal halo
      if (hasCursor) {
        const halo = ctx.createRadialGradient(mx, my, 4, mx, my, radius);
        halo.addColorStop(0, `rgba(255, 107, 43, ${(0.22 * pointer.active).toFixed(3)})`);
        halo.addColorStop(0.4, `rgba(255, 59, 48, ${(0.09 * pointer.active).toFixed(3)})`);
        halo.addColorStop(1, "rgba(255, 107, 43, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(mx, my, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Draw spatial constellation edges (clean 1:1 wireframe, energized near mouse)
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (a.x < -80 || a.x > width + 80 || a.y < -80 || a.y > height + 80) continue;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          if (dx > maxConnectDist || dx < -maxConnectDist) continue;
          const dy = a.y - b.y;
          if (dy > maxConnectDist || dy < -maxConnectDist) continue;

          const d = Math.hypot(dx, dy);
          if (d > maxConnectDist) continue;

          const prox = 1 - d / maxConnectDist;
          const heat = Math.max(a.heat, b.heat);
          const alpha = prox * (0.075 + heat * 0.48);
          if (alpha < 0.025) continue;

          const green = Math.round(78 + ((a.tone + b.tone) * 0.5) * 62 + heat * 75);
          ctx.strokeStyle = `rgba(255, ${Math.min(210, green)}, 36, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // 4. Draw energized crisp circular nodes + pointer beams
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (n.x < -20 || n.x > width + 20 || n.y < -20 || n.y > height + 20) continue;

        const r = 1.3 + n.heat * 2.5;
        const alpha = 0.14 + n.heat * 0.78;
        ctx.fillStyle =
          n.heat > 0.45
            ? `rgba(255, 200, 110, ${alpha.toFixed(3)})`
            : `rgba(255, 96, 48, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();

        if (hasCursor && n.heat > 0.52) {
          ctx.strokeStyle = `rgba(255, 165, 80, ${(n.heat * 0.28).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
      }

      // 5. Expanding cursor shockwave rings
      for (let i = 0; i < ripples.length; i += 1) {
        const rp = ripples[i];
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, Math.max(1, rp.r), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 122, 56, ${(rp.alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // 6. Floating circular micro-embers (NO stretched streaks)
      for (let i = 0; i < embers.length; i += 1) {
        const e = embers[i];
        e.vx += Math.sin(elapsed * 0.7 + i) * 0.012;
        if (hasCursor) {
          const dx = mx - e.x;
          const dy = my - e.y;
          const d = Math.hypot(dx, dy);
          if (d < 220 && d > 8) {
            const f = (1 - d / 220) * 0.25 * pointer.active;
            e.vx += (dx / d) * f * 0.5 - (dy / d) * f * 0.85;
            e.vy += (dy / d) * f * 0.5 + (dx / d) * f * 0.85;
          }
        }
        e.vx *= 0.96;
        e.vy = e.vy * 0.96 - 0.014;
        e.x += e.vx * 60 * dt;
        e.y += e.vy * 60 * dt;

        if (e.y < -10) {
          e.y = height + 10;
          e.x = Math.random() * width;
          e.vy = -0.35 - Math.random() * 0.4;
        }
        if (e.x < -10) e.x = width + 10;
        if (e.x > width + 10) e.x = -10;

        ctx.fillStyle =
          e.tone === 0
            ? `rgba(255, 107, 43, ${e.alpha})`
            : e.tone === 1
              ? `rgba(255, 59, 48, ${e.alpha})`
              : `rgba(251, 191, 36, ${e.alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const scheduleFrame = () => {
      if (!animationFrameId && isVisible) {
        lastTime = performance.now();
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const unobserve = observeElementVisibility(
      canvas,
      (visible) => {
        isVisible = visible;
        if (visible) {
          scheduleFrame();
        } else if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      },
      "200px"
    );

    scheduleFrame();

    return () => {
      unobserve();
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("resize", buildScene);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block pointer-events-none"
      style={{ opacity: 0.95 }}
    />
  );
}
