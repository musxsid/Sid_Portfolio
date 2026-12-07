import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  User,
  Terminal,
  ExternalLink,
  RotateCcw,
  Maximize2,
  Minimize2,
  FileText,
  Mail,
  Lock,
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  FolderGit2,
  Cpu,
  Zap,
  Layers
} from 'lucide-react';
import { portfolioApi, API_BASE_URL } from '../services/api';

// Sculpted Geometric Compass-Lattice Emblem for Atlas Assistant
const AtlasLogo = ({ className = "", size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    className={className}
  >
    <defs>
      <linearGradient id="atlasGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="40%" stopColor="#ffd4b8" />
        <stop offset="100%" stopColor="#ff6b2b" />
      </linearGradient>
    </defs>
    <circle
      cx="16"
      cy="16"
      r="11.5"
      stroke="url(#atlasGrad)"
      strokeWidth="1.5"
      strokeOpacity="0.65"
    />
    <path
      d="M16 4.5L19.6 12.4L27.5 16L19.6 19.6L16 27.5L12.4 19.6L4.5 16L12.4 12.4L16 4.5Z"
      fill="url(#atlasGrad)"
      fillOpacity="0.92"
    />
    <circle cx="16" cy="16" r="2.6" fill="#0b0605" />
    <circle cx="16" cy="16" r="1.2" fill="#ffffff" />
  </svg>
);

function GitHubIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}



function stripEmojis(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[\uFE00-\uFE0F\u200D]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function getCategoryIcon(label) {
  if (!label) return null;
  const l = label.toLowerCase();
  if (l.includes('location') || l.includes('relocation') || l.includes('city') || l.includes('address') || l.includes('based in')) {
    return <MapPin className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('academic') || l.includes('education') || l.includes('degree') || l.includes('university') || l.includes('college')) {
    return <GraduationCap className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('intern') || l.includes('experience') || l.includes('career') || l.includes('work') || l.includes('company') || l.includes('role')) {
    return <Briefcase className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('tech stack') || l.includes('stack') || l.includes('language') || l.includes('framework') || l.includes('backend') || l.includes('frontend') || l.includes('skill')) {
    return <Code2 className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('project') || l.includes('repo') || l.includes('github') || l.includes('codebase')) {
    return <FolderGit2 className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('resume') || l.includes('cv') || l.includes('profile') || l.includes('document')) {
    return <FileText className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('ai') || l.includes('rag') || l.includes('llm') || l.includes('model') || l.includes('neural')) {
    return <Cpu className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('performance') || l.includes('speed') || l.includes('latency') || l.includes('metric') || l.includes('impact') || l.includes('kpi') || l.includes('expertise')) {
    return <Zap className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('database') || l.includes('sql') || l.includes('cache') || l.includes('storage') || l.includes('ledger')) {
    return <Layers className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('security') || l.includes('auth') || l.includes('sso') || l.includes('jwt')) {
    return <Lock className="w-3.5 h-3.5 text-accent-warm" />;
  }
  if (l.includes('contact') || l.includes('email') || l.includes('phone') || l.includes('reach')) {
    return <Mail className="w-3.5 h-3.5 text-accent-warm" />;
  }
  return null;
}

function renderLinkPill(title, url, key) {
  const resolvedUrl = (url && url.startsWith("/api")) ? `${API_BASE_URL}${url}` : url;
  const isGitHub = url.toLowerCase().includes("github.com");
  const isLinkedIn = url.toLowerCase().includes("linkedin.com");
  const isResume = url.toLowerCase().includes("resume") || url.toLowerCase().endsWith(".pdf");
  const isEmail = url.toLowerCase().startsWith("mailto:") || (url.includes("@") && !url.includes("/"));

  if (isGitHub) {
    const isGenericTitle = !title || /^(github|repo|github repo|repository|link|source|explore)$/i.test(title.trim());

    if (isGenericTitle) {
      return (
        <a
          key={key}
          href={resolvedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1 my-0.5 rounded-full bg-white/[0.08] hover:bg-accent-warm text-accent-warm hover:text-white border border-accent-warm/30 hover:border-accent-warm font-sans font-semibold text-[0.74rem] transition-all shadow-sm active:scale-95 cursor-pointer align-middle"
          title="Open repository on GitHub"
        >
          <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
          <span>GitHub</span>
          <ExternalLink className="w-2.5 h-2.5 opacity-80 shrink-0" />
        </a>
      );
    }

    return (
      <span key={key} className="inline-flex items-center gap-1.5 align-middle flex-wrap my-0.5">
        <strong className="text-white font-bold">{stripEmojis(title)}</strong>
        <a
          href={resolvedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.08] hover:bg-accent-warm text-accent-warm hover:text-white border border-accent-warm/30 hover:border-accent-warm font-sans font-semibold text-[0.72rem] transition-all shadow-sm active:scale-95 cursor-pointer"
          title={`Open ${title} on GitHub`}
        >
          <GitHubIcon className="w-3 h-3 shrink-0" />
          <span>GitHub</span>
          <ExternalLink className="w-2.5 h-2.5 opacity-80 shrink-0" />
        </a>
      </span>
    );
  }

  if (isLinkedIn) {
    const cleanTitle = stripEmojis(title || "Connect on LinkedIn");
    return (
      <a
        key={key}
        href={resolvedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-1.5 my-1 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] hover:border-accent-warm/50 text-gray-200 hover:text-white border border-white/15 font-sans font-semibold text-xs transition-all shadow-sm active:scale-95 cursor-pointer align-middle"
      >
        <LinkedInIcon className="w-3.5 h-3.5 text-[#0a66c2] group-hover:text-white shrink-0" />
        <span>{cleanTitle}</span>
        <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
      </a>
    );
  }

  if (isResume) {
    const cleanTitle = stripEmojis(title || "Download Siddharth's Resume (PDF)");
    return (
      <a
        key={key}
        href={resolvedUrl}
        target="_blank"
        rel="noopener noreferrer"
        download
        className="inline-flex items-center gap-2 px-3.5 py-1.5 my-1 rounded-xl bg-gradient-to-r from-accent-warm/25 to-orange-500/15 hover:from-accent-warm hover:to-orange-500 text-accent-warm hover:text-white border border-accent-warm/40 hover:border-transparent font-sans font-bold text-xs transition-all shadow-[0_0_12px_rgba(255,122,69,0.18)] hover:shadow-[0_0_20px_rgba(255,122,69,0.45)] active:scale-95 cursor-pointer align-middle"
      >
        <FileText className="w-3.5 h-3.5 shrink-0 text-accent-warm group-hover:text-white" />
        <span>{cleanTitle}</span>
        <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
      </a>
    );
  }

  if (isEmail) {
    const email = url.replace("mailto:", "");
    return (
      <a
        key={key}
        href={`mailto:${email}`}
        className="inline-flex items-center gap-1.5 px-3 py-1 my-0.5 rounded-full bg-white/[0.06] hover:bg-accent-warm text-gray-200 hover:text-white border border-white/15 hover:border-accent-warm font-sans font-semibold text-xs transition-all shadow-sm active:scale-95 cursor-pointer align-middle"
      >
        <Mail className="w-3 h-3 shrink-0 text-accent-warm" />
        <span>{stripEmojis(title || email)}</span>
      </a>
    );
  }

  return (
    <a
      key={key}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent-warm font-semibold hover:underline inline-flex items-center gap-0.5 underline-offset-2 transition-colors mx-0.5 align-middle"
    >
      <span>{stripEmojis(title || url)}</span>
      <ExternalLink className="w-3 h-3 inline ml-0.5 opacity-80" />
    </a>
  );
}

function parseInlineFormatting(str) {
  if (!str) return null;
  // Clean raw HTML break tags, remove pipes between or before links, and strip emojis
  const cleaned = stripEmojis(str)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/(?<=\))\s*\|\s*(?=\[|\*\*\[)/g, " ")
    .replace(/\|\s*(?=\[|\*\*\[)/g, " ")
    .replace(/(?<=\))\s*\|/g, " ");

  const parts = [];
  const regex = /(\*\*\[([^\]]+)\]\(([^)]+)\)\*\*|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|(https?:\/\/[^\s)\]]+))/g;

  let lastIndex = 0;
  let match;

  while ((match = regex.exec(cleaned)) !== null) {
    if (match.index > lastIndex) {
      parts.push(cleaned.substring(lastIndex, match.index));
    }

    const key = `inline-${match.index}`;

    if (match[1].startsWith("**[") && match[2] && match[3]) {
      parts.push(renderLinkPill(match[2], match[3], key));
    } else if (match[1].startsWith("[") && match[4] && match[5]) {
      parts.push(renderLinkPill(match[4], match[5], key));
    } else if (match[1].startsWith("**") && match[6]) {
      parts.push(
        <strong key={key} className="text-white font-bold tracking-tight">
          {match[6]}
        </strong>
      );
    } else if (match[1].startsWith("`") && match[7]) {
      parts.push(
        <code
          key={key}
          className="px-1.5 py-0.5 rounded-md bg-white/10 text-amber-300 font-mono text-[0.8em] border border-white/10"
        >
          {match[7]}
        </code>
      );
    } else if (match[8]) {
      parts.push(renderLinkPill("", match[8], key));
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < cleaned.length) {
    parts.push(cleaned.substring(lastIndex));
  }

  return parts.length > 0 ? parts : cleaned;
}

function parseCellItems(cellText) {
  if (!cellText) return null;
  const subItems = cellText.split(/<br\s*\/?>|\r?\n/i).map(s => s.trim()).filter(Boolean);
  if (subItems.length <= 1) {
    return <span>{parseInlineFormatting(cellText)}</span>;
  }

  return (
    <div className="space-y-1 my-0.5">
      {subItems.map((item, idx) => {
        const cleanItem = item.replace(/^[•\-*]\s*/, "");
        return (
          <div key={idx} className="flex items-start gap-1.5 leading-relaxed text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-warm mt-1.5 shrink-0 shadow-[0_0_6px_#ff7a45]" />
            <span className="flex-1">{parseInlineFormatting(cleanItem)}</span>
          </div>
        );
      })}
    </div>
  );
}

function FormattedChatMessage({ text }) {
  if (!text) return null;

  const rawLines = text.split(/\r?\n/);
  const blocks = [];
  let currentTable = null;
  let inCodeBlock = false;
  let codeBuffer = [];
  let codeLang = "";

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    const trimmed = line.trim();

    // Source provenance line detection:
    // Matches: 📌 **Source:** ... or 📌 Source: ... or **Source:** ... or Source: ...
        const sourceMatch = trimmed.match(/^(?:📌\s*)?(?:\*\*)?Sources?(?:\*\*)?:(?:\*\*)?\s*(.+)$/i);
    if (sourceMatch) {
      if (currentTable) {
        blocks.push({ type: 'table', rows: currentTable });
        currentTable = null;
      }
      // Completely omit source provenance footer per user specification
      continue;
    }

    // Code block detection
    if (trimmed.startsWith("```")) {
      if (!inCodeBlock) {
        if (currentTable) {
          blocks.push({ type: 'table', rows: currentTable });
          currentTable = null;
        }
        inCodeBlock = true;
        codeLang = trimmed.substring(3).trim();
        codeBuffer = [];
      } else {
        inCodeBlock = false;
        blocks.push({ type: 'code', lang: codeLang, code: codeBuffer.join("\n") });
        codeBuffer = [];
        codeLang = "";
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    // Markdown Table detection
    const isTableLine = (trimmed.startsWith("|") && trimmed.includes("|", 1)) ||
      (trimmed.endsWith("|") && trimmed.includes("|", 0)) ||
      (/^\|?[\s\-:]+(\|[\s\-:]+)+\|?$/.test(trimmed));

    if (isTableLine) {
      if (/^\|?[\s\-:]+(\|[\s\-:]+)+\|?$/.test(trimmed)) {
        continue;
      }

      let cleanRow = trimmed;
      if (cleanRow.startsWith("|")) cleanRow = cleanRow.substring(1);
      if (cleanRow.endsWith("|")) cleanRow = cleanRow.substring(0, cleanRow.length - 1);
      const cells = cleanRow.split("|").map(c => c.trim());

      if (!currentTable) {
        currentTable = [];
      }
      currentTable.push(cells);
      continue;
    } else {
      if (currentTable) {
        blocks.push({ type: 'table', rows: currentTable });
        currentTable = null;
      }
    }

    if (!trimmed) {
      blocks.push({ type: 'spacer' });
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push({ type: 'h3', text: trimmed.substring(4) });
    } else if (trimmed.startsWith("## ") || trimmed.startsWith("# ")) {
      blocks.push({ type: 'h2', text: trimmed.replace(/^#+\s*/, "") });
    } else if (trimmed.startsWith("> ")) {
      blocks.push({ type: 'quote', text: trimmed.substring(2) });
    } else if (/^[-*•]\s+/.test(trimmed)) {
      blocks.push({ type: 'bullet', text: trimmed.replace(/^[-*•]\s+/, "") });
    } else {
      const numMatch = trimmed.match(/^([0-9]+)\.\s+(.*)$/);
      if (numMatch) {
        blocks.push({ type: 'number', num: numMatch[1], text: numMatch[2] });
      } else {
        blocks.push({ type: 'paragraph', text: line });
      }
    }
  }

  if (currentTable) {
    blocks.push({ type: 'table', rows: currentTable });
  }

  return (
    <div className="space-y-2 text-xs sm:text-[0.85rem] text-gray-200 leading-relaxed font-sans">
      {blocks.map((block, idx) => {
        if (block.type === 'spacer') {
          return <div key={idx} className="h-1.5" />;
        }

        if (block.type === 'table') {
          const hasHeaders = block.rows.length > 1;
          const headers = hasHeaders ? block.rows[0] : [];
          const dataRows = hasHeaders ? block.rows.slice(1) : block.rows;

          return (
            <div key={idx} className="my-3 overflow-hidden rounded-xl border border-white/10 bg-black/40 backdrop-blur-md shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  {hasHeaders && (
                    <thead className="bg-white/[0.05] border-b border-white/10">
                      <tr>
                        {headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-2.5 px-3.5 font-bold text-accent-warm text-[0.72rem] tracking-wider uppercase font-sans">
                            {parseInlineFormatting(h)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody className="divide-y divide-white/5">
                    {dataRows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="py-2.5 px-3.5 align-top text-gray-200">
                            {cIdx === 0 && row.length > 1 ? (
                              <strong className="text-white font-semibold block">{parseInlineFormatting(cell)}</strong>
                            ) : (
                              parseCellItems(cell)
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        if (block.type === 'h2' || block.type === 'h3') {
          return (
            <div key={idx} className="flex items-center gap-2 mt-3.5 mb-2 pb-1.5 border-b border-white/10">
              <span className="w-1.5 h-4 rounded-full bg-accent-warm shadow-[0_0_8px_#ff7a45]" />
              <h4 className="font-display font-extrabold text-white text-sm sm:text-base tracking-tight">
                {parseInlineFormatting(stripEmojis(block.text))}
              </h4>
            </div>
          );
        }

        if (block.type === 'quote') {
          return (
            <blockquote key={idx} className="pl-3 py-1.5 my-2 border-l-2 border-accent-warm bg-accent-warm/5 text-gray-300 italic text-xs rounded-r-lg">
              {parseInlineFormatting(block.text)}
            </blockquote>
          );
        }

        if (block.type === 'code') {
          return (
            <div key={idx} className="my-2.5 rounded-xl border border-white/10 bg-black/70 overflow-hidden shadow-inner">
              {block.lang && (
                <div className="px-3 py-1 bg-white/5 border-b border-white/10 text-[0.65rem] font-mono text-accent-warm font-semibold tracking-wider uppercase">
                  {block.lang}
                </div>
              )}
              <pre className="p-3 text-[0.75rem] font-mono text-gray-200 overflow-x-auto leading-relaxed">
                <code>{block.code}</code>
              </pre>
            </div>
          );
        }

                if (block.type === 'bullet') {
          const cleanLine = stripEmojis(block.text);
          const keyValMatch = cleanLine.match(/^\*\*\s*([^*:]+?)(?::)?\s*\*\*(?::)?\s*(.*)$/);
          if (keyValMatch) {
            const label = keyValMatch[1].trim();
            const val = keyValMatch[2].trim();
            const icon = getCategoryIcon(label);

            return (
              <div
                key={idx}
                className="group flex items-start gap-2.5 my-1.5 p-2 rounded-xl bg-white/[0.02] hover:bg-white/[0.045] border border-white/5 hover:border-accent-warm/25 transition-all duration-200"
              >
                {icon ? (
                  <div className="w-6 h-6 rounded-lg bg-white/[0.05] border border-white/12 flex items-center justify-center shrink-0 mt-0.5 text-accent-warm group-hover:scale-105 transition-transform">
                    {icon}
                  </div>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-warm shrink-0 mt-2 shadow-[0_0_8px_#ff7a45]" />
                )}
                <div className="flex-1 text-xs sm:text-[0.84rem] min-w-0">
                  <span className="font-bold text-white tracking-tight mr-1.5 font-sans">
                    {label}:
                  </span>
                  <span className="text-gray-300 font-light leading-relaxed">
                    {parseInlineFormatting(val)}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <div key={idx} className="flex items-start gap-2.5 my-1.5 leading-relaxed text-gray-200">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-warm shrink-0 mt-2 shadow-[0_0_8px_#ff7a45]" />
              <div className="flex-1 text-xs sm:text-[0.84rem]">
                {parseInlineFormatting(cleanLine)}
              </div>
            </div>
          );
        }

        if (block.type === 'number') {
          return (
            <div key={idx} className="flex items-start gap-2.5 my-1.5 leading-relaxed text-gray-200">
              <span className="w-5 h-5 rounded-full bg-white/[0.06] text-accent-warm font-mono text-[0.7rem] font-bold flex items-center justify-center shrink-0 mt-0.5 border border-white/12">
                {block.num}
              </span>
              <div className="flex-1 text-xs sm:text-[0.84rem]">{parseInlineFormatting(block.text)}</div>
            </div>
          );
        }

        if (block.type === 'source') {
          return null;
        }

        return (
          <div key={idx} className="leading-relaxed text-gray-200 my-1">
            {parseInlineFormatting(block.text)}
          </div>
        );
      })}
    </div>
  );
}

const QUICK_PROMPTS = [
  "Tech stack overview",
  "Tell me about OmniStay ERP",
  "Internship experience",
  "How to contact Siddharth",
];

const INITIAL_MESSAGES = [
  {
    type: 'bot',
    text: "Hi! I'm **Atlas**, Siddharth's portfolio guide. Ask about his architecture work, projects, experience, or download his resume anytime."
  }
];

// Dynamic section background alignment with liquid-glass translucency matching Newsletter and Contact
const SECTION_THEMES = {
  hero: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#090505]/55 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#060404]/45",
  },
  about: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#0d0705]/55 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#0a0504]/45",
  },
  experience: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#100806]/55 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#0c0605]/45",
  },
  projects: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#090505]/55 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#070404]/45",
  },
  github: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#090505]/55 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#070404]/45",
  },
  skills: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#090505]/55 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#070404]/45",
  },
  newsletter: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#0b0605]/50 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#090504]/45",
  },
  contact: {
    bgGlass: "bg-gradient-to-b from-white/[0.06] via-[#060404]/55 to-black/75",
    headerBg: "bg-white/[0.02]",
    inputBg: "bg-[#050303]/45",
  }
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentSection, setCurrentSection] = useState("hero");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-atlas-chat", handleOpen);
    window.addEventListener("open-aura-chat", handleOpen);
    return () => {
      window.removeEventListener("open-atlas-chat", handleOpen);
      window.removeEventListener("open-aura-chat", handleOpen);
    };
  }, []);

  // Dynamic active section listener for adaptive frosted glass theme
  useEffect(() => {
    const sectionIds = [
      "hero",
      "about",
      "experience",
      "projects",
      "github",
      "skills",
      "newsletter",
      "contact"
    ];

    const detectActiveSection = () => {
      if (window.scrollY < 200) {
        setCurrentSection("hero");
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
        setCurrentSection("contact");
        return;
      }

      const viewportCenter = window.innerHeight * 0.45;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
            setCurrentSection(id);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", detectActiveSection, { passive: true });
    window.addEventListener("resize", detectActiveSection, { passive: true });
    detectActiveSection();
    return () => {
      window.removeEventListener("scroll", detectActiveSection);
      window.removeEventListener("resize", detectActiveSection);
    };
  }, []);

  const theme = SECTION_THEMES[currentSection] || SECTION_THEMES.hero;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || isTyping) return;

    // Append user message
    const updatedMessages = [...messages, { type: 'user', text: query }];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    try {
      const res = await portfolioApi.sendChatMessage(query, updatedMessages);
      setMessages((prev) => [
        ...prev,
        {
          type: 'bot',
          text: res?.response || "I could not retrieve an answer right now. Please explore Siddharth's [GitHub](https://github.com/musxsid)!",
          model: res?.model
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          type: 'bot',
          text: "I encountered an issue connecting to the AI model. You can explore Siddharth's projects directly on [GitHub](https://github.com/musxsid) or [Download his Resume](/resume/Siddharth_Shakyawal_Resume.pdf)!\n\n📌 **Source:** Fallback Local Knowledge Base"
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput("");
  };

  return (
    <div className="chatbot-container">
      {/* Sleek Smoked Liquid-Glass Launcher Pill / Orb (z-[90] clears Navbar z-50 while yielding cleanly to fullscreen dialogs z-[120]) */}
      <motion.button
        className={`group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 h-13 w-13 sm:w-auto sm:px-4.5 rounded-full z-[90] flex items-center justify-center gap-2.5 text-white backdrop-blur-2xl border border-white/20 hover:border-accent-warm/65 bg-[#110907]/80 transition-all duration-300 cursor-pointer shadow-[0_14px_38px_rgba(0,0,0,0.72),inset_0_1px_1px_rgba(255,255,255,0.22)] ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
          }`}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen(true)}
        aria-label="Open Atlas Assistant"
      >
        <div className="relative flex items-center justify-center shrink-0">
          <AtlasLogo size={22} className="drop-shadow-[0_0_10px_rgba(255,107,43,0.45)]" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-[#0b0605]" />
        </div>
        <span className="hidden sm:inline font-display text-xs font-bold tracking-wide text-gray-100 group-hover:text-white pr-0.5">
          Ask Atlas
        </span>
      </motion.button>

      {/* Sculpted iOS Liquid-Glass Atlas Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className={`fixed bottom-3 sm:bottom-6 right-3 sm:right-6 ${theme.bgGlass} backdrop-blur-3xl backdrop-saturate-[165%] border border-white/[0.14] rounded-[28px] shadow-[0_24px_75px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)] z-[100] flex flex-col overflow-hidden transition-all duration-500 ${isExpanded
                ? "w-[calc(100vw-1.5rem)] sm:w-[580px] md:w-[620px] h-[630px] sm:h-[650px] max-h-[86dvh]"
                : "w-[calc(100vw-1.5rem)] sm:w-[395px] md:w-[415px] h-[530px] sm:h-[560px] max-h-[82dvh]"
              }`}
          >
            {/* Subtle Top Optical Flare Line */}
            <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-accent-warm/55 to-transparent pointer-events-none z-20" />

            {/* Clean Executive Atlas Header */}
            <div className={`flex items-center justify-between px-4 py-3.5 border-b border-white/[0.08] ${theme.headerBg} backdrop-blur-md relative z-10`}>
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]">
                  <AtlasLogo size={20} />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0d0806]" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-[0.98rem] font-black text-white tracking-tight font-display leading-none">
                    Atlas<span className="text-accent-warm">.</span>
                  </h3>
                  <p className="text-[0.68rem] text-gray-400 font-sans mt-1">
                    Engineering &amp; Portfolio Guide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="hidden sm:flex w-7.5 h-7.5 rounded-full items-center justify-center bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-gray-300 hover:text-white transition-all cursor-pointer active:scale-95"
                  title={isExpanded ? "Standard view" : "Expand view"}
                  aria-label="Toggle size"
                >
                  {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                </button>
                <button
                  onClick={handleReset}
                  className="w-7.5 h-7.5 rounded-full flex items-center justify-center bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-gray-300 hover:text-white transition-all cursor-pointer active:scale-95"
                  title="Reset conversation"
                  aria-label="Reset conversation"
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-7.5 h-7.5 rounded-full flex items-center justify-center bg-white/[0.05] hover:bg-white/[0.14] border border-white/10 text-gray-300 hover:text-accent-warm transition-all cursor-pointer active:scale-95"
                  aria-label="Close chat"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Liquid-Glass Messages Area */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 custom-scrollbar bg-transparent z-10">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  key={idx}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-end gap-2 max-w-[94%] sm:max-w-[88%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mb-1 transition-all ${msg.type === 'user'
                        ? 'bg-gradient-to-br from-accent-warm to-[#ea580c] text-white shadow-[0_0_10px_rgba(255,122,69,0.35)]'
                        : 'bg-white/[0.06] border border-white/15'
                      }`}>
                      {msg.type === 'user' ? <User size={14} /> : <AtlasLogo size={15} />}
                    </div>

                    <div className={`text-xs sm:text-[0.82rem] ${msg.type === 'user'
                        ? 'bg-gradient-to-br from-[#ff7a45] to-[#d9480f] text-white font-medium rounded-2xl rounded-br-sm shadow-[0_6px_22px_rgba(255,107,43,0.28)] px-3.5 py-2.5'
                        : 'bg-white/[0.045] hover:bg-white/[0.06] text-gray-200 rounded-2xl rounded-bl-sm border border-white/[0.09] shadow-sm backdrop-blur-md p-3.5 sm:p-4 transition-all leading-relaxed'
                      }`}>
                      {msg.type === 'user' ? (
                        <span className="leading-relaxed">{msg.text}</span>
                      ) : (
                        <FormattedChatMessage text={msg.text} />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Starter Quick Prompts when chat is fresh */}
              {messages.length === 1 && !isTyping && (
                <div className="pt-2 flex flex-wrap gap-1.5 pl-9">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="px-3 py-1.5 rounded-full bg-white/[0.045] hover:bg-white/[0.12] border border-white/12 hover:border-white/30 text-[0.7rem] font-medium text-gray-300 hover:text-white transition-all cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-end gap-2 max-w-[85%]">
                    <div className="w-7 h-7 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0 mb-1">
                      <AtlasLogo size={15} />
                    </div>
                    <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white/[0.045] border border-white/[0.09] flex items-center gap-2 backdrop-blur-md">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-accent-warm rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-accent-warm rounded-full animate-bounce" style={{ animationDelay: '0.18s' }} />
                        <span className="w-1.5 h-1.5 bg-accent-warm rounded-full animate-bounce" style={{ animationDelay: '0.36s' }} />
                      </div>
                      <span className="text-[0.7rem] text-gray-300 font-sans font-medium">Atlas is thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Composer Pill: Liquid-Glass Frosted */}
            <div className={`p-3 sm:p-3.5 ${theme.inputBg} border-t border-white/[0.08] backdrop-blur-2xl z-10 transition-colors duration-500`}>
              <div className="flex items-center gap-2 relative">
                <div className="relative flex-1">
                  <Terminal className="w-3.5 h-3.5 text-accent-warm/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !isTyping) {
                        handleSend(input);
                      }
                    }}
                    placeholder="Ask Atlas about stack, projects, resume..."
                    disabled={isTyping}
                    className="w-full bg-white/[0.05] border border-white/12 focus:border-accent-warm/55 focus:bg-white/[0.07] rounded-2xl pl-9 pr-3.5 py-2.5 text-xs sm:text-[0.82rem] text-white placeholder-gray-500 focus:outline-none transition-all duration-200 disabled:opacity-50 font-sans"
                  />
                </div>
                <button
                  onClick={() => handleSend(input)}
                  disabled={isTyping || !input.trim()}
                  className="w-9 h-9 rounded-2xl flex items-center justify-center bg-accent-warm hover:bg-[#ea580c] text-white shadow-[0_4px_16px_rgba(255,107,43,0.35)] active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
