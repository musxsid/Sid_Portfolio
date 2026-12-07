import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X, Command } from "lucide-react";
import { portfolioApi } from "../services/api";
import CommandPalette from "./CommandPalette";

const navLinks = [
  { label: "About Me", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [resumeUrl, setResumeUrl] = useState("/resume/Siddharth_Shakyawal_Resume.pdf");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    const onOpenPalette = () => setIsPaletteOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("sid:open-palette", onOpenPalette);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("sid:open-palette", onOpenPalette);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    portfolioApi.getResume().then((url) => {
      if (isMounted && url && !url.includes("example-cloud-storage.com")) {
        setResumeUrl(url);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Auto-disappear on scroll down, reappear on scroll up or at page top
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 40);

      if (currentScrollY <= 40) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 8) {
        // Scrolling down -> hide navbar to eliminate obstruction
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current - 8) {
        // Scrolling up -> reveal navbar smoothly
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Top-edge cursor detection: hovering near the top reveals navbar even when scrolled down
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (e.clientY <= 65) {
        setIsHovered(true);
      } else if (e.clientY > 110) {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (!el) return;

    const isStickySection = ["#hero", "#experience", "#skills"].includes(href);

    if (window.__lenis) {
      window.__lenis.scrollTo(el, {
        offset: isStickySection ? 0 : -85,
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return;
    }

    // Native smooth fallback
    const rect = el.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const targetY = isStickySection ? absoluteTop : Math.max(0, absoluteTop - 85);

    window.scrollTo({
      top: targetY,
      behavior: "smooth"
    });
  };

  const showNavbar = isVisible || isHovered;

  return (
    <>
      {/* Invisible hover zone at the top edge of viewport to trigger navbar slide-in on cursor hover */}
      <div
        className="fixed top-0 left-0 right-0 h-6 z-50 pointer-events-auto"
        onMouseEnter={() => setIsHovered(true)}
      />

      <motion.nav
        initial={{ y: 0 }}
        animate={{
          y: showNavbar ? 0 : -100,
          opacity: showNavbar ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showNavbar ? "pointer-events-auto" : "pointer-events-none"
        } ${isScrolled ? "py-4" : "py-8"}`}
      >
        <div className="section-container">
          <div
            className={`mx-auto flex items-center justify-between transition-all duration-500 ${isScrolled
              ? "bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              : "bg-transparent px-2"
              }`}
          >
            {/* Logo */}
            <a href="#" className="text-2xl font-black tracking-tighter text-white">
              Sid<span className="text-accent-warm">.</span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <div className="flex items-center gap-5 lg:gap-8">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="text-[0.9rem] lg:text-[0.95rem] font-bold text-gray-300 hover:text-white transition-colors duration-300 whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIsPaletteOpen(true)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-gray-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                title="Quick Command Palette (Ctrl+K)"
                aria-label="Open command palette"
              >
                <Command className="w-3.5 h-3.5 text-accent-warm" />
                <span>K</span>
              </button>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 text-[0.95rem] font-bold rounded-full bg-white text-black hover:bg-gray-200 transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                <Download className="w-4 h-4" /> Resume
              </motion.a>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[60] bg-black/80 flex flex-col justify-center items-center"
          >
            <button
              className="absolute top-8 right-8 p-4 text-white hover:text-accent-warm transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-4xl font-black text-white hover:text-accent-warm transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center justify-center gap-3 px-10 py-5 text-xl font-bold rounded-full bg-white text-black"
              >
                <Download className="w-5 h-5" /> Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        resumeUrl={resumeUrl}
      />
    </>
  );
}

