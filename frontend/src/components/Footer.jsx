import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  ArrowUp,
  Copy,
  Check,
  MapPin,
} from "lucide-react";
import { TiltSpotlightCard } from "./InteractivePrimitives";

function GithubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const SECTION_LINKS = [
  { label: "About Me", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub Activity", href: "#github" },
  { label: "Tech Arsenal", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    const isSticky = ["#hero", "#experience", "#skills"].includes(href);
    if (window.__lenis) {
      window.__lenis.scrollTo(el, {
        offset: isSticky ? 0 : -85,
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("siddharthshakya2004@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:siddharthshakya2004@gmail.com";
    }
  };

  return (
    <footer className="relative z-20 pt-10 pb-12 bg-[#040303] border-t border-white/10 overflow-hidden">
      {/* Subtle Ambient Ember Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[75vw] h-[240px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at bottom, rgba(255,107,43,0.12) 0%, transparent 72%)" }}
      />

      <div className="section-container max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-10">
        {/* TOP 3D-TILT BRAND HEADER BAR */}
        <TiltSpotlightCard
          maxTilt={2}
          glowRadius={420}
          className="rounded-3xl bg-gradient-to-r from-white/[0.05] via-[#130b08]/80 to-white/[0.04] border border-white/12 hover:border-accent-warm/45 px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-4 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
        >
          <div className="relative z-10 flex items-center gap-3.5">
            <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
              Sid<span className="text-accent-warm">.</span>
            </span>
            <span className="hidden sm:inline-block h-5 w-px bg-white/15" />
            <span className="hidden sm:inline-block text-sm font-medium text-gray-300">
              Siddharth Shakyawal
            </span>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToTop}
            className="relative z-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.15] border border-white/15 hover:border-accent-warm/50 text-xs font-mono text-gray-200 hover:text-white transition-all cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-accent-warm" />
            <span>Back to Top</span>
          </motion.button>
        </TiltSpotlightCard>

        {/* BALANCED 3-COLUMN FOOTER ARCHITECTURE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-1">
          {/* Column 1: Navigation */}
          <div>
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent-warm mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {SECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/15 group-hover:bg-accent-warm transition-colors" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Interactive 3D Social Touch Cards */}
          <div style={{ perspective: 900 }}>
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent-warm mb-4">
              Connect
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <motion.a
                whileHover={{ y: -4, rotateX: 8, rotateY: -6 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/musxsid"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 py-3.5 px-2 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-accent-warm/50 text-gray-300 hover:text-white transition-colors"
              >
                <GithubIcon className="w-5 h-5 text-accent-warm" />
                <span className="text-[0.72rem] font-semibold">GitHub</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -4, rotateX: 8, rotateY: 0 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/siddharth-shakyawal/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 py-3.5 px-2 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-accent-warm/50 text-gray-300 hover:text-white transition-colors"
              >
                <LinkedInIcon className="w-5 h-5 text-accent-warm" />
                <span className="text-[0.72rem] font-semibold">LinkedIn</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -4, rotateX: 8, rotateY: 6 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopyEmail}
                className="flex flex-col items-center justify-center gap-1.5 py-3.5 px-2 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-accent-warm/50 text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Mail className="w-5 h-5 text-accent-warm" />
                )}
                <span className="text-[0.72rem] font-semibold">{copied ? "Copied!" : "Email"}</span>
              </motion.button>
            </div>
          </div>

          {/* Column 3: Direct Contact */}
          <div>
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent-warm mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-3.5 h-3.5 text-accent-warm shrink-0" />
                <span>Pune / Kota, India • Remote Ready</span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-accent-warm/45 text-gray-200 hover:text-white font-mono transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> : <Copy className="w-3.5 h-3.5 text-accent-warm shrink-0" />}
                <span className="truncate">{copied ? "Email copied to clipboard" : "siddharthshakya2004@gmail.com"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* CLEAN BOTTOM COPYRIGHT BAR */}
        <div className="pt-6 border-t border-white/10 flex items-center justify-center sm:justify-start text-xs text-gray-500">
          <p className="font-sans">
            &copy; {new Date().getFullYear()} Siddharth Shakyawal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
