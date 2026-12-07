import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { MapPin, FolderGit2, ExternalLink } from "lucide-react";
import CollaborativeCursorReveal from "./CollaborativeCursorReveal";
import portfolioData from "../data.json";

function ExperienceMilestone({ item, scrollYProgress, index, isActive }) {
  const isFirst = index === 0;
  const enterStart = isFirst ? 0.16 : 0.54;
  const enterEnd = isFirst ? 0.28 : 0.66;
  const exitStart = isFirst ? 0.45 : 0.94;
  const exitEnd = isFirst ? 0.54 : 1.0;

  const opacity = useTransform(
    scrollYProgress,
    [enterStart - 0.05, enterEnd, exitStart, exitEnd],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    ["26vh", "2vh", "2vh", "-26vh"]
  );

  const rotateX = useTransform(
    scrollYProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    [12, 0, 0, -10]
  );

  const dotScale = useTransform(
    scrollYProgress,
    [enterStart, enterEnd, exitStart, exitEnd],
    [0.2, 1, 1, 0.2]
  );

  const textShift = useTransform(
    scrollYProgress,
    [enterStart, enterEnd],
    [isFirst ? -24 : 24, 0]
  );

  const alignRightColumn = index % 2 !== 0;

  return (
    <motion.div
      style={{ opacity, y, pointerEvents: "none" }}
      className="absolute inset-0 flex flex-col md:flex-row items-center justify-center w-full max-w-6xl mx-auto px-4 sm:px-6 z-20 pt-16 md:pt-20"
    >
      {/* Glowing Axis Checkpoint Node */}
      <motion.div
        style={{ scale: dotScale }}
        className="absolute left-[22px] md:left-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#090504] border-[3px] border-accent-warm shadow-[0_0_24px_rgba(255,107,43,0.75)] z-30"
      >
        <div className="w-2.5 h-2.5 bg-accent-warm rounded-full" />
      </motion.div>

      {/* Date & Index Anchor (Opposite Side of Timeline on Desktop) */}
      <div
        className={`hidden md:flex flex-col justify-center absolute w-[46%] ${
          alignRightColumn
            ? "left-0 items-end text-right pr-10"
            : "right-0 items-start text-left pl-10"
        }`}
      >
        <CollaborativeCursorReveal
          direction={alignRightColumn ? "left" : "right"}
          secondaryDirection={alignRightColumn ? "top" : "bottom"}
          label={`Date // 0${index + 1}`}
          secondaryLabel="Sync // Timeline"
          theme="amber"
          secondaryTheme="cream"
          delay={0.1}
          duration={4.8}
          trigger={isActive}
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-gray-400 uppercase mb-1.5">
            <span>Role 0{index + 1}</span>
            {item.currentlyDoing && (
              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            )}
          </div>
          <p className="font-mono text-accent-warm font-black tracking-[0.07em] text-xs lg:text-[0.88rem] uppercase whitespace-nowrap drop-shadow-[0_0_14px_rgba(255,107,43,0.35)]">
            {item.period}
          </p>
        </CollaborativeCursorReveal>
      </div>

      {/* Structural Unboxed Experience Content Directly on Stage (Zero Rectangular Card Div!) */}
      <motion.div
        style={{
          rotateX,
          x: textShift,
          transformPerspective: 1200,
          willChange: "transform, opacity",
        }}
        className={`w-full pl-12 sm:pl-14 md:pl-0 md:w-[44%] pointer-events-auto ${
          alignRightColumn ? "md:ml-[54%] md:pl-6" : "md:mr-[54%] md:pr-6"
        }`}
      >
        <CollaborativeCursorReveal
          direction={alignRightColumn ? "right" : "left"}
          secondaryDirection={alignRightColumn ? "bottom" : "top"}
          label={`Role // 0${index + 1}`}
          secondaryLabel="Impact // Build"
          theme={index === 0 ? "ember" : "crimson"}
          secondaryTheme="amber"
          delay={0.22}
          duration={5.0}
          trigger={isActive}
        >
        {/* Mobile Date Line */}
        <div className="flex md:hidden items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-accent-warm font-black whitespace-nowrap mb-1.5">
          <span>0{index + 1}</span>
          <span>/</span>
          <span>{item.period}</span>
        </div>

        {/* Clean Headline & Company Metadata */}
        <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-black text-white tracking-tight leading-[1.12] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
          {item.role}
        </h3>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs sm:text-sm font-medium text-gray-300">
          <span className="text-white font-semibold">{item.company}</span>
          <span className="w-1 h-1 rounded-full bg-accent-warm" />
          <span className="inline-flex items-center gap-1 text-gray-400">
            <MapPin className="w-3.5 h-3.5 text-accent-warm" />
            {item.location}
          </span>
        </div>

        {item.projectName && (
          <a
            href={
              item.projectUrl ||
              (item.projectName.toLowerCase().includes("jobhive")
                ? "https://github.com/musxsid/JobHive"
                : "https://github.com/musxsid")
            }
            target="_blank"
            rel="noopener noreferrer"
            className="group/repo inline-flex items-center gap-1.5 mt-2.5 text-xs font-mono font-bold text-[#ff3b30] hover:text-[#ff6961] transition-colors cursor-pointer"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#ff3b30] group-hover/repo:text-[#ff6961] shrink-0 transition-colors" />
            <span className="underline decoration-[#ff3b30]/40 underline-offset-4 group-hover/repo:decoration-[#ff6961]">
              {item.projectName}
            </span>
            <ExternalLink className="w-3 h-3 shrink-0 opacity-75 group-hover/repo:opacity-100 group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5 transition-all" />
          </a>
        )}

        {/* Glowing Ember Accent Rule */}
        <div className="h-[2px] w-24 bg-gradient-to-r from-accent-warm via-amber-400/60 to-transparent my-4 sm:my-5" />

        {/* Unboxed Interactive Staggered Highlights (Zero Duplicate Paragraph!) */}
        <ul className="space-y-2.5 sm:space-y-3 border-l border-white/15 pl-4">
          {item.highlights?.map((ach, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ x: 6 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.32, delay: i * 0.06 }}
              className="group flex items-start gap-2.5 text-xs sm:text-[0.92rem] text-gray-300 hover:text-white leading-relaxed transition-colors cursor-default"
            >
              <span className="font-mono text-accent-warm mt-0.5 text-xs group-hover:scale-125 transition-transform">
                ▸
              </span>
              <span>{ach}</span>
            </motion.li>
          ))}
        </ul>
        </CollaborativeCursorReveal>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  const containerRef = useRef(null);
  const isSectionInView = useInView(containerRef, { once: false, amount: 0.1 });
  const [experienceData, setExperienceData] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    try {
      const formattedData = portfolioData.experience.map((exp) => ({
        ...exp,
        role: exp.roleTitle,
        period: exp.duration,
        highlights: exp.description
          ? exp.description
              .split("\n")
              .map((h) => h.replace(/^- /, "").trim())
              .filter(Boolean)
          : [],
      }));
      setExperienceData(formattedData);
    } catch (error) {
      console.error("Failed to load experience", error);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    mass: 0.32,
    restDelta: 0.001,
  });

  useEffect(() => {
    return smoothProgress.on("change", (v) => {
      setActiveIndex(v >= 0.5 ? 1 : 0);
    });
  }, [smoothProgress]);

  const jumpToMilestone = (idx) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetProgress = idx === 0 ? 0.34 : 0.78;
    const targetY = sectionTop + scrollable * targetProgress;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, {
        duration: 0.9,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const headingY = useTransform(smoothProgress, [0, 0.15], ["42vh", "7vh"]);
  const headingScale = useTransform(smoothProgress, [0, 0.15], [1.9, 1]);
  const headingOpacity = useTransform(smoothProgress, [0, 0.05], [0, 1]);

  const lineHeight = useTransform(smoothProgress, [0.14, 0.9], ["0%", "84%"]);
  const lineOpacity = useTransform(smoothProgress, [0.14, 0.2], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative h-[290vh] w-full z-10 bg-[#0b0605]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-start">
        {/* Architectural 3D Floor Grid */}
        <div
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_85%,transparent_100%)]"
          style={{ perspective: 900 }}
        >
          <motion.div
            animate={{ y: [0, 40] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            style={{ rotateX: 28, transformOrigin: "50% 50%", willChange: "transform" }}
            className="absolute inset-[-50%] w-[200%] h-[200%] bg-[linear-gradient(to_right,#ffffff09_1px,transparent_1px),linear-gradient(to_bottom,#ffffff09_1px,transparent_1px)] bg-[size:40px_40px]"
          />

          <div
            className="absolute top-1/4 left-1/4 w-[36vw] h-[36vw] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(255,107,43,0.08) 0%, transparent 70%)" }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-[36vw] h-[36vw] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(255,107,43,0.05) 0%, transparent 70%)" }}
          />
        </div>

        {/* Dynamic Heading */}
        <motion.div
          style={{ y: headingY, scale: headingScale, opacity: headingOpacity }}
          className="absolute top-0 z-40 flex items-center justify-center w-full pointer-events-none"
        >
          <h2 className="font-display text-[2.85rem] sm:text-[5rem] md:text-[7rem] font-black tracking-tighter text-white drop-shadow-2xl">
            Experience<span className="text-accent-warm">.</span>
          </h2>
        </motion.div>

        {/* Central Timeline Flame Axis */}
        <motion.div
          style={{ height: lineHeight, opacity: lineOpacity }}
          className="absolute top-[15vh] md:top-[18vh] left-[22px] md:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-accent-warm via-white/25 to-transparent z-10"
        />

        {/* Structural Unboxed Timeline Milestones */}
        {experienceData.map((item, index) => (
          <ExperienceMilestone
            key={item.id}
            item={item}
            scrollYProgress={smoothProgress}
            index={index}
            isActive={isSectionInView && activeIndex === index}
          />
        ))}

        {/* Interactive Milestone Selector Strip (Bottom Center, Unboxed Tabs) */}
        {experienceData.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-6 font-mono text-[0.72rem] uppercase tracking-[0.18em]">
            {experienceData.map((exp, idx) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => jumpToMilestone(idx)}
                className={`pb-1 border-b-2 transition-all cursor-pointer ${
                  activeIndex === idx
                    ? "text-white border-accent-warm font-bold"
                    : "text-gray-500 hover:text-gray-300 border-transparent"
                }`}
              >
                0{idx + 1} • {exp.company.split(" ")[0]}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
