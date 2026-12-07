import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { 
  Server, 
  Brain, 
  Layout, 
  Database, 
  ShieldCheck, 
  ExternalLink
} from "lucide-react";
import Skills3DCore from "./Skills3DCore";
import { TiltSpotlightCard } from "./InteractivePrimitives";

// ============================================================================
// AUTHENTIC ENGINEERING ARSENAL DATA (100% Grounded in Siddharth's Resume)
// ============================================================================
const ARSENAL_CATEGORIES = [
  {
    id: "backend",
    num: "01",
    indexLabel: "01 // 04",
    title: "Backend Architecture",
    domain: "Distributed Systems & APIs",
    statusBadge: "Grounded in Resume",
    tagline: "High-concurrency event-driven microservices, asynchronous message brokers, and ACID-compliant relational folio ledgers.",
    icon: Server,
    roman: "I",
    angle: 0,
    accent: "#ff7a45",
    languages: ["Java (17/21)", "Python", "Go", "C#", "Kotlin", "C++", "SQL"],
    frameworks: [
      "Spring Boot 3/4",
      "FastAPI",
      ".NET Core (MVC)",
      "RabbitMQ",
      "Keycloak SSO",
      "JPA / Hibernate",
      "Entity Framework Core",
      "REST APIs"
    ],
    systems: [
      "Event-Driven Microservices",
      "ACID Folio Ledgers",
      "Argon2id & RS256 Auth",
      "Multi-Tenant Session Isolation"
    ],
    highlights: [
      {
        project: "simplyAudio",
        url: "https://github.com/musxsid/simplyAudio",
        tags: ["RabbitMQ", "Keycloak SSO", "MinIO S3"],
        text: "Asynchronous RabbitMQ message queues decoupling audio ingestion from real-time analytics with MinIO S3 object storage."
      },
      {
        project: "OmniStay ERP",
        url: "https://github.com/musxsid/omnistay-erp",
        tags: ["PostgreSQL ACID", "Spring Boot", "React 19"],
        text: "ACID PostgreSQL folio ledger ensuring 100% audit reconciliation across room charges; automated night audit roll-forwards in <500ms."
      },
      {
        project: "Triage",
        url: "https://github.com/musxsid/Triage",
        tags: ["Spring Security", "JWT", "MySQL"],
        text: "Stateless auth service with Spring Security & JWT achieving <50ms session validation with UUID share links."
      }
    ],
    stats: [
      { label: "API Execution Latency", value: "<50ms APIs" },
      { label: "Polyglot Runtimes", value: "7 Languages" },
      { label: "Ledger Guarantee", value: "100% ACID" },
      { label: "Security Standard", value: "OAuth2 / RS256" }
    ]
  },
  {
    id: "ai",
    num: "02",
    indexLabel: "02 // 04",
    title: "Applied AI & Structured RAG",
    domain: "LLM Workflows & Analytics",
    statusBadge: "Grounded in Resume",
    tagline: "Fast local inference, reliable RAG pipelines, and live repository health scoring.",
    icon: Brain,
    roman: "II",
    angle: 90,
    accent: "#f59e0b",
    languages: ["Python", "Java 21", "TypeScript", "Prompt Engineering", "SQL"],
    frameworks: [
      "Spring AI",
      "Groq AI Acceleration",
      "Ollama",
      "Vector Embeddings",
      "Semantic Search",
      "FastAPI"
    ],
    systems: [
      "Structured RAG Pipelines",
      "Llama 3.3 (70B)",
      "Llama 3.2 via Ollama",
      "Deterministic JSON Extraction",
      "Telemetry Health Scoring"
    ],
    highlights: [
      {
        project: "Git in Bits (Angel Bot AI)",
        url: "https://github.com/musxsid/GIBs-Git_In_Bits-main",
        tags: ["Spring AI", "Groq Llama 3.3", "MongoDB"],
        text: "Structured RAG pipeline with Spring AI and Groq pre-aggregating MongoDB telemetry, cutting inference latency to <1.2s with 0% hallucinations."
      },
      {
        project: "Supervisor Feedback Analyzer",
        url: "https://github.com/musxsid/supervisor-feedback-analyzer",
        tags: ["Ollama", "Llama 3.2", "FastAPI"],
        text: "Automated workplace analytics parsing reviews via local Llama 3.2 on Ollama with strict JSON schema validation."
      },
      {
        project: "DocuVault",
        url: "https://github.com/musxsid/DocuVault",
        tags: ["Vector Embeddings", "Semantic Search", "FastAPI"],
        text: "Cryptographically secured document indexing and semantic embeddings with Python & FastAPI for large corporate corpora."
      }
    ],
    stats: [
      { label: "RAG Inference Latency", value: "<1.2s RAG" },
      { label: "Engine Model Scale", value: "70B Params" },
      { label: "Hallucination Rate", value: "0% Verified" },
      { label: "API Call Reduction", value: "85% Delta Guard" }
    ]
  },
  {
    id: "frontend",
    num: "03",
    indexLabel: "03 // 04",
    title: "Frontend Engineering & UI",
    domain: "Reactive Interfaces & Physics",
    statusBadge: "Grounded in Resume",
    tagline: "High-performance reactive web architecture, hardware-accelerated shaders, and responsive kinetic design systems.",
    icon: Layout,
    roman: "III",
    angle: 180,
    accent: "#ff7a45",
    languages: ["TypeScript", "JavaScript (ESNext)", "HTML5", "CSS3 / SCSS"],
    frameworks: [
      "React 19",
      "Next.js",
      "Tailwind CSS 4",
      "Framer Motion",
      "Vite 8",
      "TanStack Query"
    ],
    systems: [
      "Hardware Canvas Shaders",
      "Interactive Kinetic Grids",
      "Liquid Glassmorphism",
      "High-DPI Retina UI"
    ],
    highlights: [
      {
        project: "Sid Portfolio",
        url: "https://github.com/musxsid/Sid_Portfolio",
        tags: ["React 19", "Tailwind CSS 4", "Framer Motion"],
        text: "Dynamic GitHub ingestion, interactive contribution calendar, and hardware-accelerated kinetic spotlight canvas."
      },
      {
        project: "OmniStay ERP Guest Portal",
        url: "https://github.com/musxsid/omnistay-erp",
        tags: ["React 19", "Tailwind CSS", "REST APIs"],
        text: "Dual guest/staff responsive portal with real-time room tracking and automated night audit dashboards."
      },
      {
        project: "Triage UI",
        url: "https://github.com/musxsid/Triage",
        tags: ["Framer Motion", "Tailwind CSS", "Glassmorphism"],
        text: "Responsive Glassmorphism UI with real-time task board previews, drag-and-drop triage, and dark mode support."
      }
    ],
    stats: [
      { label: "Render Frame Rate", value: "60–120 FPS" },
      { label: "Core UI Engine", value: "React 19" },
      { label: "Zero-Runtime CSS", value: "Tailwind v4" },
      { label: "Interaction Response", value: "<50ms Damped" }
    ]
  },
  {
    id: "cloud",
    num: "04",
    indexLabel: "04 // 04",
    title: "Cloud, Databases & DevOps",
    domain: "Storage & Infrastructure",
    statusBadge: "Grounded in Resume",
    tagline: "Resilient container meshes, relational & document stores, and automated delta synchronization pipelines.",
    icon: Database,
    roman: "IV",
    angle: 270,
    accent: "#fbbf24",
    languages: ["SQL", "Shell / Bash", "Docker Compose Config", "YAML"],
    frameworks: [
      "Docker",
      "Docker Compose",
      "Git & GitHub",
      "Postman",
      "Maven",
      "MinIO (S3-Compatible)"
    ],
    systems: [
      "PostgreSQL (ACID)",
      "MongoDB (Document)",
      "MySQL",
      "SQL Server",
      "Redis (In-Memory)",
      "Rate-Limited Delta Sync"
    ],
    highlights: [
      {
        project: "simplyAudio Mesh",
        url: "https://github.com/musxsid/simplyAudio",
        tags: ["MinIO S3", "Redis Cache", "Keycloak SSO"],
        text: "S3-compatible audio chunking partitioned across MinIO with sub-10ms Redis caching and Keycloak SSO."
      },
      {
        project: "Angel Bot AI Delta Sync",
        url: "https://github.com/musxsid/GIBs-Git_In_Bits-main",
        tags: ["Delta Sync", "Rate Limiting", "OAuth2"],
        text: "5-minute cooldown guards reducing external GitHub API calls by 85% with zero-token reads on reloads."
      },
      {
        project: "JobHive DB",
        url: "https://github.com/musxsid/JobHive",
        tags: ["SQL Server", ".NET Core MVC", "EF Core"],
        text: "Indexed relational schema with Entity Framework Core and SQL Server optimizing vacancy queries by 35%."
      }
    ],
    stats: [
      { label: "Transactional Integrity", value: "100% ACID" },
      { label: "Object Storage Mesh", value: "MinIO S3" },
      { label: "Rate-Limited Sync", value: "5-min Delta" },
      { label: "Cache Retrieval Speed", value: "Sub-10ms Redis" }
    ]
  }
];

// Sequential letter animation for the section headline
function AnimatedSkillLetter({ char, i, total, scrollYProgress, activeColor }) {
  const start = (i / total) * 0.1;
  const end = start + 0.05;
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], ["18px", "0px"]);

  return (
    <motion.span
      style={{
        opacity,
        y,
        color: char === "." ? activeColor : "#ffffff",
      }}
      className="inline-block transition-colors duration-300"
    >
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
}

function SequentialHeading({ text, scrollYProgress, activeColor, className = "" }) {
  const letters = Array.from(text);

  return (
    <h2 className={`font-display text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight text-white flex items-center ${className}`}>
      {letters.map((char, i) => (
        <AnimatedSkillLetter
          key={i}
          char={char}
          i={i}
          total={letters.length}
          scrollYProgress={scrollYProgress}
          activeColor={activeColor}
        />
      ))}
    </h2>
  );
}

// Station node capsule on the mechanical rotor (Upright engineering icons, no cramped text)
function ChronometerStationNode({ cat, idx, activeIndex, dialRotation, onSelectCategory, radius }) {
  const isDocked = idx === activeIndex;
  const Icon = cat.icon;
  const counterRotation = useTransform(dialRotation, (r) => -r);

  // Exact polar coordinates for node placement
  const rad = (cat.angle * Math.PI) / 180;
  const x = Math.round(radius * Math.cos(rad));
  const y = Math.round(radius * Math.sin(rad));

  return (
    <div
      className="absolute pointer-events-auto"
      style={{
        left: "50%",
        top: "50%",
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
      }}
    >
      <button
        onClick={() => onSelectCategory(idx)}
        className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
          isDocked
            ? "bg-gradient-to-tr from-accent-warm via-[#ff8c5a] to-amber-500 text-white shadow-[0_0_30px_rgba(255,122,69,0.85)] scale-110 border-2 border-white/90"
            : "bg-[#090c18]/90 text-gray-400 border border-white/15 hover:border-accent-warm/50 hover:text-white"
        }`}
        title={`Navigate to ${cat.title}`}
        aria-label={`Navigate to ${cat.title}`}
      >
        <motion.div style={{ rotate: counterRotation }}>
          <Icon className="w-6 h-6 sm:w-6.5 sm:h-6.5" />
        </motion.div>

        {isDocked && (
          <span className="absolute -inset-1 rounded-2xl border-2 border-accent-warm animate-ping pointer-events-none opacity-25" />
        )}
      </button>
    </div>
  );
}

// ============================================================================
// SLEEK MINIMALIST KINETIC CHRONOMETER WHEEL (Precision Engineering Instrument)
// ============================================================================
function KineticChronometerWheel({
  dialRotation,
  activeIndex,
  activeColor,
  activeShadow,
  onSelectCategory,
}) {
  const radius = 150;

  return (
    <div className="relative w-[340px] h-[340px] sm:w-[390px] sm:h-[390px] lg:w-[410px] lg:h-[410px] flex items-center justify-center select-none">
      
      {/* 1. Stationary Outer Housing */}
      <div className="absolute inset-0 rounded-full border border-white/10 bg-[#070914]/60 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-center">
        {/* Subtle Ambient Radial Highlight */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,122,69,0.06)_0%,transparent_70%)] pointer-events-none" />
        {/* Clean Concentric Outer Hairline Rings */}
        <div className="absolute inset-2 rounded-full border border-white/5" />
        <div className="absolute inset-8 rounded-full border border-dashed border-white/5" />
      </div>

      {/* 2. Kinetic Rotating Rotor with Orbital Track & 4 Station Capsules */}
      <motion.div
        style={{ rotate: dialRotation }}
        className="absolute inset-0 rounded-full flex items-center justify-center pointer-events-none"
      >
        {/* Dashed Orbital Track */}
        <div className="absolute w-[300px] h-[300px] rounded-full border border-dashed border-accent-warm/25" />
        {/* Inner Guide Circle */}
        <div className="absolute w-[210px] h-[210px] rounded-full border border-white/10" />

        {/* 4 Cardinal Station Nodes */}
        {ARSENAL_CATEGORIES.map((cat, idx) => (
          <ChronometerStationNode
            key={cat.id}
            cat={cat}
            idx={idx}
            activeIndex={activeIndex}
            dialRotation={dialRotation}
            onSelectCategory={onSelectCategory}
            radius={radius}
          />
        ))}
      </motion.div>

      {/* 3. Stationary Center 3D Gyroscope Reactor Core */}
      <div className="relative w-26 h-26 sm:w-30 sm:h-30 rounded-full bg-[#080605] border-2 border-white/15 shadow-[0_0_35px_rgba(0,0,0,0.9),0_0_25px_rgba(255,107,43,0.18)] flex items-center justify-center z-20 pointer-events-none">
        <div className="absolute inset-2 rounded-full border border-dashed border-white/15" />
        <Skills3DCore activeIndex={activeIndex} />
      </div>

      {/* 4. Stationary Docking Reticle at 3 o'clock (Zero protruding obstruction) */}
      <div 
        className="absolute top-1/2 -translate-y-1/2 flex items-center z-30 pointer-events-none"
        style={{ left: `calc(50% + ${radius}px)` }}
      >
        {/* Reticle HUD Chevron Frame */}
        <motion.div
          style={{ borderColor: activeColor, boxShadow: activeShadow }}
          className="w-9 h-16 sm:w-10 sm:h-18 border-[2.5px] rounded-2xl bg-black/85 backdrop-blur-md flex items-center justify-center -translate-x-1/2"
        >
          <div className="w-1 h-8 bg-white/30 rounded-full" />
        </motion.div>
      </div>

    </div>
  );
}

// ============================================================================
// POPPY ARCHITECTURAL SKILL DOSSIER (High-Stiffness Spring, Snappy Pop-In)
// Zero Collision, Instant 100ms Exit, Micro-Staggered Chip Reveal
// ============================================================================
function UnboxedSkillDossier({ category }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 18, rotateX: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -14, rotateX: -6, transition: { duration: 0.12, ease: "easeOut" } }}
      transition={{
        type: "spring",
        stiffness: 460,
        damping: 25,
        mass: 0.75,
      }}
      style={{ transformPerspective: 1200 }}
      className="relative w-full max-w-3xl select-none"
    >
      {/* 1. Header Index (Clean borderless typography, no light-orange badge box) */}
      <motion.div 
        initial={{ opacity: 0, y: -8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 22, delay: 0.02 }}
        className="flex items-center pb-2.5 border-b border-white/10 mb-3"
      >
        <span className="font-mono text-xs font-bold tracking-[0.22em] text-accent-warm">
          {category.indexLabel}
        </span>
      </motion.div>

      {/* 2. Main Title & Resume-Grounded Architectural Overview */}
      <motion.div 
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 460, damping: 22, delay: 0.04 }}
        className="mb-4"
      >
        <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
          {category.title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-300 font-light mt-1.5 leading-relaxed max-w-3xl">
          {category.tagline}
        </p>
      </motion.div>

      {/* 3. Balanced 2-Column Architectural Layout (Zero Awkward Voids) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 my-2 items-start">
        
        {/* LEFT COLUMN: Stack, Runtimes & Architectural Capabilities (5 cols) */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* Core Runtimes & Languages */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 450, damping: 22, delay: 0.06 }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-warm" />
              <span className="font-sans text-[0.68rem] font-bold tracking-wider uppercase text-gray-400">
                Languages & Core Runtimes
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {category.languages.map((item, idx) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.07 + idx * 0.02 }}
                  whileHover={{ scale: 1.08 }}
                  className="px-2.5 py-1 text-xs font-sans font-medium rounded-lg bg-white/[0.04] border border-white/10 text-gray-200 hover:border-accent-warm/40 hover:text-white transition-colors cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Frameworks & Production Engines (Clean executive obsidian chips, no light-orange tint boxes) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 450, damping: 22, delay: 0.10 }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-warm shadow-[0_0_6px_#ff7a45]" />
              <span className="font-sans text-[0.68rem] font-bold tracking-wider uppercase text-accent-warm">
                Frameworks & Production Engines
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {category.frameworks.map((item, idx) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.11 + idx * 0.02 }}
                  whileHover={{ scale: 1.08 }}
                  className="px-2.5 py-1 text-xs font-sans font-semibold rounded-lg bg-white/[0.05] border border-white/12 text-white hover:border-white/30 hover:bg-white/[0.09] transition-colors cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Architectural Patterns */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 450, damping: 22, delay: 0.14 }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-warm" />
              <span className="font-sans text-[0.68rem] font-bold tracking-wider uppercase text-gray-400">
                Architectural Patterns
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {category.systems.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-0.5 text-[0.7rem] font-mono font-medium rounded-md bg-white/[0.02] border border-white/5 text-gray-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Shipped Projects (7 cols) */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex items-center mb-1">
            <span className="font-sans text-[0.68rem] font-bold tracking-wider uppercase text-gray-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-warm" />
              <span>Applied In</span>
            </span>
          </div>

          <div className="space-y-2">
            {category.highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 460, damping: 22, delay: 0.12 + i * 0.04 }}
                whileHover={{ scale: 1.02 }}
                className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-accent-warm/40 transition-colors duration-200 group"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <a
                    href={h.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-xs text-white hover:text-accent-warm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span className="group-hover:underline underline-offset-4">{h.project}</span>
                    <ExternalLink className="w-3 h-3 text-accent-warm opacity-80 group-hover:opacity-100 transition-opacity" />
                  </a>

                  <div className="flex items-center gap-1">
                    {h.tags?.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded text-[0.62rem] font-mono bg-white/[0.04] text-gray-400 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  {h.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}

// ============================================================================
// MAIN EXPORTED ARSENAL SECTION
// ============================================================================
export default function Skills() {
  const containerRef = useRef(null);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const currentIdxRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 28,
    mass: 0.32,
    restDelta: 0.0005,
  });

  // Hysteresis deadband: prevents jitter near boundary thresholds and locks each station firmly
  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (v) => {
      const cur = currentIdxRef.current;
      let nextIdx = cur;

      if (cur === 0) {
        if (v >= 0.20) nextIdx = 1;
      } else if (cur === 1) {
        if (v <= 0.14) nextIdx = 0;
        else if (v >= 0.53) nextIdx = 2;
      } else if (cur === 2) {
        if (v <= 0.47) nextIdx = 1;
        else if (v >= 0.86) nextIdx = 3;
      } else if (cur === 3) {
        if (v <= 0.80) nextIdx = 2;
      }

      if (nextIdx !== cur) {
        currentIdxRef.current = nextIdx;
        setActiveCategoryIdx(nextIdx);
      }
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Click handler to smooth-scroll straight into the station
  const scrollToCategory = (targetIndex) => {
    if (!containerRef.current) return;
    currentIdxRef.current = targetIndex;
    setActiveCategoryIdx(targetIndex);

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const scrollTop = window.scrollY + rect.top;
    const scrollHeight = container.offsetHeight - window.innerHeight;
    const targets = [0.06, 0.35, 0.68, 0.96];
    window.scrollTo({
      top: scrollTop + scrollHeight * targets[targetIndex],
      behavior: "smooth",
    });
  };

  // Continuous, silky smooth rotor rotation matching the 4 stations + 3D perspective pitch
  const dialRotation = useTransform(
    smoothProgress,
    [0.0, 0.33, 0.66, 1.0],
    [0, -90, -180, -270]
  );
  const wheelRotateY = useTransform(smoothProgress, [0, 0.5, 1], [-12, 4, -10]);
  const wheelRotateX = useTransform(smoothProgress, [0, 0.5, 1], [10, 0, -10]);

  const headingY = useTransform(smoothProgress, [0, 0.15], ["0.5rem", "0rem"]);

  // Gemini-inspired multi-color dark aurora palette morphing smoothly as the Chronometer spins
  const bgOpacity = useTransform(smoothProgress, [0, 0.08, 0.92, 1.0], [0, 1, 1, 0]);
  const bgColor = useTransform(
    smoothProgress,
    [0, 0.33, 0.66, 1],
    ["#090505", "#05070e", "#09050d", "#050a09"]
  );

  // Primary, Secondary & Accent aurora streams (Coral Ember -> Gemini Cobalt -> Violet Rose -> Teal Emerald -> Solar Amber)
  const auroraColorA = useTransform(
    smoothProgress,
    [0, 0.28, 0.58, 0.85, 1],
    ["#ff6b2b", "#4f46e5", "#9333ea", "#0d9488", "#ff7a45"]
  );
  const auroraColorB = useTransform(
    smoothProgress,
    [0, 0.28, 0.58, 0.85, 1],
    ["#f59e0b", "#06b6d4", "#ec4899", "#3b82f6", "#fbbf24"]
  );
  const auroraColorC = useTransform(
    smoothProgress,
    [0, 0.33, 0.66, 1],
    ["#ea580c", "#6366f1", "#c026d3", "#10b981"]
  );

  // Active Glow Colors for Headline Dot & Reticle synchronized smoothly with spin
  const activeColor = useTransform(
    smoothProgress,
    [0, 0.33, 0.66, 1],
    ["#ff7a45", "#60a5fa", "#c084fc", "#2dd4bf"]
  );
  const activeShadow = useTransform(
    smoothProgress,
    [0, 0.33, 0.66, 1],
    [
      "0px 0px 26px rgba(255,122,69,0.7)",
      "0px 0px 26px rgba(96,165,250,0.7)",
      "0px 0px 26px rgba(192,132,252,0.7)",
      "0px 0px 26px rgba(45,212,191,0.7)",
    ]
  );

  // Orbiting ambient aurora motion across scroll range
  const orb1Y = useTransform(smoothProgress, [0, 1], ["-12vh", "68vh"]);
  const orb2Y = useTransform(smoothProgress, [0, 1], ["68vh", "-14vh"]);
  const orb1X = useTransform(smoothProgress, [0, 1], ["-8vw", "52vw"]);
  const orb2X = useTransform(smoothProgress, [0, 1], ["72vw", "14vw"]);
  const haloRotate = useTransform(smoothProgress, [0, 1], [0, 180]);

  const activeCategory = ARSENAL_CATEGORIES[activeCategoryIdx] || ARSENAL_CATEGORIES[0];

  return (
    <section
      ref={containerRef}
      id="skills"
      aria-label="Engineering Arsenal and Verified Technical Skills"
      className="relative h-[340vh] w-full z-10 bg-[#080505]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-start pt-16 sm:pt-20 lg:pt-8 pb-4 px-4 sm:px-10 lg:px-16">
        
        {/* 1. Gemini Multi-Color Fluid Aurora Background */}
        <motion.div
          style={{ opacity: bgOpacity, backgroundColor: bgColor }}
          className="absolute inset-0 z-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)]"
        >
          {/* Rotating Conic Gemini Aurora Core (GPU radial gradient mask avoids blur-[160px] composite cost) */}
          <motion.div
            style={{ rotate: haloRotate, willChange: "transform" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[82vw] h-[82vw] max-w-[960px] max-h-[960px] rounded-full opacity-20 mix-blend-screen [mask-image:radial-gradient(circle,black_18%,transparent_68%)]"
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #ff6b2b, #4f46e5, #06b6d4, #a855f7, #ec4899, #10b981, #fbbf24, #ff6b2b)",
              }}
            />
          </motion.div>

          {/* Primary Chromatic Nebula Orb */}
          <motion.div
            style={{ y: orb1Y, x: orb1X, backgroundColor: auroraColorA, willChange: "transform" }}
            className="absolute w-[56vw] h-[56vw] rounded-full opacity-28 mix-blend-screen [mask-image:radial-gradient(circle,black_12%,transparent_66%)]"
          />
          {/* Secondary Chromatic Counter-Orb */}
          <motion.div
            style={{ y: orb2Y, x: orb2X, backgroundColor: auroraColorB, willChange: "transform" }}
            className="absolute w-[60vw] h-[60vw] rounded-full opacity-24 mix-blend-screen [mask-image:radial-gradient(circle,black_12%,transparent_66%)]"
          />
          {/* Atmospheric Veil Highlight Behind Right Dossier */}
          <motion.div
            style={{ backgroundColor: auroraColorC }}
            className="absolute right-[4%] bottom-[8%] w-[48vw] h-[48vw] rounded-full opacity-16 mix-blend-screen [mask-image:radial-gradient(circle,black_10%,transparent_66%)]"
          />
        </motion.div>

        {/* 2. Mobile / Tablet Heading (Centered safely below floating top Navbar) */}
        <motion.div
          style={{ y: headingY }}
          className="lg:hidden relative z-40 shrink-0 flex flex-col items-center justify-center w-full text-center mb-1 sm:mb-2 pointer-events-none"
        >
          <SequentialHeading
            text="Arsenal."
            scrollYProgress={smoothProgress}
            activeColor={activeColor}
            className="justify-center"
          />
        </motion.div>

        {/* 3. Main Stage: Left Chronometer Dial & Right Dossier (Desktop Arsenal Heading in marked space above 01//04) */}
        <div className="relative flex-1 min-h-0 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-start lg:justify-center gap-2 sm:gap-5 lg:gap-14 xl:gap-20 z-20 lg:pt-10">
          
          {/* LEFT SIDE: Aerospace 3D Tilt HUD Chronometer Dial */}
          <motion.div
            style={{
              rotateX: wheelRotateX,
              rotateY: wheelRotateY,
              transformPerspective: 1200,
              willChange: "transform",
            }}
            className="shrink-0"
          >
            <TiltSpotlightCard
              maxTilt={6}
              glowRadius={280}
              className="shrink-0 flex items-center justify-center relative w-[340px] sm:w-[390px] lg:w-[410px] scale-[0.58] sm:scale-[0.82] lg:scale-100 -my-12 sm:-my-4 lg:my-0 rounded-full"
            >
              <KineticChronometerWheel
                dialRotation={dialRotation}
                activeIndex={activeCategoryIdx}
                activeColor={activeColor}
                activeShadow={activeShadow}
                onSelectCategory={scrollToCategory}
              />
            </TiltSpotlightCard>
          </motion.div>

          {/* RIGHT SIDE: Desktop Heading tucked into marked area right above Dossier */}
          <div className="flex-1 w-full min-w-0 min-h-0 lg:h-full relative flex flex-col items-center lg:items-start justify-start lg:justify-center overflow-y-auto lg:overflow-visible pb-6 lg:pb-0">
            <motion.div
              style={{ y: headingY }}
              className="hidden lg:block mb-4 pointer-events-none"
            >
              <SequentialHeading
                text="Arsenal."
                scrollYProgress={smoothProgress}
                activeColor={activeColor}
                className="justify-start"
              />
            </motion.div>

            <AnimatePresence mode="wait">
              <UnboxedSkillDossier
                key={activeCategory.id}
                category={activeCategory}
              />
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
