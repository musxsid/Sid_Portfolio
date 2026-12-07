import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const SECTIONS = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "skills", label: "Arsenal" },
  { id: "contact", label: "Contact" },
];

export default function ScrollProgressAndRail() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    mass: 0.25,
    restDelta: 0.001,
  });
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const updateActive = () => {
      const center = window.innerHeight * 0.42;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= center) {
          setActiveId(SECTIONS[i].id);
          return;
        }
      }
      setActiveId("hero");
    };

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const isSticky = ["hero", "experience", "skills"].includes(id);
    if (window.__lenis) {
      window.__lenis.scrollTo(el, {
        offset: isSticky ? 0 : -85,
        duration: 1.2,
      });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Hairline Ember Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff5e1a] via-[#ff7a45] to-[#fbbf24] shadow-[0_0_12px_rgba(255,107,43,0.75)] z-[70] pointer-events-none"
      />

      {/* Right-Edge Telemetry Section Rail (Desktop xl+ only so smaller viewports stay clean) */}
      <nav
        aria-label="Quick section navigation"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5 pointer-events-auto"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group flex items-center gap-2.5 cursor-pointer py-0.5"
            >
              <span
                className={`text-[0.65rem] font-mono uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? "opacity-100 text-accent-warm translate-x-0"
                    : "opacity-0 group-hover:opacity-90 text-gray-300 translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2.5 h-2.5 bg-accent-warm shadow-[0_0_12px_#ff6b2b] ring-2 ring-accent-warm/30"
                    : "w-1.5 h-1.5 bg-white/25 group-hover:bg-white/70 group-hover:scale-125"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
