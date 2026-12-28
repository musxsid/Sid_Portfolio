import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const MIN_SIZE = 16;
const MAX_SIZE = 96;
const MAX_DYNAMIC_SIZE = MAX_SIZE - MIN_SIZE;
const HOVER_SIZE = 48;
const IDLE_DELAY_MS = 2000;

const SOLID_BG = "rgba(229, 90, 40, 1)";
const SOLID_BORDER = "0px solid rgba(229, 90, 40, 0)";
const HOVER_BG = "rgba(229, 90, 40, 0.2)";
const HOVER_BORDER = "2px solid rgba(229, 90, 40, 0.8)";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const isVisibleRef = useRef(false);
  const isHoveringRef = useRef(false);
  const isSuppressedRef = useRef(false);
  const idleTimeoutRef = useRef(null);

  // Motion values for smooth physics
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const size = useMotionValue(MIN_SIZE);
  const backgroundColor = useMotionValue(SOLID_BG);
  const border = useMotionValue(SOLID_BORDER);

  // Springs for buttery smooth movement and scaling
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);
  const smoothSize = useSpring(size, { damping: 30, stiffness: 300 });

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

    let centerX = window.innerWidth / 2;
    let centerY = window.innerHeight / 2;
    let maxDist = Math.sqrt(centerX * centerX + centerY * centerY);

    const handleResize = () => {
      centerX = window.innerWidth / 2;
      centerY = window.innerHeight / 2;
      maxDist = Math.sqrt(centerX * centerX + centerY * centerY);
    };

    const setVisibleState = (next) => {
      if (isVisibleRef.current !== next) {
        isVisibleRef.current = next;
        setIsVisible(next);
      }
    };

    const isInteractiveElement = (target) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest("a, button, [role='button'], summary, [data-cursor='interactive']")
      );
    };

    const shouldSuppress = (target) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          ".chatbot-container, .sidos-workstation, .sids-world-overlay, input, textarea, select"
        )
      );
    };

    const updateCursorStyle = (clientX, clientY, target) => {
      const suppressed = shouldSuppress(target);
      isSuppressedRef.current = suppressed;

      if (suppressed) {
        setVisibleState(false);
        return;
      }

      setVisibleState(true);

      const hovering = isInteractiveElement(target);
      isHoveringRef.current = hovering;

      if (hovering) {
        size.set(HOVER_SIZE);
        backgroundColor.set(HOVER_BG);
        border.set(HOVER_BORDER);
        return;
      }

      // Distance from viewport center: grows toward center, shrinks toward edges (all sections)
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const normalizedDist = maxDist > 0 ? Math.min(dist / maxDist, 1) : 1;
      const proximity = 1 - normalizedDist;

      const dynamicSize = Math.min(
        MAX_SIZE,
        MIN_SIZE + MAX_DYNAMIC_SIZE * Math.pow(proximity, 2)
      );

      size.set(dynamicSize);
      backgroundColor.set(SOLID_BG);
      border.set(SOLID_BORDER);
    };

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      idleTimeoutRef.current = setTimeout(() => {
        if (!isHoveringRef.current && !isSuppressedRef.current) {
          size.set(MIN_SIZE);
        }
      }, IDLE_DELAY_MS);

      updateCursorStyle(e.clientX, e.clientY, e.target);
    };

    const handleMouseOver = (e) => {
      updateCursorStyle(e.clientX, e.clientY, e.target);
    };

    const handleMouseLeave = () => {
      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      isHoveringRef.current = false;
      setVisibleState(false);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, cursorX, cursorY, size, backgroundColor, border]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        width: smoothSize,
        height: smoothSize,
        backgroundColor,
        border,
        translateX: "-50%",
        translateY: "-50%",
        opacity: isVisible ? 1 : 0,
        transition: "opacity 150ms ease, background-color 180ms ease, border-color 180ms ease",
      }}
    />
  );
}
