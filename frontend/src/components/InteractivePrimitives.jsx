import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Subtle mouse-reactive 3D perspective card with warm ember specular rim sheen.
 * Respects reduced motion & coarse touch pointers gracefully.
 */
export function TiltSpotlightCard({
  children,
  className = "",
  maxTilt = 4,
  glowRadius = 280,
  glowColor = "rgba(255, 107, 43, 0.14)",
  ...props
}) {
  const cardRef = useRef(null);
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50, active: false });
  const [canTilt, setCanTilt] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springCfg = { damping: 24, stiffness: 220, mass: 0.55 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), springCfg);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), springCfg);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanTilt(fine && !reduced);
  }, []);

  const handleMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    mouseX.set(x);
    mouseY.set(y);
    setHoverPos({ x: x * 100, y: y * 100, active: true });
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setHoverPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        canTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1100,
            }
          : undefined
      }
      className={`relative ${className}`}
      {...props}
    >
      {canTilt && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 z-0"
          style={{
            opacity: hoverPos.active ? 1 : 0,
            background: `radial-gradient(${glowRadius}px circle at ${hoverPos.x}% ${hoverPos.y}%, ${glowColor}, transparent 75%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

/**
 * Smooth animated counter when scrolled into view.
 */
export function CountUpNumber({ value, duration = 1.15, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const numeric = Number.parseInt(String(value).replace(/[^\d]/g, ""), 10) || 0;
  const [display, setDisplay] = useState(numeric);

  useEffect(() => {
    if (!isInView || numeric <= 0) return;
    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = (now - startTime) / (duration * 1000);
      const t = Math.min(1, elapsed);
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(Math.round(numeric * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, numeric, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/**
 * Scroll-scrubbed 3D depth card wrapper: gently pitches forward/back in perspective as it travels across the viewport.
 */
export function Scroll3DPerspective({
  children,
  className = "",
  tiltX = 9,
  tiltY = 0,
  perspective = 1350,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 190, damping: 28, mass: 0.34 });
  const rotateX = useTransform(smooth, [0, 0.42, 0.58, 1], [tiltX, 0, 0, -tiltX * 0.55]);
  const rotateY = useTransform(smooth, [0, 0.45, 1], [tiltY, 0, -tiltY * 0.6]);
  const scale = useTransform(smooth, [0, 0.4, 0.65, 1], [0.94, 1, 1, 0.96]);
  const opacity = useTransform(smooth, [0, 0.22, 0.84, 1], [0.5, 1, 1, 0.68]);

  return (
    <div ref={ref} style={{ perspective }} className={className}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          opacity,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
