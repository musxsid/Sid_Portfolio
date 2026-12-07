import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Minus,
  Square,
  X,
  Power,
  Wifi,
  Volume2,
  BatteryFull,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Search,
  ChevronUp,
  Home,
  ChevronRight,
} from "lucide-react";
import { portfolioApi } from "../services/api";
import GalaxyCockpit3D from "./GalaxyCockpit3D";
import MiniArcadeGames from "./MiniArcadeGames";

// ---------------------------------------------------------------------------
// Playful Cartoony Windows 11 Fluent Vector SVG App Icons (Zero Emojis!)
// ---------------------------------------------------------------------------
function Win11StartLogo({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="9.2" height="9.2" rx="1.6" fill="#0078d4" />
      <rect x="12.8" y="2" width="9.2" height="9.2" rx="1.6" fill="#2b95e8" />
      <rect x="2" y="12.8" width="9.2" height="9.2" rx="1.6" fill="#0066b8" />
      <rect x="12.8" y="12.8" width="9.2" height="9.2" rx="1.6" fill="#50b6ff" />
    </svg>
  );
}

function Win11ThisPcIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="6" width="32" height="22" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      <rect x="7" y="9" width="26" height="16" rx="2" fill="#38bdf8" />
      <path d="M7 20C14 14 23 23 33 15V25H7V20Z" fill="#0284c7" />
      <rect x="16" y="28" width="8" height="4" fill="#64748b" />
      <rect x="11" y="32" width="18" height="3" rx="1.5" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.5" />
    </svg>
  );
}

function Win11UfoIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="24" rx="15" ry="6" fill="#6366f1" stroke="#1e1b4b" strokeWidth="2" />
      <path d="M12 19C12 12 28 12 28 19" fill="#bae6fd" stroke="#1e1b4b" strokeWidth="2" />
      <circle cx="12" cy="24" r="2" fill="#fbbf24" />
      <circle cx="20" cy="25.5" r="2.2" fill="#ff7a45" />
      <circle cx="28" cy="24" r="2" fill="#34d399" />
    </svg>
  );
}

function Win11GamepadIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="11" width="32" height="19" rx="9" fill="#8b5cf6" stroke="#1e1b4b" strokeWidth="2" />
      <path d="M12 17V23M9 20H15" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="26" cy="18" r="2" fill="#fbbf24" />
      <circle cx="30" cy="22" r="2" fill="#34d399" />
    </svg>
  );
}

function Win11FolderIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 10C4 8.34 5.34 7 7 7H15L18.5 11H33C34.66 11 36 12.34 36 14V30C36 31.66 34.66 33 33 33H7C5.34 33 4 31.66 4 30V10Z"
        fill="#f59e0b"
        stroke="#78350f"
        strokeWidth="1.8"
      />
      <rect x="7" y="14" width="26" height="15" rx="2.5" fill="#fde047" />
      <path d="M4 16H36V30C36 31.66 34.66 33 33 33H7C5.34 33 4 31.66 4 30V16Z" fill="#facc15" />
    </svg>
  );
}

function Win11DocIcon({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9 5H24L31 12V34C31 35.1 30.1 36 29 36H9C7.9 36 7 35.1 7 34V7C7 5.9 7.9 5 9 5Z"
        fill="#ffffff"
        stroke="#1e293b"
        strokeWidth="2"
      />
      <path d="M24 5V12H31" fill="#e2e8f0" />
      <rect x="11" y="16" width="16" height="5" rx="1.5" fill="#ef4444" />
      <path d="M11 25H26M11 29H22" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Win11WeatherIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="15.5" cy="8.5" r="4.5" fill="#f59e0b" />
      <path
        d="M7 18H16.5C18.43 18 20 16.43 20 14.5C20 12.71 18.65 11.24 16.92 11.03C16.25 8.71 14.12 7 11.5 7C8.46 7 6 9.46 6 12.5C6 12.77 6.02 13.03 6.06 13.29C4.31 13.71 3 15.27 3 17.15C3 17.62 3.38 18 3.85 18H7Z"
        fill="#ffffff"
      />
    </svg>
  );
}

const DESKTOP_APPS = [
  {
    id: "welcome",
    title: "This PC",
    short: "This PC",
    winTitle: "This PC — Siddharth Portfolio",
    Icon: Win11ThisPcIcon,
    defaultMaximized: false,
  },
  {
    id: "galaxy",
    title: "UFO Galaxy Tour",
    short: "UFO 3D",
    winTitle: "UFO Galaxy Tour — 3D Spaceship",
    Icon: Win11UfoIcon,
    defaultMaximized: true,
  },
  {
    id: "games",
    title: "Arcade Hub",
    short: "Arcade",
    winTitle: "Windows 11 Arcade Hub",
    Icon: Win11GamepadIcon,
    defaultMaximized: false,
  },
  {
    id: "projects",
    title: "My Projects",
    short: "Explorer",
    winTitle: "File Explorer — Portfolio Projects",
    Icon: Win11FolderIcon,
    defaultMaximized: false,
  },
  {
    id: "resume",
    title: "Resume.pdf",
    short: "Resume",
    winTitle: "Siddharth_Resume.pdf",
    Icon: Win11DocIcon,
    isExternal: true,
  },
];

const FRIENDLY_PROJECTS = [
  {
    id: "GIBs-Git_In_Bits-main",
    title: "Team Progress Dashboard (GIBs)",
    tag: "Applied AI Briefings",
    date: "2026 • Spring AI + Groq",
    summary: "Turns busy team commit logs into clear weekly AI briefings and health analytics.",
  },
  {
    id: "omnistay-erp",
    title: "OmniStay Hotel Portal",
    tag: "Full-Stack ERP",
    date: "2025 • Spring Boot + React 19",
    summary: "Complete hotel booking portal paired with an ACID front-desk folio & dining ledger.",
  },
  {
    id: "simplyAudio",
    title: "simplyAudio Player",
    tag: "Streaming Microservices",
    date: "2025 • RabbitMQ + Keycloak",
    summary: "Smooth music streaming service with playlists, S3 media delivery, and audio visualizers.",
  },
  {
    id: "supervisor-feedback-analyzer",
    title: "Feedback Insight Tool",
    tag: "Local Ollama RAG",
    date: "2025 • FastAPI + Llama 3.2",
    summary: "Reads unstructured written reviews and extracts deterministic strengths and next steps.",
  },
  {
    id: "DocuVault",
    title: "DocuVault Library",
    tag: "Semantic Search",
    date: "2025 • Vector Embeddings",
    summary: "Indexes document collections so teams can search policies quickly in plain English.",
  },
  {
    id: "go-auth-postgres",
    title: "Fast Account Gatekeeper",
    tag: "Security Engine",
    date: "2025 • Go + PostgreSQL",
    summary: "RS256 & Argon2id authentication engine guarding sessions across web apps.",
  },
];

// Stylised Cartoon Windows 11 Dark-Obsidian & Flame-Ember Bloom Wallpaper
function Win11CartoonWallpaper() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 65% 42%, #3d1607 0%, #1d0a04 42%, #0c0605 76%, #050303 100%)",
      }}
    >
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-90"
      >
        <defs>
          <linearGradient id="winPetalA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff7a45" />
            <stop offset="55%" stopColor="#c2410c" />
            <stop offset="100%" stopColor="#2a0d05" />
          </linearGradient>
          <linearGradient id="winPetalB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fdba74" />
            <stop offset="48%" stopColor="#ff6b2b" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
          <linearGradient id="winPetalC" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#431407" />
            <stop offset="55%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>

        {/* Cartoonized Flowing Dark-Mode Obsidian + Orange Bloom Ribbons */}
        <path
          d="M520 560 C 440 310, 620 120, 880 210 C 980 245, 1020 390, 910 490 C 780 610, 610 660, 520 560 Z"
          fill="url(#winPetalA)"
        />
        <path
          d="M410 440 C 370 250, 540 150, 740 240 C 830 280, 860 430, 740 530 C 610 640, 450 580, 410 440 Z"
          fill="url(#winPetalB)"
          opacity="0.82"
        />
        <path
          d="M570 430 C 560 290, 700 220, 860 310 C 970 370, 960 540, 810 610 C 690 665, 580 540, 570 430 Z"
          fill="url(#winPetalC)"
          opacity="0.72"
        />
        <path
          d="M470 500 C 540 380, 710 380, 790 480 C 840 545, 760 660, 620 650 C 500 640, 430 570, 470 500 Z"
          fill="#ff6b2b"
          opacity="0.45"
        />
      </svg>
    </div>
  );
}

export default function SidOSWorkstation({ isOpen, onClose }) {
  const [activeApp, setActiveApp] = useState("welcome");
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isStartOpen, setIsStartOpen] = useState(false);

  const [resumeUrl, setResumeUrl] = useState("/resume/Siddharth_Shakyawal_Resume.pdf");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [clock, setClock] = useState({ time: "12:00 PM", date: "12/6/2026" });

  useEffect(() => {
    let mounted = true;
    portfolioApi.getResume().then((url) => {
      if (mounted && url && !url.includes("example-cloud-storage.com")) {
        setResumeUrl(url);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const updateClock = () => {
      try {
        const now = new Date();
        setClock({
          time: new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(now),
          date: new Intl.DateTimeFormat(undefined, {
            month: "numeric",
            day: "numeric",
            year: "numeric",
          }).format(now),
        });
      } catch {
        setClock({ time: "12:00 PM", date: "Online" });
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    if (window.__lenis) window.__lenis.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isStartOpen) setIsStartOpen(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) window.__lenis.start();
    };
  }, [isOpen, isStartOpen, onClose]);

  const openApp = (appId) => {
    setIsStartOpen(false);
    if (appId === "resume") {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    const meta = DESKTOP_APPS.find((a) => a.id === appId);
    setActiveApp(appId);
    setIsMinimized(false);
    setIsMaximized(Boolean(meta?.defaultMaximized));
  };

  const handleTaskbarClick = (appId) => {
    setIsStartOpen(false);
    if (appId === "resume") {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (activeApp === appId && !isMinimized) {
      setIsMinimized(true);
    } else {
      openApp(appId);
    }
  };

  const navigateToSection = (selector) => {
    onClose();
    setTimeout(() => {
      const el = document.querySelector(selector);
      if (!el) return;
      const isSticky = ["#hero", "#experience", "#skills"].includes(selector);
      if (window.__lenis) {
        window.__lenis.scrollTo(el, {
          offset: isSticky ? 0 : -85,
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 260);
  };

  const launchProjectOnPage = (projectId) => {
    onClose();
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("sid:stage-project", { detail: projectId }));
    }, 260);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("siddharthshakya2004@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:siddharthshakya2004@gmail.com";
    }
  };

  if (typeof document === "undefined") return null;

  const activeMeta = DESKTOP_APPS.find((a) => a.id === activeApp) || DESKTOP_APPS[0];
  const ActiveIcon = activeMeta.Icon;
  const isGalaxyApp = activeApp === "galaxy";
  const isGamesApp = activeApp === "games";

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Windows 11 Interactive Desktop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="sidos-workstation fixed inset-0 w-screen max-w-[100vw] overflow-hidden z-[120] flex items-center justify-center p-1 sm:p-2.5 bg-black/82 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Full-Viewport Stylized Cartoony Laptop Screen Monitor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full max-w-full min-w-0 rounded-[16px] sm:rounded-[20px] p-[3px] bg-[#0f172a] border-2 border-[#334155] shadow-[0_30px_110px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden"
          >
            {/* WINDOWS 11 DESKTOP SURFACE */}
            <div
              onClick={() => setIsStartOpen(false)}
              className="relative flex-1 min-h-0 rounded-[13px] sm:rounded-[17px] overflow-hidden flex flex-col"
            >
              <Win11CartoonWallpaper />

              {/* DESKTOP ICONS & OPEN WINDOWS */}
              <div className="relative flex-1 min-h-0 p-3 sm:p-5 overflow-hidden z-10">
                {/* LEFT COLUMN: CARTOONY WINDOWS 11 DESKTOP SHORTCUTS (NO BOXED CARDS!) */}
                <div className="grid grid-cols-3 sm:flex sm:flex-col gap-3 w-full sm:w-28 z-10 relative">
                  {DESKTOP_APPS.map((app) => {
                    const AppSvg = app.Icon;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openApp(app.id);
                        }}
                        className="group flex flex-col items-center justify-center gap-1 p-2 rounded-xl hover:bg-white/20 active:scale-95 transition-all cursor-pointer"
                      >
                        <AppSvg className="w-10 h-10 sm:w-11 sm:h-11 drop-shadow-[0_4px_8px_rgba(15,23,42,0.5)] group-hover:-translate-y-0.5 transition-transform" />
                        <span className="font-cartoon text-[0.72rem] sm:text-xs font-semibold text-white text-center leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                          {app.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* AUTHENTIC CARTOONY WINDOWS 11 APPLICATION WINDOW */}
                <AnimatePresence>
                  {!isMinimized && (
                    <motion.div
                      key={activeApp}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 18 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => e.stopPropagation()}
                      className={`z-20 flex flex-col overflow-hidden rounded-[14px] border-2 border-[#ff6b2b]/25 shadow-[0_14px_0_rgba(0,0,0,0.45),0_26px_75px_rgba(0,0,0,0.8)] ${
                        isGalaxyApp || isGamesApp
                          ? "bg-[#090608]"
                          : "bg-[#0c0706]/95 backdrop-blur-2xl text-gray-100"
                      } ${
                        isMaximized
                          ? "absolute inset-1.5 sm:inset-2.5"
                          : "absolute inset-2 sm:inset-auto sm:top-4 sm:bottom-4 sm:right-4 sm:left-34"
                      }`}
                    >
                      {/* Authentic Dark Windows 11 Acrylic Title Bar */}
                      <div className="shrink-0 h-10 sm:h-11 px-3 sm:px-4 bg-[#140c0a]/95 border-b border-white/10 flex items-center justify-between gap-2 select-none text-gray-100">
                        <div className="flex items-center gap-2 min-w-0">
                          <ActiveIcon className="w-5 h-5 shrink-0" />
                          <span className="font-cartoon text-xs sm:text-sm font-bold text-white truncate">
                            {activeMeta.winTitle}
                          </span>
                        </div>

                        {/* Classic Windows 11 Caption Controls */}
                        <div className="flex items-center shrink-0">
                          <button
                            type="button"
                            onClick={() => setIsMinimized(true)}
                            aria-label="Minimize window"
                            className="w-9 h-7 rounded-md hover:bg-white/10 flex items-center justify-center text-gray-300 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsMaximized((prev) => !prev)}
                            aria-label={isMaximized ? "Restore window" : "Maximize window"}
                            className="hidden sm:flex w-9 h-7 rounded-md hover:bg-white/10 items-center justify-center text-gray-300 transition-colors cursor-pointer"
                          >
                            <Square className="w-3 h-3" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsMinimized(true)}
                            aria-label="Close app window"
                            className="w-9 h-7 rounded-md hover:bg-[#e81123] flex items-center justify-center text-gray-300 hover:text-white transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* WINDOW BODY */}
                      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                        {/* -------- APP 1: THIS PC / PORTFOLIO WELCOME -------- */}
                        {activeApp === "welcome" && (
                          <div className="flex-1 overflow-y-auto flex flex-col">
                            {/* Windows Explorer Ribbon Tabs */}
                            <div className="shrink-0 px-4 sm:px-7 py-2 bg-[#160d0b] border-b border-white/10 flex items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-3 font-cartoon font-semibold text-gray-400">
                                <span className="text-[#ff6b2b] border-b-2 border-[#ff6b2b] pb-0.5">
                                  Overview
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openApp("galaxy")}
                                  className="hover:text-[#ff6b2b] cursor-pointer transition-colors"
                                >
                                  3D Galaxy Flight
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openApp("projects")}
                                  className="hover:text-[#ff6b2b] cursor-pointer transition-colors"
                                >
                                  File Explorer
                                </button>
                              </div>
                              <span className="hidden sm:inline font-mono text-[0.68rem] text-gray-500">
                                Windows 11 Dark
                              </span>
                            </div>

                            {/* Open Unboxed Two-Column Dark Cartoon Windows Layout */}
                            <div className="flex-1 p-5 sm:p-9 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-7 sm:gap-10 items-center max-w-5xl w-full mx-auto">
                              <div>
                                <div className="font-cartoon text-xs font-bold uppercase tracking-[0.2em] text-[#ff6b2b] mb-1.5">
                                  Interactive Windows 11 Desktop
                                </div>
                                <h2 className="font-cartoon text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                                  Hi, I&apos;m Siddharth!
                                </h2>
                                <p className="text-sm sm:text-base text-gray-300 leading-relaxed mt-3 max-w-lg font-medium">
                                  Software Engineer building fast backend services, reliable AI assistants,
                                  and playful 3D interactive websites. Hop into the 3D spaceship tour or
                                  launch built-in games right here.
                                </p>

                                {/* Chunky Tactile Win11 Buttons with Orange Accent */}
                                <div className="flex flex-wrap items-center gap-3 mt-6">
                                  <button
                                    type="button"
                                    onClick={() => openApp("galaxy")}
                                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#ff6b2b] hover:bg-[#ff7a45] text-[#080504] font-cartoon text-sm sm:text-base font-bold shadow-[0_4px_0_#9a3412] active:translate-y-0.5 transition-all cursor-pointer"
                                  >
                                    <Win11UfoIcon className="w-5 h-5" />
                                    <span>Enter 3D UFO Galaxy Tour</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => openApp("games")}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#ff6b2b]/50 text-gray-100 font-cartoon text-sm font-bold shadow-[0_3px_0_rgba(0,0,0,0.45)] active:translate-y-0.5 transition-all cursor-pointer"
                                  >
                                    <Win11GamepadIcon className="w-5 h-5" />
                                    <span>Play Games</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => openApp("projects")}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#ff6b2b]/50 text-gray-100 font-cartoon text-sm font-bold shadow-[0_3px_0_rgba(0,0,0,0.45)] active:translate-y-0.5 transition-all cursor-pointer"
                                  >
                                    <Win11FolderIcon className="w-5 h-5" />
                                    <span>Browse Work</span>
                                  </button>
                                </div>
                              </div>

                              {/* Right Column: Clean Open Bold Callouts */}
                              <div className="space-y-5 lg:border-l lg:border-white/12 lg:pl-8">
                                {[
                                  {
                                    accent: "#ff6b2b",
                                    title: "3D Cartoon UFO Experience",
                                    desc: "Pilot inside a modeled 3D saucer cockpit and explore each portfolio city.",
                                  },
                                  {
                                    accent: "#f59e0b",
                                    title: "Scalable Systems & AI",
                                    desc: "Java Spring Boot microservices, Go security, and reliable RAG workflows.",
                                  },
                                  {
                                    accent: "#34d399",
                                    title: "Arcade & File Explorer",
                                    desc: "Play 3 built-in retro games or browse featured software repositories below.",
                                  },
                                ].map((item) => (
                                  <div key={item.title} className="border-l-4 pl-3.5" style={{ borderColor: item.accent }}>
                                    <div className="font-cartoon text-base sm:text-lg font-bold text-white">
                                      {item.title}
                                    </div>
                                    <p className="text-xs sm:text-sm text-gray-400 leading-snug mt-0.5">
                                      {item.desc}
                                    </p>
                                  </div>
                                ))}

                                <div className="pt-2 flex flex-wrap items-center gap-4">
                                  <a
                                    href={resumeUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 font-cartoon text-xs sm:text-sm font-bold text-[#ff6b2b] hover:underline"
                                  >
                                    <Download className="w-4 h-4" />
                                    <span>Open Resume PDF</span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="inline-flex items-center gap-1.5 font-cartoon text-xs sm:text-sm font-bold text-gray-300 hover:text-[#ff6b2b] cursor-pointer"
                                  >
                                    {copiedEmail ? (
                                      <>
                                        <Check className="w-4 h-4 text-emerald-400" />
                                        <span className="text-emerald-400">Email Copied!</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-4 h-4" />
                                        <span>Copy Email</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* -------- APP 2: 3D CARTOON UFO BRIDGE -------- */}
                        {activeApp === "galaxy" && (
                          <GalaxyCockpit3D
                            resumeUrl={resumeUrl}
                            onNavigateSection={navigateToSection}
                            onLaunchProject={launchProjectOnPage}
                          />
                        )}

                        {/* -------- APP 3: ARCADE HUB -------- */}
                        {activeApp === "games" && (
                          <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-5 bg-[#0a0c18] text-white">
                            <MiniArcadeGames />
                          </div>
                        )}

                        {/* -------- APP 4: DARK WINDOWS 11 FILE EXPLORER (MY PROJECTS) -------- */}
                        {activeApp === "projects" && (
                          <div className="flex-1 min-h-0 flex flex-col">
                            {/* Windows 11 Explorer Address & Navigation Toolbar */}
                            <div className="shrink-0 px-3 sm:px-5 py-2.5 bg-[#160d0b] border-b border-white/10 flex items-center gap-2 sm:gap-3 text-gray-300">
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openApp("welcome")}
                                  className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
                                  aria-label="Back to This PC"
                                >
                                  <ArrowLeft className="w-3.5 h-3.5" />
                                </button>
                                <span className="p-1.5 text-gray-600">
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openApp("welcome")}
                                  className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
                                  aria-label="Up one level"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="flex-1 min-w-0 bg-[#0c0706] border border-white/12 rounded-lg px-3 py-1 flex items-center gap-1.5 text-xs font-medium text-gray-300 truncate">
                                <Home className="w-3.5 h-3.5 text-[#ff6b2b] shrink-0" />
                                <ChevronRight className="w-3 h-3 text-gray-500 shrink-0" />
                                <span className="truncate">This PC</span>
                                <ChevronRight className="w-3 h-3 text-gray-500 shrink-0" />
                                <span className="font-bold text-white truncate">Portfolio Projects</span>
                              </div>

                              <button
                                type="button"
                                onClick={() => navigateToSection("#contact")}
                                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ff6b2b] hover:bg-[#ff7a45] text-[#080504] font-cartoon text-xs font-bold cursor-pointer shrink-0"
                              >
                                <span>Contact</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            {/* Explorer Content Split: Quick Access Sidebar + Bold Unboxed Folder Rows */}
                            <div className="flex-1 min-h-0 flex overflow-hidden">
                              <div className="hidden sm:flex w-44 shrink-0 border-r border-white/10 bg-[#100908] p-3 flex-col gap-1 text-xs font-medium text-gray-300">
                                <div className="font-cartoon text-[0.68rem] uppercase tracking-wider text-gray-500 px-2 pb-1">
                                  Quick Access
                                </div>
                                {DESKTOP_APPS.filter((a) => !a.isExternal).map((item) => {
                                  const SideIcon = item.Icon;
                                  return (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => openApp(item.id)}
                                      className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                                        activeApp === item.id
                                          ? "bg-[#ff6b2b]/18 text-[#ff7a45] font-bold"
                                          : "hover:bg-white/[0.06]"
                                      }`}
                                    >
                                      <SideIcon className="w-4 h-4 shrink-0" />
                                      <span className="truncate">{item.title}</span>
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-1">
                                <div className="hidden sm:grid grid-cols-[1.5fr_1fr_auto] gap-3 px-3 pb-2 border-b border-white/10 text-[0.7rem] font-bold uppercase tracking-wider text-gray-500">
                                  <span>Name</span>
                                  <span>Category</span>
                                  <span>Action</span>
                                </div>

                                {FRIENDLY_PROJECTS.map((proj) => (
                                  <button
                                    key={proj.id}
                                    type="button"
                                    onClick={() => launchProjectOnPage(proj.id)}
                                    className="group w-full text-left grid grid-cols-1 sm:grid-cols-[1.5fr_1fr_auto] items-center gap-2 sm:gap-3 px-3 py-3 rounded-xl hover:bg-[#ff6b2b]/12 transition-colors cursor-pointer"
                                  >
                                    <div className="flex items-center gap-3 min-w-0">
                                      <Win11FolderIcon className="w-8 h-8 shrink-0" />
                                      <div className="min-w-0">
                                        <div className="font-cartoon text-sm sm:text-base font-bold text-white group-hover:text-[#ff7a45] truncate">
                                          {proj.title}
                                        </div>
                                        <p className="text-xs text-gray-400 truncate">{proj.summary}</p>
                                      </div>
                                    </div>
                                    <div className="text-xs font-semibold text-gray-300 pl-11 sm:pl-0">
                                      {proj.tag}
                                      <div className="text-[0.68rem] text-gray-500">{proj.date}</div>
                                    </div>
                                    <div className="hidden sm:flex items-center gap-1 font-cartoon text-xs font-bold text-[#ff6b2b]">
                                      <span>Open</span>
                                      <ArrowUpRight className="w-3.5 h-3.5" />
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* WINDOWS 11 DARK ACRYLIC START MENU */}
                <AnimatePresence>
                  {isStartOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 18, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 14, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => e.stopPropagation()}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-[440px] rounded-2xl bg-[#110a08]/95 backdrop-blur-2xl border border-[#ff6b2b]/25 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.85)] text-gray-100"
                    >
                      <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.06] border border-white/12 text-xs text-gray-400 mb-4">
                        <Search className="w-3.5 h-3.5 text-[#ff6b2b]" />
                        <span>Search apps, projects, or galaxy planets...</span>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <span className="font-cartoon text-xs font-bold text-white">Pinned Apps</span>
                        <button
                          type="button"
                          onClick={() => openApp("galaxy")}
                          className="font-cartoon text-xs font-bold text-[#ff6b2b] hover:underline cursor-pointer"
                        >
                          All Apps →
                        </button>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-4">
                        {DESKTOP_APPS.map((app) => {
                          const AppSvg = app.Icon;
                          return (
                            <button
                              key={app.id}
                              type="button"
                              onClick={() => openApp(app.id)}
                              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-[#ff6b2b]/15 transition-colors cursor-pointer"
                            >
                              <AppSvg className="w-8 h-8" />
                              <span className="font-cartoon text-[0.68rem] font-semibold text-gray-200 text-center">
                                {app.short}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-[#ff6b2b] flex items-center justify-center text-xs font-bold text-[#080504] font-cartoon">
                            S
                          </div>
                          <span className="font-cartoon text-xs font-bold text-white">
                            Siddharth Shakyawal
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-[#e81123] hover:text-white text-xs font-cartoon font-bold text-gray-200 transition-colors cursor-pointer"
                        >
                          <Power className="w-3.5 h-3.5" />
                          <span>Shut down</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* DARK WINDOWS 11 CENTERED ACRYLIC TASKBAR + WEATHER WIDGET + SYSTEM TRAY */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 w-full max-w-full min-w-0 h-13 px-2.5 sm:px-4 bg-[#0b0605]/92 backdrop-blur-2xl border-t border-white/12 grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_1fr] items-center gap-2 select-none text-gray-100 z-30"
              >
                {/* Left: Cartoony Windows 11 Weather Widget */}
                <div className="hidden sm:flex items-center gap-2 min-w-0">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg hover:bg-white/10 transition-colors">
                    <Win11WeatherIcon className="w-5 h-5 shrink-0" />
                    <div className="leading-tight">
                      <div className="text-[0.72rem] font-bold text-white">24°C</div>
                      <div className="text-[0.62rem] text-gray-400 font-medium">Cosmic Clear</div>
                    </div>
                  </div>
                </div>

                {/* Center: Classic Windows 11 Start Button + Search Pill + Pinned Apps */}
                <div className="flex items-center justify-start sm:justify-center gap-1 sm:gap-1.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setIsStartOpen((prev) => !prev)}
                    aria-label="Start Menu"
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                      isStartOpen ? "bg-white/15 shadow-sm" : "hover:bg-white/10"
                    }`}
                  >
                    <Win11StartLogo className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsStartOpen(true)}
                    className="hidden md:inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/12 text-[0.72rem] text-gray-300 cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5 text-[#ff6b2b]" />
                    <span>Search</span>
                  </button>

                  {DESKTOP_APPS.filter((a) => !a.isExternal).map((app) => {
                    const AppSvg = app.Icon;
                    const isCurrent = activeApp === app.id;
                    const isShowing = isCurrent && !isMinimized;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => handleTaskbarClick(app.id)}
                        title={app.title}
                        aria-label={app.title}
                        className={`relative w-9 h-9 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                          isShowing ? "bg-white/14 shadow-sm" : "hover:bg-white/10"
                        }`}
                      >
                        <AppSvg className="w-5 h-5" />
                        {isCurrent && (
                          <span
                            className={`absolute bottom-0.5 rounded-full transition-all ${
                              isShowing ? "w-4 h-[3px] bg-[#ff6b2b]" : "w-1.5 h-[3px] bg-gray-500"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right: Authentic Dark Windows 11 System Tray + Two-Line Clock + Exit OS */}
                <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 shrink-0">
                  <div className="hidden md:flex items-center gap-2 text-gray-300">
                    <ChevronUp className="w-3.5 h-3.5" />
                    <Wifi className="w-3.5 h-3.5" />
                    <Volume2 className="w-3.5 h-3.5" />
                    <BatteryFull className="w-4 h-4 text-[#ff6b2b]" />
                  </div>

                  <div className="hidden sm:flex flex-col items-end text-[0.66rem] leading-tight text-gray-200 font-semibold">
                    <span>{clock.time}</span>
                    <span className="text-gray-400">{clock.date}</span>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Exit Interactive Desktop"
                    className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-[#e81123] border border-white/15 hover:border-[#e81123] text-xs font-cartoon font-bold text-gray-100 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>Exit</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
