import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, Mail, Monitor } from "lucide-react";
import AnimatedHeading from "./AnimatedHeading";
import Laptop3D from "./Laptop3D";
import HeroOrb from "./HeroOrb";
import SidOSWorkstation from "./SidOSWorkstation";

export default function Hero() {
  const containerRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [laptopUnlocked, setLaptopUnlocked] = useState(false);
  const [isLaptopHovered, setIsLaptopHovered] = useState(false);
  const [isLaptopFocused, setIsLaptopFocused] = useState(false);
  const [isWorkstationOpen, setIsWorkstationOpen] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.cursor = isLaptopHovered && !isWorkstationOpen ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [isLaptopHovered, isWorkstationOpen]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const unlocked = latest >= 0.28;
    if (unlocked !== laptopUnlocked) {
      setLaptopUnlocked(unlocked);
    }
  });

  const handleOpenWorkstation = useCallback(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.bottom < window.innerHeight * 0.45) return;
    }
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsLaptopHovered(false);
    setIsLaptopFocused(true);
    openTimerRef.current = setTimeout(() => {
      setIsWorkstationOpen(true);
    }, 220);
  }, []);

  const handleCloseWorkstation = useCallback(() => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setIsWorkstationOpen(false);
    closeTimerRef.current = setTimeout(() => {
      setIsLaptopFocused(false);
    }, 120);
  }, []);

  useEffect(() => {
    const onExternalOpen = () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      setIsLaptopHovered(false);
      setIsLaptopFocused(true);
      setIsWorkstationOpen(true);
    };
    window.addEventListener("sid:open-workstation", onExternalOpen);
    return () => window.removeEventListener("sid:open-workstation", onExternalOpen);
  }, []);

  // Synchronized cleanly with 300vh Hero pace for fast, uniform scroll speed app-wide
  const textX = useTransform(
    scrollYProgress,
    [0, 0.36],
    isMobile ? ["0vw", "0vw"] : ["0vw", "-25vw"]
  );
  const textY = useTransform(
    scrollYProgress,
    [0, 0.36],
    isMobile ? ["0vh", "-23vh"] : ["0vh", "0vh"]
  );
  const textScale = useTransform(
    scrollYProgress,
    [0, 0.36],
    isMobile ? [1, 0.65] : [1, 0.68]
  );

  const orbScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.45]);
  const orbX = useTransform(
    scrollYProgress,
    [0, 0.38],
    isMobile ? ["0vw", "0vw"] : ["0vw", "-22vw"]
  );
  const orbY = useTransform(
    scrollYProgress,
    [0, 0.38],
    isMobile ? ["0vh", "-20vh"] : ["0vh", "0vh"]
  );
  const heroRotateX = useTransform(scrollYProgress, [0, 0.32], [0, 8]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, {
        offset: -85,
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        ref={containerRef}
        id="hero"
        className="relative h-[300vh] w-full z-10 bg-[#060404]"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center">
          {/* Warm Editorial Ember-Obsidian Radial Atmosphere */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_75%_60%_at_50%_45%,rgba(234,88,12,0.14)_0%,rgba(124,45,18,0.06)_42%,rgba(6,4,4,0)_78%)]"
          />

          {/* Animated Orb Content */}
          <motion.div
            style={{ scale: orbScale, x: orbX, y: orbY, willChange: "transform" }}
            animate={{ opacity: isLaptopFocused ? 0.25 : 1 }}
            transition={{ duration: 0.28 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <HeroOrb />
          </motion.div>

          {/* Animated Text Content */}
          <motion.div
            style={{
              x: textX,
              y: textY,
              scale: textScale,
              rotateX: heroRotateX,
              transformPerspective: 1200,
              willChange: "transform",
            }}
            animate={{ opacity: isLaptopFocused ? 0.14 : 1 }}
            transition={{ duration: 0.28 }}
            className="absolute flex flex-col items-center justify-center text-center origin-center z-10 w-full max-w-5xl px-5 sm:px-6"
          >
            <p className="text-[0.72rem] sm:text-[0.85rem] md:text-[0.95rem] font-bold tracking-[0.26em] sm:tracking-[0.32em] uppercase text-[#c7bbb3] mb-4 sm:mb-6 drop-shadow-md">
              Software Development Engineer
            </p>

            <AnimatedHeading
              text="Siddharth."
              scrollYProgress={scrollYProgress}
              className="font-display text-[3.35rem] sm:text-[6rem] md:text-[8rem] lg:text-[9.5rem] font-black tracking-tighter leading-[0.85] mb-6 sm:mb-8 drop-shadow-2xl"
            />

            <p className="font-display text-base sm:text-3xl md:text-[2.1rem] font-medium text-[#e7e0db] leading-snug max-w-4xl mx-auto mb-10 sm:mb-14 tracking-tight drop-shadow-md">
              Architecting scalable backend systems.
              <br />
              Building premium frontend experiences.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 w-full max-w-[280px] sm:max-w-none sm:w-auto">
              <motion.a
                href="#projects"
                onClick={(e) => handleScroll(e, "#projects")}
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 sm:px-10 md:px-11 py-3.5 sm:py-4 md:py-4.5 rounded-full bg-white text-[#0b0706] font-bold text-[0.95rem] sm:text-[1.02rem] hover:bg-[#ffedd5] transition-all duration-300 shadow-[0_0_40px_rgba(255,122,69,0.22)] pointer-events-auto"
              >
                <span>View Work</span>
                <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>

              <motion.a
                href="#contact"
                onClick={(e) => handleScroll(e, "#contact")}
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 sm:px-10 md:px-11 py-3.5 sm:py-4 md:py-4.5 rounded-full bg-white/[0.05] text-white font-bold text-[0.95rem] sm:text-[1.02rem] hover:bg-white/[0.1] transition-all duration-300 backdrop-blur-md border border-white/15 hover:border-accent-warm/50 pointer-events-auto"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-accent-warm" />
                <span>Contact</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Real 3D WebGL Lenovo Yoga Laptop Stage */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <Laptop3D
              scrollYProgress={scrollYProgress}
              isFocused={isLaptopFocused}
              isHovered={isLaptopHovered}
              onOpenWorkstation={handleOpenWorkstation}
              onHoverChange={setIsLaptopHovered}
            />
          </div>

          {/* Sleek Interactive Trigger Pill (appears once laptop opens cleanly on screen) */}
          <AnimatePresence>
            {laptopUnlocked && !isWorkstationOpen && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[18%] lg:right-[21%] z-30 pointer-events-auto"
              >
                <button
                  type="button"
                  onClick={handleOpenWorkstation}
                  className={`inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border text-xs font-semibold backdrop-blur-md transition-all cursor-pointer ${
                    isLaptopHovered
                      ? "bg-white/[0.14] border-accent-warm text-white shadow-[0_0_28px_rgba(255,107,43,0.35)] scale-105"
                      : "bg-[#0c0806]/85 border-white/15 hover:border-accent-warm/60 text-gray-200 hover:text-white shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5 text-accent-warm" />
                  <span>Open Laptop</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Scroll to reveal 3D showcase indicator (fades smoothly once scrolling starts) */}
          <motion.div
            style={{ opacity: scrollHintOpacity }}
            className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none"
          >
            <span className="text-[0.62rem] font-mono uppercase tracking-[0.24em] text-gray-400">
              Scroll to explore
            </span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
              <motion.span
                animate={{ y: [0, 9, 0], opacity: [0.9, 0.2, 0.9] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-2 rounded-full bg-accent-warm shadow-[0_0_8px_#ff6b2b]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <SidOSWorkstation isOpen={isWorkstationOpen} onClose={handleCloseWorkstation} />
    </>
  );
}
