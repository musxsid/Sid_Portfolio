import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ExternalLink,
  Star,
  GitFork,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Images,
  Layers,
  Code2,
  X,
} from "lucide-react";
import ProjectBackgroundCanvas from "./ProjectBackgroundCanvas";
import { portfolioApi } from "../services/api";

function GitHubIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const FILTER_TABS = [
  { id: "all", label: "All Work" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "Applied AI" },
  { id: "backend", label: "Backend & Systems" },
];

const SHOWCASE_ORDER = [
  ["git in bits", "git-in-bits", "gitinbits", "gibs"],
  ["omnistay", "omni-stay"],
  ["triage"],
  ["simply audio", "simply-audio", "simplyaudio"],
];

function getShowcaseRank(project) {
  const haystack = `${project.id || ""} ${project.title || ""}`.toLowerCase();
  for (let i = 0; i < SHOWCASE_ORDER.length; i++) {
    if (SHOWCASE_ORDER[i].some((term) => haystack.includes(term))) {
      return i;
    }
  }
  return Infinity;
}

function classifyProject(project) {
  const haystack = [
    project.id,
    project.title,
    project.tagline,
    ...(project.techStack || []),
  ]
    .join(" ")
    .toLowerCase();

  const categories = new Set(["all"]);
  if (
    haystack.includes("ollama") ||
    haystack.includes("llama") ||
    haystack.includes("groq") ||
    haystack.includes("spring ai") ||
    haystack.includes("vector")
  ) {
    categories.add("ai");
  }
  if (
    (project.images && project.images.length > 0) ||
    haystack.includes("react") ||
    haystack.includes(".net core")
  ) {
    categories.add("fullstack");
  }
  if (
    haystack.includes("spring boot") ||
    haystack.includes("rabbitmq") ||
    haystack.includes("keycloak") ||
    haystack.includes("postgres") ||
    haystack.includes("go") ||
    haystack.includes("kotlin") ||
    haystack.includes("docker") ||
    haystack.includes("algorithms") ||
    haystack.includes("fastapi") ||
    categories.size === 1
  ) {
    categories.add("backend");
  }
  return categories;
}

function ProjectCarousel({ images, title, onOpenLightbox, embedded = false, onIndexChange }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [title, images]);

  useEffect(() => {
    onIndexChange?.(currentIndex);
  }, [currentIndex, onIndexChange]);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images]);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className={
        embedded
          ? "relative flex flex-col justify-between bg-[#070404] overflow-hidden group/media"
          : "relative h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[370px] flex flex-col justify-between bg-gradient-to-b from-[#0b0706] to-[#050404] overflow-hidden group/media rounded-2xl border border-white/12 hover:border-accent-warm/45 shadow-[0_22px_55px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_26px_65px_rgba(0,0,0,0.88),0_0_32px_rgba(255,107,43,0.16)] transition-all duration-300"
      }
    >
      {/* Subtle diagonal ember sheen sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/media:opacity-100 transition-opacity duration-500 z-10"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(255,107,43,0.12) 0%, transparent 70%)",
        }}
      />
      {!embedded && (
        <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-accent-warm/50 to-transparent pointer-events-none z-20" />
      )}

      <div
        onClick={() => onOpenLightbox(images, currentIndex, title)}
        className={`relative flex-grow flex items-center justify-center cursor-zoom-in overflow-hidden ${
          embedded ? "p-2 sm:p-3 min-h-[250px] sm:min-h-[340px] lg:min-h-[380px]" : "p-2.5 sm:p-4"
        }`}
        style={{ perspective: 1000 }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={`${title}-${currentIndex}`}
            src={images[currentIndex]}
            alt={`${title} preview ${currentIndex + 1}`}
            initial={{ opacity: 0, scale: 0.95, rotateY: 5 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 1.02, rotateY: -5 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full h-full object-contain rounded-lg shadow-2xl ${
              embedded ? "max-h-[250px] sm:max-h-[330px] lg:max-h-[370px]" : "max-h-[220px] sm:max-h-[290px] lg:max-h-[330px] rounded-xl"
            }`}
          />
        </AnimatePresence>

        {/* Fullscreen Inspect Trigger */}
        {!embedded && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox(images, currentIndex, title);
            }}
            className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center rounded-lg bg-[#0d0908]/90 hover:bg-accent-warm text-gray-200 hover:text-white border border-white/15 hover:border-accent-warm shadow-[0_6px_18px_rgba(0,0,0,0.68)] hover:shadow-[0_0_16px_rgba(255,107,43,0.45)] transition-all duration-200 backdrop-blur-md cursor-pointer"
            aria-label={`Inspect ${title} fullscreen`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-[#0d0908]/90 hover:bg-accent-warm text-white border border-white/20 hover:border-accent-warm shadow-[0_8px_22px_rgba(0,0,0,0.72)] hover:shadow-[0_0_18px_rgba(255,107,43,0.5)] hover:scale-105 active:scale-95 transition-all duration-200 backdrop-blur-md cursor-pointer"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-[#0d0908]/90 hover:bg-accent-warm text-white border border-white/20 hover:border-accent-warm shadow-[0_8px_22px_rgba(0,0,0,0.72)] hover:shadow-[0_0_18px_rgba(255,107,43,0.5)] hover:scale-105 active:scale-95 transition-all duration-200 backdrop-blur-md cursor-pointer"
              aria-label="Next screenshot"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="relative z-20 px-4 py-2 border-t border-white/[0.07] bg-black/55 flex items-center justify-between gap-2">
          <div className="flex items-center gap-[3px] sm:gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-w-0 py-0.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                  onIndexChange?.(idx);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer shrink-0 ${
                  idx === currentIndex
                    ? "w-4 sm:w-5 bg-accent-warm shadow-[0_0_8px_#ff7a45]"
                    : "w-1.5 bg-white/25 hover:bg-white/55"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
          <div className="flex items-center shrink-0">
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[0.7rem] font-mono text-gray-300 tabular-nums min-w-[3.2rem] text-center">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function ArchitectureStageVisual({ project }) {
  const title = project.title || project.name;
  const stack = project.techStack || [];

  return (
    <div className="h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[360px] flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-white/[0.04] via-[#090605] to-black border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5 text-xs text-gray-300 font-medium">
          <Layers className="w-4 h-4 text-accent-warm" />
          <span>System Overview</span>
        </div>
        <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-warm" />
          {project.language || "Systems"}
        </span>
      </div>

      <div className="my-auto py-5 space-y-4">
        <div>
          <p className="text-[0.68rem] font-mono uppercase tracking-[0.2em] text-gray-400 mb-2">
            Repository Scope
          </p>
          <p className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
            {project.tagline || title}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
            <span className="text-[0.65rem] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5 mb-1">
              <Code2 className="w-3.5 h-3.5 text-accent-warm" /> Primary Stack
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white">
              {stack.slice(0, 3).join(" · ") || project.language || "Modular Architecture"}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
            <span className="text-[0.65rem] font-mono uppercase tracking-wider text-gray-400 block mb-1">
              Repository Activity
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white tabular-nums">
              {project.stars || 0} Stars · {project.forks || 0} Forks
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-white/10 font-mono">
        <span>musxsid/{project.name || project.id}</span>
        {project.updatedAt && (
          <span>Updated {new Date(project.updatedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
        )}
      </div>
    </div>
  );
}

function WheelBrowserCard({
  project,
  index,
  totalCount,
  smoothProgress,
  isActive,
  onOpenLightbox,
}) {
  const [browserSlideIdx, setBrowserSlideIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const title = project.title || project.name;
  const domainLabel = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `github.com/musxsid/${project.name || project.id}`;

  const span = 1 / Math.max(1, totalCount);
  const start = index * span;
  const end = (index + 1) * span;
  const isFirst = index === 0;
  const isLast = index === totalCount - 1;

  // Wheel / orbital arc trajectory for the 3D Browser Window ONLY:
  // Enters growing (0.84 -> 1) along bottom-left curve, exits shrinking (1 -> 0.84) along top-left curve!
  const inStart = isFirst ? 0 : Math.max(0, start - span * 0.16);
  const settleIn = isFirst ? 0.01 : start + span * 0.24;
  const settleOut = isLast ? 0.96 : end - span * 0.24;
  const outEnd = isLast ? 1.0 : Math.min(1, end + span * 0.16);

  const midIn = (inStart + settleIn) * 0.5;
  const midOut = (settleOut + outEnd) * 0.5;

  const x = useTransform(
    smoothProgress,
    [inStart, midIn, settleIn, settleOut, midOut, outEnd],
    [isFirst ? 0 : -150, isFirst ? 0 : -45, 0, 0, isLast ? 0 : -75, isLast ? 0 : -200]
  );
  const y = useTransform(
    smoothProgress,
    [inStart, midIn, settleIn, settleOut, midOut, outEnd],
    [isFirst ? 0 : 210, isFirst ? 0 : 105, 0, 0, isLast ? 0 : -105, isLast ? 0 : -210]
  );
  const scale = useTransform(
    smoothProgress,
    [inStart, settleIn, settleOut, outEnd],
    [isFirst ? 1 : 0.84, 1, 1, isLast ? 1 : 0.84]
  );
  const rotateZ = useTransform(
    smoothProgress,
    [inStart, settleIn, settleOut, outEnd],
    [isFirst ? 0 : -12, 0, 0, isLast ? 0 : -12]
  );
  const opacity = useTransform(
    smoothProgress,
    [inStart, settleIn, settleOut, outEnd],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]
  );

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        rotateZ,
        opacity,
        willChange: "transform, opacity",
        pointerEvents: isActive ? "auto" : "none",
      }}
      className="absolute inset-x-0"
    >
      <motion.div
        onMouseEnter={() => isActive && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={false}
        animate={
          isHovered && isActive
            ? { rotateY: 0, rotateX: 0, scale: 1.015 }
            : { rotateY: -10, rotateX: 2.2, scale: 1 }
        }
        transition={{ type: "spring", stiffness: 260, damping: 26, mass: 0.55 }}
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        className="rounded-2xl border border-white/15 hover:border-accent-warm/45 bg-[#0b0706] shadow-[0_32px_90px_rgba(0,0,0,0.88),0_0_50px_rgba(255,107,43,0.08)] hover:shadow-[0_36px_95px_rgba(0,0,0,0.92),0_0_40px_rgba(255,107,43,0.18)] overflow-hidden transition-colors duration-300"
      >
        {/* Browser Window Chrome Top Bar */}
        <div className="px-4 py-2.5 bg-[#120b09] border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-accent-warm/70" />
          </div>

          <span className="font-mono text-[0.68rem] text-gray-400 truncate">
            {domainLabel}
          </span>

          <button
            type="button"
            onClick={() => onOpenLightbox(project.images, browserSlideIdx, title)}
            className="p-1.5 rounded-md bg-white/[0.06] hover:bg-accent-warm text-gray-300 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label={`Inspect ${title} fullscreen`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {project.images?.length > 0 ? (
          <ProjectCarousel
            images={project.images}
            title={title}
            embedded
            onIndexChange={setBrowserSlideIdx}
            onOpenLightbox={onOpenLightbox}
          />
        ) : (
          <div className="p-4 sm:p-5 bg-[#070404]">
            <ArchitectureStageVisual project={project} />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function EditorialBrowserStage({
  projects,
  activeIdx,
  smoothProgress,
  nextTitle,
  onSelectIndex,
  onPrevProject,
  onNextProject,
  onOpenLightbox,
}) {
  const totalCount = projects.length;
  const activeProject = projects[activeIdx] || projects[0];
  const title = activeProject.title || activeProject.name;
  const eyebrow = [activeProject.language, activeProject.stars ? `${activeProject.stars} stars` : null]
    .filter(Boolean)
    .join("  /  ");

  return (
    <div className="relative mb-6 sm:mb-8">
      {/* Subtle Faint Giant Background Watermark Typography ("Projects") */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden z-0"
      >
        <span className="font-display text-[7.5rem] sm:text-[13rem] lg:text-[16.5rem] font-black tracking-tighter text-white/[0.025] leading-none whitespace-nowrap">
          Projects
        </span>
      </div>

      {/* 2-Column Editorial Stage: In-Place Smooth Text (Left) + Spinning Wheel Browser Cards (Right) */}
      <div className="relative z-10 min-h-[500px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-4">
        {/* LEFT COLUMN: Fixed-Place Smooth Editorial Text Crossfade */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id || title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {eyebrow && (
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-accent-warm font-semibold mb-3">
                  {eyebrow}
                </p>
              )}

              <h3 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-black text-white tracking-tight leading-[1.03] mb-4">
                {title}
              </h3>

              <p className="border-l-2 border-accent-warm pl-3.5 py-0.5 text-amber-200/90 text-sm sm:text-[0.95rem] font-medium leading-snug mb-5">
                {activeProject.tagline}
              </p>

              <p className="text-sm sm:text-[0.95rem] text-gray-300 font-light leading-relaxed mb-6">
                {activeProject.description}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-gray-400 mb-7">
                {activeProject.techStack?.map((tech) => (
                  <span key={tech} className="hover:text-accent-warm transition-colors">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center flex-wrap gap-5">
                {activeProject.images?.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(activeProject.images, 0, title)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-warm hover:bg-[#ff7a45] text-[#080504] font-bold text-xs sm:text-sm transition-all shadow-[0_0_28px_rgba(255,107,43,0.4)] hover:shadow-[0_0_40px_rgba(255,107,43,0.65)] hover:scale-[1.03] active:scale-95 cursor-pointer"
                  >
                    <span>Explore gallery ({activeProject.images.length})</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}

                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-200 hover:text-accent-warm transition-colors cursor-pointer"
                  >
                    <span>GitHub repo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-300 hover:text-accent-warm transition-colors cursor-pointer"
                  >
                    <span>Live project</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: Wheel-Spinning Curved Trajectory 3D Browser Windows */}
        <div
          className="lg:col-span-7 relative min-h-[340px] sm:min-h-[430px] lg:min-h-[470px] flex items-center"
          style={{ perspective: 1500 }}
        >
          {projects.map((proj, i) => (
            <WheelBrowserCard
              key={proj.id || proj.name || i}
              project={proj}
              index={i}
              totalCount={totalCount}
              smoothProgress={smoothProgress}
              isActive={i === activeIdx}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>

      {/* Bottom Stage Controls: Next Project Pill + Editorial Slide Dots */}
      {totalCount > 1 && (
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={onNextProject}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/12 hover:border-accent-warm/45 text-xs font-mono text-gray-300 hover:text-white transition-all cursor-pointer"
          >
            <span className="text-accent-warm">Next:</span>
            <span className="font-semibold text-white">{nextTitle}</span>
            <ChevronRight className="w-3.5 h-3.5 text-accent-warm" />
          </button>

          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onPrevProject}
              aria-label="Previous showcase project"
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white/[0.05] hover:bg-accent-warm text-gray-300 hover:text-white border border-white/12 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalCount }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onSelectIndex(i)}
                  aria-label={`Showcase project ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIdx
                      ? "w-7 bg-accent-warm shadow-[0_0_10px_#ff6b2b]"
                      : "w-1.5 bg-white/25 hover:bg-white/55"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={onNextProject}
              aria-label="Next showcase project"
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white/[0.05] hover:bg-accent-warm text-gray-300 hover:text-white border border-white/12 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function VerticalArchiveRow({ project, index, isStaged, onSelectStage, onOpenLightbox }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 28, mass: 0.32 });
  const rowRotateX = useTransform(smooth, [0, 0.35, 0.7, 1], [12, 0, 0, -6]);
  const rowScale = useTransform(smooth, [0, 0.35, 0.7, 1], [0.97, 1, 1, 0.98]);

  const title = project.title || project.name;

  return (
    <div ref={rowRef} style={{ perspective: 1200 }}>
      <motion.div
        style={{ rotateX: rowRotateX, scale: rowScale }}
        whileHover={{ x: 8 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={() => onSelectStage(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectStage(project);
          }
        }}
        className={`group py-4.5 px-3 sm:px-6 transition-all duration-300 relative border-l-2 cursor-pointer overflow-hidden ${
          isStaged
            ? "bg-gradient-to-r from-accent-warm/10 via-white/[0.04] to-transparent border-accent-warm"
            : "border-transparent hover:border-accent-warm hover:bg-gradient-to-r hover:from-accent-warm/[0.08] hover:via-white/[0.03] hover:to-transparent"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Left Column: Index, Title, Language & Tagline */}
          <div className="lg:col-span-5 flex items-start gap-3.5 min-w-0">
            <span
              className={`font-display text-xs sm:text-sm font-bold w-7 shrink-0 pt-0.5 tabular-nums transition-colors ${
                isStaged ? "text-accent-warm" : "text-gray-500 group-hover:text-accent-warm"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5 flex-wrap mb-1">
                <h4
                  className={`text-base font-bold tracking-tight transition-colors truncate ${
                    isStaged ? "text-accent-warm" : "text-white group-hover:text-accent-warm"
                  }`}
                >
                  {title}
                </h4>

                {/* Unboxed clean language label matching dark editorial theme */}
                <span className="text-xs font-medium text-gray-400 flex items-center gap-1.5 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-warm shadow-[0_0_6px_#ff7a45]" />
                  <span>{project.language || "Code"}</span>
                </span>
              </div>

              <p className="text-xs text-gray-400 font-light truncate">
                {project.tagline || project.description}
              </p>
            </div>
          </div>

          {/* Middle Column: Aligned Tech Stack Chips */}
          <div className="hidden lg:flex lg:col-span-4 items-center gap-1.5 overflow-hidden">
            {project.techStack?.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-[0.72rem] font-sans font-medium text-gray-300 bg-white/[0.04] rounded-full border border-white/10 shrink-0 group-hover:border-white/25 group-hover:text-white transition-colors"
              >
                {tech}
              </span>
            ))}
            {project.techStack?.length > 3 && (
              <span className="text-[0.7rem] text-gray-400 font-sans font-semibold px-2 py-0.5 bg-white/[0.03] rounded-full border border-white/5 shrink-0">
                +{project.techStack.length - 3}
              </span>
            )}
          </div>

          {/* Right Column: Stars, Forks, Stage State, Preview & GitHub Source */}
          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3.5 shrink-0 pt-2 lg:pt-0">
            <div className="flex items-center gap-3 text-xs text-gray-400 font-sans font-medium tabular-nums">
              {project.stars > 0 && (
                <span className="flex items-center gap-1 text-amber-300">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {project.stars}
                </span>
              )}
              <span className="flex items-center gap-1">
                <GitFork className="w-3.5 h-3.5" />
                {project.forks || 0}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {project.images?.length > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenLightbox(project.images, 0, title);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.14] border border-white/12 hover:border-white/30 text-gray-200 hover:text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <Images className="w-3.5 h-3.5 text-accent-warm" />
                  <span>Preview</span>
                </button>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-accent-warm transition-all border border-white/10 hover:border-white/30 cursor-pointer"
                  aria-label={`Open ${title} live app`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition-all border border-white/10 hover:border-white/30 cursor-pointer hover:scale-105 active:scale-95"
                  aria-label={`Open ${title} on GitHub`}
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState(0);
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [stagedProject, setStagedProject] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const archiveRef = useRef(null);
  const showcaseTrackRef = useRef(null);

  const { scrollYProgress: showcaseProgress } = useScroll({
    target: showcaseTrackRef,
    offset: ["start start", "end end"],
  });
  const smoothShowcaseProgress = useSpring(showcaseProgress, {
    stiffness: 185,
    damping: 28,
    mass: 0.32,
  });

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  useEffect(() => {
    let isMounted = true;
    portfolioApi.getGitHubProjects().then((data) => {
      if (isMounted && Array.isArray(data)) {
        const sorted = [...data].sort((a, b) => {
          const aRank = getShowcaseRank(a);
          const bRank = getShowcaseRank(b);
          if (aRank !== bRank) return aRank - bRank;
          const aHas = a.images && a.images.length > 0;
          const bHas = b.images && b.images.length > 0;
          if (aHas && !bHas) return -1;
          if (!aHas && bHas) return 1;
          return 0;
        });
        setProjects(sorted);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((proj) => classifyProject(proj).has(activeFilter));
  }, [projects, activeFilter]);

  const showcaseProjects = useMemo(() => filteredProjects.slice(0, 4), [filteredProjects]);
  const stageProjects = useMemo(() => {
    if (!stagedProject) return showcaseProjects;
    const alreadyIn = showcaseProjects.some((p) => p.id === stagedProject.id);
    return alreadyIn ? showcaseProjects : [stagedProject, ...showcaseProjects];
  }, [stagedProject, showcaseProjects]);
  const showcaseIds = useMemo(
    () => new Set(showcaseProjects.map((p) => p.id)),
    [showcaseProjects]
  );
  const archiveProjects = useMemo(
    () => filteredProjects.filter((p) => !showcaseIds.has(p.id)),
    [filteredProjects, showcaseIds]
  );
  const visibleArchive = showAllArchive ? archiveProjects : archiveProjects.slice(0, 5);

  useEffect(() => {
    return showcaseProgress.on("change", (v) => {
      if (!stageProjects.length) return;
      const clamped = Math.max(0, Math.min(0.999, v));
      const idx = Math.floor(clamped * stageProjects.length);
      setActiveShowcaseIdx(idx);
    });
  }, [showcaseProgress, stageProjects.length]);

  const jumpToShowcase = useCallback((idx, countOverride) => {
    const total = countOverride ?? stageProjects.length;
    if (!showcaseTrackRef.current || !total) return;
    const rect = showcaseTrackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, showcaseTrackRef.current.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.45) / total;
    const targetY = trackTop + scrollable * Math.min(0.96, Math.max(0, targetProgress));

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, {
        duration: 0.9,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, [stageProjects.length]);

  const handleSelectStage = (project) => {
    const existingIdx = showcaseProjects.findIndex((p) => p.id === project.id);
    const targetIdx = existingIdx >= 0 ? existingIdx : 0;
    const nextTotal = existingIdx >= 0 ? showcaseProjects.length : showcaseProjects.length + 1;

    setStagedProject(project);
    setActiveShowcaseIdx(targetIdx);

    requestAnimationFrame(() => {
      setTimeout(() => {
        jumpToShowcase(targetIdx, nextTotal);
      }, 80);
    });
  };

  // Allow external launchers (e.g. SidOS Laptop Workstation) to open any repo smoothly
  useEffect(() => {
    const onExternalStage = (event) => {
      const query = String(event?.detail || "").toLowerCase().trim();
      if (!query || !projects.length) return;
      const match =
        projects.find(
          (p) =>
            p.id?.toLowerCase() === query ||
            p.name?.toLowerCase() === query ||
            p.title?.toLowerCase().includes(query)
        ) || projects[0];
      if (!match) return;

      setActiveFilter("all");
      setShowAllArchive(true);
      setStagedProject(match);

      const allShowcase = projects.slice(0, 4);
      const existingIdx = allShowcase.findIndex((p) => p.id === match.id);
      const targetIdx = existingIdx >= 0 ? existingIdx : 0;
      const nextTotal = existingIdx >= 0 ? allShowcase.length : allShowcase.length + 1;
      setActiveShowcaseIdx(targetIdx);

      setTimeout(() => {
        jumpToShowcase(targetIdx, nextTotal);
      }, 140);
    };

    window.addEventListener("sid:stage-project", onExternalStage);
    return () => window.removeEventListener("sid:stage-project", onExternalStage);
  }, [projects, jumpToShowcase]);

  return (
    <section
      id="projects"
      aria-label="Selected Engineering Work"
      className="relative pt-6 pb-24 md:pt-8 md:pb-32 w-full z-10 bg-[#080505] overflow-x-clip"
    >
      <div className="absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_8%,black_92%,transparent_100%)] z-0">
        <div className="sticky top-0 w-full h-screen">
          <ProjectBackgroundCanvas />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[75vw] h-[480px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(255,107,43,0.06) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-16 right-10 w-[45vw] h-[420px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(245,158,11,0.045) 0%, transparent 70%)" }}
      />

      <div className="section-container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* STICKY SCROLL-DRIVEN SELECTED WORK STAGE (Scroll reveals 01 -> 05 + clicked archive preview) */}
        <div
          ref={showcaseTrackRef}
          style={{ height: `${Math.max(1, stageProjects.length) * 85}vh` }}
          className="relative mb-12"
        >
          <div className="sticky top-0 min-h-[100dvh] flex flex-col justify-center py-20 sm:py-24">
            {/* Top Editorial Bar ("01 / SELECTED WORK" + Filters + "All projects ↗") */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/[0.07]">
              <div className="flex items-center gap-3">
                <div className="font-mono text-xs uppercase tracking-[0.22em]">
                  <span className="text-accent-warm font-bold">
                    {String((activeShowcaseIdx % Math.max(1, stageProjects.length)) + 1).padStart(2, "0")}
                  </span>
                  <span className="text-gray-500 mx-2">/</span>
                  <span className="text-gray-300">Selected Work</span>
                </div>

                {stagedProject && (
                  <button
                    type="button"
                    onClick={() => setStagedProject(null)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-warm/15 hover:bg-accent-warm/25 text-accent-warm text-[11px] font-semibold border border-accent-warm/30 transition-colors cursor-pointer"
                  >
                    <span>{stagedProject.title || stagedProject.name}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveFilter(tab.id);
                        setActiveShowcaseIdx(0);
                        setShowAllArchive(false);
                        setStagedProject(null);
                      }}
                      className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-[0.72rem] font-semibold transition-colors cursor-pointer ${
                        isActive ? "text-white" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="selectedWorkFilterPill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-accent-warm shadow-[0_0_16px_rgba(255,107,43,0.45)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAllArchive(true);
                  if (archiveRef.current) {
                    if (window.__lenis) {
                      window.__lenis.scrollTo(archiveRef.current, { offset: -95, duration: 1.0 });
                    } else {
                      archiveRef.current.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-gray-300 hover:text-accent-warm transition-colors cursor-pointer"
              >
                <span>All projects</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* ZONE A: Scroll-Driven Continuous Wheel Trajectory Stage */}
            {stageProjects.length > 0 && (() => {
              const safeIdx = activeShowcaseIdx % stageProjects.length;
              const nextProj = stageProjects[(safeIdx + 1) % stageProjects.length];
              return (
                <EditorialBrowserStage
                  projects={stageProjects}
                  activeIdx={safeIdx}
                  smoothProgress={smoothShowcaseProgress}
                  nextTitle={nextProj?.title || nextProj?.name || ""}
                  onSelectIndex={(i) => jumpToShowcase(i)}
                  onPrevProject={() =>
                    jumpToShowcase((safeIdx - 1 + stageProjects.length) % stageProjects.length)
                  }
                  onNextProject={() => jumpToShowcase((safeIdx + 1) % stageProjects.length)}
                  onOpenLightbox={(imgs, slideIdx, title) =>
                    setLightbox({ images: imgs, index: slideIdx, title })
                  }
                />
              );
            })()}
          </div>
        </div>

        {/* ZONE B: Linear Vertical Index */}
        {archiveProjects.length > 0 && (
          <div ref={archiveRef} className="pt-10 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {showcaseProjects.length > 0 ? "More Systems & Repositories" : "Systems & Repositories"}
                <span className="text-accent-warm">.</span>
              </h3>

              {archiveProjects.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAllArchive((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-gray-200 hover:text-white border border-white/15 hover:border-accent-warm/45 transition-all cursor-pointer self-start sm:self-auto"
                >
                  <span>
                    {showAllArchive ? "Show Less" : `Show All (${archiveProjects.length})`}
                  </span>
                  {showAllArchive ? (
                    <ChevronUp className="w-3.5 h-3.5 text-accent-warm" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-accent-warm" />
                  )}
                </button>
              )}
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10 overflow-hidden">
              {visibleArchive.map((proj, idx) => (
                <VerticalArchiveRow
                  key={`${activeFilter}-${proj.id || idx}`}
                  project={proj}
                  index={idx}
                  isStaged={Boolean(stagedProject && stagedProject.id === proj.id)}
                  onSelectStage={handleSelectStage}
                  onOpenLightbox={(imgs, slideIdx, title) =>
                    setLightbox({ images: imgs, index: slideIdx, title })
                  }
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Glass Screenshot Lightbox */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightbox && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${lightbox.title} screenshot gallery`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightbox(null)}
                className="fixed inset-0 z-[10060] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-6xl flex flex-col items-center gap-4"
                >
                  <div className="w-full flex items-center justify-between text-xs sm:text-sm text-gray-300 px-2">
                    <span className="font-display font-bold text-white">
                      {lightbox.title}{" "}
                      <span className="text-accent-warm font-mono ml-2">
                        {lightbox.index + 1} / {lightbox.images.length}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightbox(null)}
                      className="p-2 rounded-full bg-white/10 hover:bg-accent-warm text-white transition-colors cursor-pointer"
                      aria-label="Close lightbox"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="relative w-full flex items-center justify-center rounded-2xl border border-white/15 bg-black/60 p-2 sm:p-4">
                    <img
                      src={lightbox.images[lightbox.index]}
                      alt={`${lightbox.title} enlarged ${lightbox.index + 1}`}
                      className="max-h-[78dvh] w-auto object-contain rounded-xl"
                    />
                    {lightbox.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox((prev) => ({
                              ...prev,
                              index: (prev.index - 1 + prev.images.length) % prev.images.length,
                            }))
                          }
                          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-accent-warm text-white border border-white/15 cursor-pointer"
                          aria-label="Previous screenshot"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox((prev) => ({
                              ...prev,
                              index: (prev.index + 1) % prev.images.length,
                            }))
                          }
                          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/75 hover:bg-accent-warm text-white border border-white/15 cursor-pointer"
                          aria-label="Next screenshot"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
