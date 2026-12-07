import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowRight,
  FileText,
  Mail,
  Copy,
  Check,
  MessageSquare,
  User,
  Briefcase,
  FolderGit2,
  GitBranch,
  Cpu,
  Send,
  X,
} from "lucide-react";

const PROFILE_EMAIL = "siddharthshakya2004@gmail.com";
const GITHUB_URL = "https://github.com/musxsid";
const LINKEDIN_URL = "https://www.linkedin.com/in/siddharth-shakyawal/";

export default function CommandPalette({ isOpen, onClose, resumeUrl }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        id: "about",
        label: "About & Engineering Summary",
        category: "Section",
        icon: User,
        run: () => scrollToSection("#about"),
      },
      {
        id: "experience",
        label: "Work Experience Timeline",
        category: "Section",
        icon: Briefcase,
        run: () => scrollToSection("#experience"),
      },
      {
        id: "projects",
        label: "Selected Work & Repositories",
        category: "Section",
        icon: FolderGit2,
        run: () => scrollToSection("#projects"),
      },
      {
        id: "github",
        label: "GitHub Activity & 3D Skyline",
        category: "Section",
        icon: GitBranch,
        run: () => scrollToSection("#github"),
      },
      {
        id: "skills",
        label: "Technical Arsenal (Skills Dial)",
        category: "Section",
        icon: Cpu,
        run: () => scrollToSection("#skills"),
      },
      {
        id: "contact",
        label: "Contact / Send Inquiry",
        category: "Section",
        icon: Send,
        run: () => scrollToSection("#contact"),
      },
      {
        id: "resume",
        label: "View / Download Resume (PDF)",
        category: "Profile",
        icon: FileText,
        run: () => window.open(resumeUrl || "/resume/Siddharth_Shakyawal_Resume.pdf", "_blank", "noopener,noreferrer"),
      },
      {
        id: "atlas",
        label: "Ask Atlas Assistant",
        category: "Assistant",
        icon: MessageSquare,
        run: () => {
          window.dispatchEvent(new CustomEvent("open-atlas-chat"));
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${PROFILE_EMAIL})`,
        category: "Action",
        icon: copiedEmail ? Check : Copy,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE_EMAIL);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${PROFILE_EMAIL}`;
          }
        },
      },
      {
        id: "github-ext",
        label: "Open GitHub (@musxsid)",
        category: "External",
        icon: Mail,
        run: () => window.open(GITHUB_URL, "_blank", "noopener,noreferrer"),
      },
      {
        id: "linkedin-ext",
        label: "Open LinkedIn Profile",
        category: "External",
        icon: ArrowRight,
        run: () => window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer"),
      },
    ],
    [resumeUrl, copiedEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (!el) return;
    const isSticky = ["#hero", "#experience", "#skills"].includes(href);
    if (window.__lenis) {
      window.__lenis.scrollTo(el, {
        offset: isSticky ? 0 : -85,
        duration: 1.2,
      });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const executeItem = (item) => {
    if (!item) return;
    item.run();
    if (!item.keepOpen) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[10050] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            data-lenis-prevent
            className="w-full max-w-xl rounded-3xl bg-[#0e0806]/95 border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(255,107,43,0.12)] overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-accent-warm shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, download resume, copy email, ask Atlas..."
                className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none font-sans"
              />
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[55dvh] overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-gray-500">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-left transition-all cursor-pointer ${
                        isActive
                          ? "bg-accent-warm/15 border border-accent-warm/40 text-white"
                          : "border border-transparent text-gray-300 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`p-2 rounded-xl border ${
                            isActive
                              ? "bg-accent-warm/20 border-accent-warm/40 text-accent-warm"
                              : "bg-white/5 border-white/10 text-gray-400"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium truncate">
                          {item.label}
                        </span>
                      </div>

                      <span className="text-[0.65rem] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/[0.04] text-gray-400 shrink-0">
                        {item.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-5 py-2.5 border-t border-white/10 bg-black/40 flex items-center justify-between text-[0.68rem] font-mono text-gray-500">
              <span>↑↓ Navigate • ↵ Execute</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
