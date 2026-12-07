import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isSuppressed, setIsSuppressed] = useState(false);

  const stateRef = useRef({
    visible: false,
    hovering: false,
    suppressed: false,
    pressed: false,
    lastX: -100,
    lastY: -100,
    lastTime: 0,
  });
  const idleTimerRef = useRef(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const targetSize = useMotionValue(22);
  const targetScaleX = useMotionValue(1);
  const targetScaleY = useMotionValue(1);
  const targetRotate = useMotionValue(0);

  // Silky droplet physics + snappy water surface tension wobble
  const dotX = useSpring(rawX, { damping: 44, stiffness: 900, mass: 0.16 });
  const dotY = useSpring(rawY, { damping: 44, stiffness: 900, mass: 0.16 });
  const bubbleX = useSpring(rawX, { damping: 24, stiffness: 280, mass: 0.45 });
  const bubbleY = useSpring(rawY, { damping: 24, stiffness: 280, mass: 0.45 });
  const smoothSize = useSpring(targetSize, { damping: 26, stiffness: 240, mass: 0.5 });
  const smoothScaleX = useSpring(targetScaleX, { damping: 16, stiffness: 260, mass: 0.35 });
  const smoothScaleY = useSpring(targetScaleY, { damping: 16, stiffness: 260, mass: 0.35 });
  const smoothRotate = useSpring(targetRotate, { damping: 22, stiffness: 220, mass: 0.35 });

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(finePointerQuery.matches && !reducedMotionQuery.matches);
    };

    updateEnabled();
    finePointerQuery.addEventListener("change", updateEnabled);
    reducedMotionQuery.addEventListener("change", updateEnabled);

    return () => {
      finePointerQuery.removeEventListener("change", updateEnabled);
      reducedMotionQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const isInteractiveElement = (target) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest("a, button, [role='button'], summary, [data-cursor='interactive']")
      );
    };

    const shouldSuppress = (target) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest(".chatbot-container, .sidos-workstation, input, textarea, select"));
    };

    const resetSquish = () => {
      targetScaleX.set(1);
      targetScaleY.set(1);
      targetRotate.set(0);
    };

    const handleMouseMove = (e) => {
      const now = performance.now();
      const prev = stateRef.current;

      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const suppressed = shouldSuppress(e.target);
      const hovering = isInteractiveElement(e.target);

      if (!prev.visible) {
        prev.visible = true;
        setIsVisible(true);
      }
      if (prev.suppressed !== suppressed) {
        prev.suppressed = suppressed;
        setIsSuppressed(suppressed);
      }
      if (prev.hovering !== hovering) {
        prev.hovering = hovering;
        setIsHovering(hovering);
      }

      // Organic velocity droplet squish along pointer trajectory
      const dt = Math.max(8, now - (prev.lastTime || now));
      const dx = prev.lastTime ? e.clientX - prev.lastX : 0;
      const dy = prev.lastTime ? e.clientY - prev.lastY : 0;
      const speed = Math.min(Math.hypot(dx, dy) / dt, 2.2);
      if (speed > 0.14) {
        const stretch = Math.min(speed * 0.08, 0.14);
        targetScaleX.set(1 + stretch);
        targetScaleY.set(1 - stretch * 0.65);
        targetRotate.set((Math.atan2(dy, dx) * 180) / Math.PI);
      } else {
        resetSquish();
      }
      prev.lastX = e.clientX;
      prev.lastY = e.clientY;
      prev.lastTime = now;

      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        resetSquish();
        if (!stateRef.current.hovering && !stateRef.current.pressed) {
          targetSize.set(22);
        }
      }, 1800);

      if (suppressed) return;

      if (prev.pressed) {
        targetSize.set(hovering ? 46 : 36);
        return;
      }

      if (hovering) {
        targetSize.set(58);
        return;
      }

      // Bigger exponential center swell (Hero up to ~360px, inner sections up to ~160px)
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const maxDist = Math.hypot(cx, cy) || 1;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const proximity = Math.max(0, 1 - Math.min(dist / maxDist, 1));
      const isHero = window.scrollY < window.innerHeight * 0.9;
      const maxDynamic = isHero ? 360 : 160;
      targetSize.set(20 + maxDynamic * Math.pow(proximity, 2));
    };

    const handleMouseDown = (e) => {
      const suppressed = shouldSuppress(e.target) || Boolean(document.querySelector(".sidos-workstation"));
      if (stateRef.current.suppressed !== suppressed) {
        stateRef.current.suppressed = suppressed;
        setIsSuppressed(suppressed);
      }
      stateRef.current.pressed = true;
      setIsPressed(true);
      targetScaleX.set(0.9);
      targetScaleY.set(0.9);
    };

    const handleMouseUp = () => {
      stateRef.current.pressed = false;
      setIsPressed(false);
      targetScaleX.set(1.06);
      targetScaleY.set(1.06);
      setTimeout(resetSquish, 120);
    };

    const handleMouseLeave = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      stateRef.current.visible = false;
      stateRef.current.hovering = false;
      stateRef.current.pressed = false;
      setIsVisible(false);
      setIsHovering(false);
      setIsPressed(false);
      resetSquish();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, rawX, rawY, targetSize, targetScaleX, targetScaleY, targetRotate]);

  if (!enabled) return null;

  const showCursor = isVisible && !isSuppressed;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Warm Ember iOS Liquid Glass Water Droplet (pure optical GPU shader gradients — zero backdrop readback stall over WebGL) */}
      <motion.div
        style={{
          x: bubbleX,
          y: bubbleY,
          width: smoothSize,
          height: smoothSize,
          scaleX: smoothScaleX,
          scaleY: smoothScaleY,
          rotate: smoothRotate,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle at 50% 50%, rgba(255, 107, 43, 0.015) 0%, rgba(255, 107, 43, 0.03) 56%, rgba(255, 118, 56, 0.17) 84%, rgba(255, 152, 92, 0.36) 97%, rgba(255, 224, 196, 0.14) 100%)",
          boxShadow: isHovering
            ? "inset 0 2px 8px rgba(255, 232, 210, 0.64), inset 0 -4px 12px rgba(234, 88, 12, 0.56), 0 0 26px rgba(255, 107, 43, 0.36)"
            : "inset 0 2px 9px rgba(255, 224, 196, 0.48), inset 0 -4px 14px rgba(234, 88, 12, 0.44), 0 0 32px rgba(255, 107, 43, 0.2)",
          borderColor: isHovering
            ? "rgba(255, 134, 75, 0.85)"
            : "rgba(255, 148, 92, 0.5)",
        }}
        animate={{
          opacity: showCursor ? (isHovering ? 0.98 : 0.88) : 0,
        }}
        transition={{ opacity: { duration: 0.18 } }}
        className="fixed top-0 left-0 rounded-full border will-change-transform overflow-hidden"
      >
        {/* Top-Left Wet Specular Meniscus Arc */}
        <div
          className="absolute inset-[2%] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 52% 24% at 32% 14%, rgba(255, 245, 235, 0.52) 0%, rgba(255, 200, 165, 0.14) 55%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Precision Warm Ember Core Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 6 : 7,
          height: isHovering ? 6 : 7,
          opacity: showCursor ? 0.95 : 0,
          scale: isPressed ? 1.35 : 1,
          backgroundColor: isHovering ? "#ffffff" : "#ff6b2b",
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 rounded-full shadow-[0_0_12px_rgba(255,107,43,0.85)]"
      />
    </div>
  );
}
