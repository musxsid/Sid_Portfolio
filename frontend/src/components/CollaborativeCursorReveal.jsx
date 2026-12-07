import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const DIRECTION_OFFSETS = {
  left: {
    x: -38,
    y: 0,
    cursorPathX: [-88, 12, 34, 18, -42],
    cursorPathY: [-28, 14, 4, 24, -18],
    anchor: "left-2 top-1",
  },
  right: {
    x: 38,
    y: 0,
    cursorPathX: [88, -14, -36, -12, 46],
    cursorPathY: [-24, 16, 6, 22, -16],
    anchor: "right-2 top-1",
  },
  top: {
    x: 0,
    y: -30,
    cursorPathX: [-30, 14, -8, 22, -24],
    cursorPathY: [-76, 12, 4, 16, -42],
    anchor: "left-1/3 top-1",
  },
  bottom: {
    x: 0,
    y: 30,
    cursorPathX: [36, -16, 10, -24, 40],
    cursorPathY: [74, -10, -4, -18, 42],
    anchor: "right-6 bottom-2",
  },
};

const PALETTE_THEMES = {
  ember: {
    hex: "#ff6b2b",
    border: "rgba(255, 107, 43, 0.58)",
    bg: "rgba(255, 107, 43, 0.95)",
    text: "#0a0504",
    glow: "0 0 20px rgba(255, 107, 43, 0.48)",
  },
  crimson: {
    hex: "#ff3b30",
    border: "rgba(255, 59, 48, 0.58)",
    bg: "rgba(255, 59, 48, 0.95)",
    text: "#ffffff",
    glow: "0 0 20px rgba(255, 59, 48, 0.44)",
  },
  amber: {
    hex: "#f59e0b",
    border: "rgba(245, 158, 11, 0.58)",
    bg: "rgba(245, 158, 11, 0.96)",
    text: "#0a0504",
    glow: "0 0 20px rgba(245, 158, 11, 0.44)",
  },
  cream: {
    hex: "#fed7aa",
    border: "rgba(254, 215, 170, 0.55)",
    bg: "rgba(255, 237, 213, 0.96)",
    text: "#0a0504",
    glow: "0 0 20px rgba(254, 215, 170, 0.36)",
  },
};

function BuilderCursorBadge({ label, theme, direction, active, delay, duration = 3.2 }) {
  const cfg = DIRECTION_OFFSETS[direction] || DIRECTION_OFFSETS.left;
  const palette = PALETTE_THEMES[theme] || PALETTE_THEMES.ember;

  return (
    <motion.div
      aria-hidden="true"
      initial={{
        opacity: 0,
        x: cfg.cursorPathX[0],
        y: cfg.cursorPathY[0],
        scale: 0.82,
      }}
      animate={
        active
          ? {
              opacity: [0, 1, 1, 1, 0],
              x: cfg.cursorPathX,
              y: cfg.cursorPathY,
              scale: [0.84, 1, 0.96, 1, 0.88],
            }
          : { opacity: 0 }
      }
      transition={{
        duration,
        delay,
        times: [0, 0.16, 0.52, 0.82, 1],
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`pointer-events-none absolute z-40 ${cfg.anchor}`}
    >
      <div className="relative flex items-start">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
        >
          <path
            d="M4 3L20 11L12.5 13.5L9.5 21L4 3Z"
            fill={palette.hex}
            stroke="#080504"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className="ml-1 mt-3 px-2 py-0.5 rounded-md font-mono text-[0.62rem] font-bold tracking-wide whitespace-nowrap shadow-lg"
          style={{
            backgroundColor: palette.bg,
            color: palette.text,
            boxShadow: palette.glow,
          }}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}

/**
 * Collaborative multi-cursor assembly animation inspired by Figma/live-builder UIs.
 * Two builder cursors swoop in from opposite directions, hold a crisp dashed
 * Obsidian/Ember selection frame with corner handles while assembling content (~3.3s),
 * then glide away cleanly so the settled UI stays sharp and uncluttered.
 */
export default function CollaborativeCursorReveal({
  children,
  direction = "left",
  secondaryDirection,
  label = "UI // Build",
  secondaryLabel,
  theme = "ember",
  secondaryTheme = "amber",
  delay = 0,
  duration = 3.25,
  trigger,
  className = "",
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: false, amount: 0.25 });
  const active = trigger !== undefined ? trigger : inView;

  const cfg = DIRECTION_OFFSETS[direction] || DIRECTION_OFFSETS.left;
  const palette = PALETTE_THEMES[theme] || PALETTE_THEMES.ember;
  const resolvedSecondaryDir =
    secondaryDirection || (direction === "left" ? "bottom" : direction === "right" ? "top" : "right");

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Figma-Style Dashed Selection Frame + Corner Resize Handles */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.985 }}
        animate={
          active
            ? { opacity: [0, 0.92, 0.85, 0.72, 0], scale: [0.985, 1, 1, 1, 1.005] }
            : { opacity: 0 }
        }
        transition={{
          duration: duration * 0.96,
          delay,
          times: [0, 0.16, 0.52, 0.82, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none absolute -inset-1.5 rounded-xl z-30"
        style={{
          border: `1px dashed ${palette.border}`,
        }}
      >
        <span
          className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 rounded-[1px]"
          style={{ backgroundColor: palette.hex }}
        />
        <span
          className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 rounded-[1px]"
          style={{ backgroundColor: palette.hex }}
        />
        <span
          className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 rounded-[1px]"
          style={{ backgroundColor: palette.hex }}
        />
        <span
          className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 rounded-[1px]"
          style={{ backgroundColor: palette.hex }}
        />
      </motion.div>

      {/* Primary Builder Cursor */}
      <BuilderCursorBadge
        label={label}
        theme={theme}
        direction={direction}
        active={active}
        delay={delay}
        duration={duration}
      />

      {/* Secondary Companion Cursor Collaborating Simultaneously */}
      {secondaryLabel && (
        <BuilderCursorBadge
          label={secondaryLabel}
          theme={secondaryTheme}
          direction={resolvedSecondaryDir}
          active={active}
          delay={delay + 0.18}
          duration={duration * 0.94}
        />
      )}

      {/* Directional Content Reveal */}
      <motion.div
        initial={{ opacity: 0, x: cfg.x, y: cfg.y }}
        animate={
          active
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: cfg.x, y: cfg.y }
        }
        transition={{
          duration: 0.95,
          delay: delay + 0.08,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
