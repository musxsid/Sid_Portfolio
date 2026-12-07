import { Component, memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Download,
  Copy,
  Check,
  Building2,
  Rocket,
} from "lucide-react";

// ---------------------------------------------------------------------------
// 6 Distinct Planetary City-Islands Along a Detailed Winding Galaxy Route
// ---------------------------------------------------------------------------
const ISLANDS = [
  {
    id: "intro",
    code: "01",
    sectorCode: "SOL-01",
    planetName: "DRAGON CITADEL",
    cityName: "Pyrox Dragon City",
    cityTheme: "dragon",
    badge: "WELCOME SECTOR",
    pos: new THREE.Vector3(0, 0, 0),
    camOffset: new THREE.Vector3(0, 0.35, 10.6),
    lookOffset: new THREE.Vector3(0, 0.08, 0),
    radius: 2.35,
    accent: "#ff7a45",
    planetType: "sunset",
    palette: ["#b91c1c", "#f97316", "#fde047"],
    citySky: ["#1a0709", "#5c1414", "#ea580c"],
    cityGround: "#45120d",
    leftTitle: "Siddharth Shakyawal",
    leftSubtitle: "Software Development Engineer",
    actionLabel: "Open Intro",
    sectionHref: "#hero",
    slides: [
      {
        heading: "WELCOME TO DRAGON CITY",
        title: "Siddharth Shakyawal",
        subtitle: "Software Development Engineer • Pune / Kota, India",
        lines: [
          "• Building reliable backend services, web platforms & 3D interfaces",
          "• Christ University — BCA (2024 – 2027)",
          "• 2 Software Developer Internships completed",
          "• 13+ Full-Stack & Backend repositories on GitHub",
        ],
      },
      {
        heading: "CORE ENGINEERING FOCUS",
        title: "Speed, Security & Clarity",
        subtitle: "Java 21 • Spring Boot • Go • Python • React 19",
        lines: [
          "• Distributed APIs & ACID-compliant relational ledgers",
          "• Event-driven streaming with RabbitMQ & Keycloak SSO",
          "• Practical LLM workflows with Spring AI, Groq & Ollama",
          "• Use OPEN ON PAGE above to jump to Hero or download Resume",
        ],
      },
      {
        heading: "ARCHITECTURE & CRAFT",
        title: "Built for Scale",
        subtitle: "Clean domain boundaries, observability & 60fps UI",
        lines: [
          "• Spring Boot 4 + PostgreSQL ACID transaction modeling",
          "• Multi-tenant RBAC, Argon2id hashing & RS256 JWT tokens",
          "• Interactive Three.js & WebGL visual experiences",
        ],
      },
      {
        heading: "PORTFOLIO LAUNCHPAD",
        title: "Explore Every District",
        subtitle: "6 Interactive Cities • Full-Stack & AI Showcases",
        lines: [
          "• Click NEXT > on your cockpit to tour every building",
          "• Click EXIT CITY anytime to fly to the next planet",
          "• Open Resume PDF or Portfolio sections directly",
        ],
      },
    ],
    radarBlip: { x: 0.5, y: 0.28 },
  },
  {
    id: "about",
    code: "02",
    sectorCode: "TERRA-02",
    planetName: "CLOUD CITADEL",
    cityName: "Cloud Haven City",
    cityTheme: "sky",
    badge: "ABOUT ME",
    pos: new THREE.Vector3(32, 8.5, -58),
    camOffset: new THREE.Vector3(0, 0.4, 10.8),
    lookOffset: new THREE.Vector3(0, 0.08, 0),
    radius: 2.45,
    accent: "#38bdf8",
    planetType: "terran",
    palette: ["#0369a1", "#38bdf8", "#a7f3d0"],
    citySky: ["#0a192f", "#0c4a6e", "#38bdf8"],
    cityGround: "#075985",
    hasClouds: true,
    leftTitle: "About Siddharth",
    leftSubtitle: "Backend Systems & Web Craft",
    actionLabel: "Read Full Bio",
    sectionHref: "#about",
    slides: [
      {
        heading: "ABOUT CLOUD CITADEL",
        title: "Systems & Product Builder",
        subtitle: "Turning complex backend problems into fast user products",
        lines: [
          "• Strong foundation in Java (Spring Boot 3/4), Python FastAPI & Go",
          "• Designed multi-tenant JWT/OAuth2 auth engines (<50ms validation)",
          "• Built interactive React 19 & Three.js visual experiences",
          "• Education: BCA at Christ University, Lavasa, Pune (2024–2027)",
        ],
      },
      {
        heading: "ENGINEERING PHILOSOPHY",
        title: "Clean Code & Fast Execution",
        subtitle: "From database schema design to 60fps UI",
        lines: [
          "• Backend: REST microservices, message queues & PostgreSQL ACID",
          "• Local & Cloud LLMs: Structured pipelines with zero fluff",
          "• Full-stack ownership across APIs, databases, and interfaces",
        ],
      },
      {
        heading: "EDUCATION & FOUNDATION",
        title: "Christ University (2024–2027)",
        subtitle: "Bachelor of Computer Applications • Lavasa, Pune",
        lines: [
          "• Core coursework in Data Structures, DBMS, OS & Networks",
          "• Applied software engineering through 2 live internships",
          "• 150+ GitHub commits across production-grade builds",
        ],
      },
      {
        heading: "DELIVERY MINDSET",
        title: "Ship Fast, Verify Everything",
        subtitle: "Clean abstractions, automated checks & zero bloat",
        lines: [
          "• Strict separation of controller, service & repository layers",
          "• Containerized setups with Docker Compose & MinIO S3",
          "• Polished interfaces built for recruiters & real users",
        ],
      },
    ],
    radarBlip: { x: 0.72, y: 0.42 },
  },
  {
    id: "experience",
    code: "03",
    sectorCode: "CHRONO-03",
    planetName: "CYBER METROPOLIS",
    cityName: "Neon Cyber City",
    cityTheme: "cyber",
    badge: "WORK EXPERIENCE",
    pos: new THREE.Vector3(-34, -6, -116),
    camOffset: new THREE.Vector3(0, 0.85, 11.8),
    lookOffset: new THREE.Vector3(0, 0.05, 0),
    radius: 2.55,
    accent: "#22d3ee",
    planetType: "banded",
    palette: ["#312e81", "#06b6d4", "#ff7a45"],
    citySky: ["#09051a", "#1e1b4b", "#0891b2"],
    cityGround: "#17142e",
    hasRings: true,
    leftTitle: "Experience",
    leftSubtitle: "Industry Engineering Roles",
    actionLabel: "View Timeline",
    sectionHref: "#experience",
    slides: [
      {
        heading: "ROLE 01 // 24 JUNE 2026 – PRESENT",
        title: "AngelBot AI Pvt Ltd.",
        subtitle: "Software Developer Intern • New Delhi, India",
        lines: [
          "• Onsite Software Engineering Internship in the IT Department",
          "• Built structured RAG pipelines with Spring AI & Groq (Llama 3.3)",
          "• Pre-aggregated MongoDB metrics cutting response time under 1.2s",
          "• Assisting internal engineering operations & delivery tooling",
        ],
      },
      {
        heading: "ROLE 02 // 24 JUNE 2025 – 23 AUG 2025",
        title: "CodeArrest Softwares Pvt. Ltd.",
        subtitle: "Software Developer Intern • Kota, India",
        lines: [
          "• Built JobHive — full-stack Online Job Application Portal",
          "• Stack: .NET Core (MVC), SQL Server & Entity Framework Core",
          "• Engineered multi-criteria search filtering (title, salary, location)",
          "• Crafted responsive applicant and recruiter workflows",
        ],
      },
      {
        heading: "PRODUCTION RAG IMPACT",
        title: "AngelBot AI Pipelines",
        subtitle: "Spring AI • Groq Llama 3.3 (70B) • MongoDB",
        lines: [
          "• Structured JSON schema outputs for deterministic health metrics",
          "• Pre-aggregated time-series metrics cutting latency under 1.2s",
          "• Secure internal developer tooling & automated briefings",
        ],
      },
      {
        heading: "JOBHIVE PORTAL DELIVERY",
        title: "CodeArrest Full-Stack",
        subtitle: ".NET Core MVC • Entity Framework Core • SQL Server",
        lines: [
          "• Relational job & candidate tracking tables with indexed queries",
          "• Clean MVC controllers paired with responsive views",
          "• Source available on github.com/musxsid/JobHive",
        ],
      },
    ],
    radarBlip: { x: 0.28, y: 0.56 },
  },
  {
    id: "projects",
    code: "04",
    sectorCode: "WORK-04",
    planetName: "CRYSTAL NEXUS",
    cityName: "Crystal Nexus City",
    cityTheme: "crystal",
    badge: "FEATURED PROJECTS",
    pos: new THREE.Vector3(34, -7.5, -174),
    camOffset: new THREE.Vector3(0, 0.45, 11.2),
    lookOffset: new THREE.Vector3(0, 0.08, 0),
    radius: 2.3,
    accent: "#a78bfa",
    planetType: "lilac",
    palette: ["#4c1d95", "#8b5cf6", "#e9d5ff"],
    citySky: ["#120826", "#3b0764", "#7c3aed"],
    cityGround: "#2e1065",
    hasIslands: true,
    leftTitle: "Selected Projects",
    leftSubtitle: "Full-Stack & Backend Systems",
    actionLabel: "All Projects",
    sectionHref: "#projects",
    featuredProjects: [
      { id: "omnistay-erp", name: "OmniStay Hotel ERP" },
      { id: "GIBs-Git_In_Bits-main", name: "Git In Bits (GIBs)" },
      { id: "simplyAudio", name: "simplyAudio" },
      { id: "go-auth-postgres", name: "Go Auth Service" },
    ],
    slides: [
      {
        heading: "CRYSTAL PLAZA // FLAGSHIP BUILDS",
        title: "OmniStay ERP & Git In Bits",
        subtitle: "Production Full-Stack & Team Analytics",
        lines: [
          "1. OmniStay Hotel ERP: Java Spring Boot 4 + ACID PostgreSQL + React 19",
          "   Hotel booking, night audit roll-forwards (<500ms) & dining ledger",
          "2. Git In Bits (GIBs): Spring Boot + Groq Llama 3.3 + MongoDB",
          "   Turns commit logs into readable weekly team briefings & health charts",
        ],
      },
      {
        heading: "CRYSTAL PLAZA // MICROSERVICES",
        title: "simplyAudio & Go Auth",
        subtitle: "Event-Driven Media & RS256 Security",
        lines: [
          "3. simplyAudio: RabbitMQ + Keycloak SSO + MinIO S3 + React",
          "   Decouples audio ingestion from live playback analytics",
          "4. Go Auth Microservice: Go + PostgreSQL + Argon2id + RS256",
          "   Multi-tenant token engine — inspect in Crystal Nexus",
        ],
      },
      {
        heading: "CRYSTAL PLAZA // APPLIED AI",
        title: "Supervisor Feedback Analyzer",
        subtitle: "Local Ollama Llama 3.2 • Spring AI • React 19",
        lines: [
          "• Parses qualitative reviews with strict JSON schema output",
          "• Zero-cloud local LLM inference with KPI metrics",
          "• Visual analytics dashboard with Recharts & Tailwind",
        ],
      },
      {
        heading: "CRYSTAL PLAZA // SYSTEM ARCHIVE",
        title: "13+ Full-Stack & Backend Repos",
        subtitle: "Synced live from github.com/musxsid",
        lines: [
          "• DocuVault: FastAPI + vector embeddings document vault",
          "• Triage: Distributed workflow automation & queue workers",
          "• Click All Projects on the main page to inspect every build",
        ],
      },
    ],
    radarBlip: { x: 0.7, y: 0.72 },
  },
  {
    id: "skills",
    code: "05",
    sectorCode: "SKILLS-05",
    planetName: "FORGE METROPOLIS",
    cityName: "Clockwork Forge City",
    cityTheme: "forge",
    badge: "TECH ARSENAL",
    pos: new THREE.Vector3(-30, 8.5, -232),
    camOffset: new THREE.Vector3(0, 0.5, 11.2),
    lookOffset: new THREE.Vector3(0, 0.08, 0),
    radius: 2.35,
    accent: "#fb923c",
    planetType: "golden",
    palette: ["#9a3412", "#f59e0b", "#fef08a"],
    citySky: ["#1c0c04", "#7c2d12", "#d97706"],
    cityGround: "#431407",
    hasAstrolabe: true,
    leftTitle: "Tech Arsenal",
    leftSubtitle: "Languages, Data & Cloud",
    actionLabel: "Inspect Arsenal",
    sectionHref: "#skills",
    slides: [
      {
        heading: "FORGE FOUNDRY // BACKEND & DATA",
        title: "Languages & Databases",
        subtitle: "Built for throughput and reliability",
        lines: [
          "• Languages: Java (17/21), Python, Go, C#, Kotlin, C++, TypeScript, SQL",
          "• Frameworks: Spring Boot 3/4, FastAPI, .NET Core MVC, JPA / Hibernate",
          "• Brokers & Auth: RabbitMQ, Keycloak OAuth2/SSO, Argon2id, JWT",
          "• Stores: PostgreSQL ACID, MongoDB, MySQL, SQL Server, Redis, MinIO S3",
        ],
      },
      {
        heading: "FORGE FOUNDRY // UI & DEPLOYMENT",
        title: "Frontend, 3D & Infrastructure",
        subtitle: "Responsive motion paired with container workflows",
        lines: [
          "• Frontend: React 19, Tailwind CSS 4, Framer Motion, Three.js / R3F",
          "• Model Workflows: Spring AI, Groq Llama 3.3 (70B), Local Ollama, RAG",
          "• DevOps & Tooling: Docker, Docker Compose, Git, GitHub, Postman, Maven",
        ],
      },
      {
        heading: "FORGE FOUNDRY // AUTH & SECURITY",
        title: "Zero-Trust Identity",
        subtitle: "OAuth2 • Keycloak SSO • RS256 • Argon2id",
        lines: [
          "• Asymmetric RS256 signing & key rotation architectures",
          "• Memory-hard Argon2id hashing & refresh token families",
          "• Clean multi-tenant RBAC guards across REST endpoints",
        ],
      },
      {
        heading: "FORGE FOUNDRY // DATA & STORAGE",
        title: "ACID Ledgers & Object Storage",
        subtitle: "PostgreSQL • Redis • MongoDB • MinIO S3",
        lines: [
          "• Strict ACID folio ledgers & indexed SQL query tuning",
          "• Async RabbitMQ fan-out consumers & Redis caching",
          "• Presigned MinIO S3 binary media streaming",
        ],
      },
    ],
    radarBlip: { x: 0.3, y: 0.34 },
  },
  {
    id: "contact",
    code: "06",
    sectorCode: "BEACON-06",
    planetName: "AURORA HARBOR",
    cityName: "Aurora Harbor City",
    cityTheme: "harbor",
    badge: "LET'S CONNECT",
    pos: new THREE.Vector3(0, 1.5, -290),
    camOffset: new THREE.Vector3(0, 0.5, 10.8),
    lookOffset: new THREE.Vector3(0, 0.1, 0),
    radius: 2.4,
    accent: "#34d399",
    planetType: "aurora",
    palette: ["#065f46", "#10b981", "#a7f3d0"],
    citySky: ["#041b16", "#064e3b", "#10b981"],
    cityGround: "#064e3b",
    hasBeacon: true,
    isContact: true,
    leftTitle: "Let's Talk",
    leftSubtitle: "Open for Opportunities",
    actionLabel: "Open Contact Form",
    sectionHref: "#contact",
    slides: [
      {
        heading: "HARBOR COMMUNICATION BEACON",
        title: "Ready to Collaborate",
        subtitle: "Software Engineering • Backend Systems • Full-Stack",
        lines: [
          "• Direct Email: siddharthshakya2004@gmail.com",
          "• Location: Pune / Kota, India • Available for Remote & Onsite",
          "• GitHub: github.com/musxsid",
          "• LinkedIn: linkedin.com/in/siddharth-shakyawal",
        ],
      },
      {
        heading: "HARBOR TERMINAL // OPEN ROLES",
        title: "Software Development Engineer",
        subtitle: "Backend Systems • Full-Stack • Applied AI",
        lines: [
          "• Open to full-time SDE, Backend & AI Engineering roles",
          "• Fast onboarding with Java, Go, Python & React codebases",
          "• Ready for remote or onsite engineering teams",
        ],
      },
      {
        heading: "HARBOR DOCK // DIRECT LINKS",
        title: "Let's Build Together",
        subtitle: "Fast response via Email or LinkedIn",
        lines: [
          "• Copy email directly using the top-right action bar",
          "• Inspect live projects & commit graph on the main page",
          "• Download latest Resume PDF anytime",
        ],
      },
      {
        heading: "HARBOR BEACON // END OF TOUR",
        title: "Thanks for Flying!",
        subtitle: "Click EXIT CITY on your console to return to orbit",
        lines: [
          "• Tour all 6 galaxy planets from your UFO cockpit",
          "• Toggle AUTO pilot or jump to any portfolio section",
          "• Click Open Contact Form above to send a message",
        ],
      },
    ],
    radarBlip: { x: 0.5, y: 0.8 },
  },
];

function buildScenicGalaxyRoute() {
  const pts = [];
  ISLANDS.forEach((isl, idx) => {
    const dock = isl.pos.clone().add(isl.camOffset);
    pts.push(dock);
    if (idx < ISLANDS.length - 1) {
      const nextDock = ISLANDS[idx + 1].pos.clone().add(ISLANDS[idx + 1].camOffset);
      const mid = dock.clone().lerp(nextDock, 0.5);
      mid.x += idx % 2 === 0 ? -16 : 16;
      mid.y += idx % 2 === 0 ? 5.8 : -5.8;
      pts.push(mid);
    }
  });
  return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
}

class GalaxyErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

// ---------------------------------------------------------------------------
// Procedural Textures (Star Flares, Building Windows, City Billboards, CRTs)
// ---------------------------------------------------------------------------
function createRoundGlowTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.65)");
  g.addColorStop(0.75, "rgba(255,255,255,0.12)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarFlareTexture() {
  const c = document.createElement("canvas");
  c.width = 96;
  c.height = 96;
  const ctx = c.getContext("2d");
  const cx = 48;
  const cy = 48;

  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 38);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.28, "rgba(255,255,255,0.65)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);

  // 4-point cartoon twinkle spike
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.beginPath();
  ctx.moveTo(cx, 6);
  ctx.quadraticCurveTo(cx + 5, cy - 5, 90, cy);
  ctx.quadraticCurveTo(cx + 5, cy + 5, cx, 90);
  ctx.quadraticCurveTo(cx - 5, cy + 5, 6, cy);
  ctx.quadraticCurveTo(cx - 5, cy - 5, cx, 6);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function noise2(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y, oct = 3) {
  let v = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < oct; i++) {
    v += amp * noise2(x * freq, y * freq);
    freq *= 2;
    amp *= 0.5;
  }
  return v;
}

function createStylizedPlanetTexture(type, palette) {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
  baseGrad.addColorStop(0, palette[2]);
  baseGrad.addColorStop(0.5, palette[1]);
  baseGrad.addColorStop(1, palette[0]);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  if (type === "banded" || type === "golden") {
    const stripes = [
      { y: 24, h: 24, col: palette[2], alpha: 0.78 },
      { y: 68, h: 32, col: palette[0], alpha: 0.54 },
      { y: 118, h: 22, col: "#fff7ed", alpha: 0.42 },
      { y: 158, h: 30, col: palette[0], alpha: 0.6 },
      { y: 204, h: 18, col: palette[2], alpha: 0.72 },
    ];
    stripes.forEach((s) => {
      ctx.fillStyle = s.col;
      ctx.globalAlpha = s.alpha;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const wave = Math.sin((x / w) * Math.PI * 4) * 5;
        if (x === 0) ctx.moveTo(x, s.y + wave);
        else ctx.lineTo(x, s.y + wave);
      }
      ctx.lineTo(w, s.y + s.h);
      ctx.lineTo(0, s.y + s.h);
      ctx.closePath();
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  } else if (type === "terran" || type === "aurora") {
    const blobs = [
      { x: 95, y: 95, rx: 62, ry: 34 },
      { x: 240, y: 140, rx: 84, ry: 44 },
      { x: 390, y: 88, rx: 68, ry: 38 },
      { x: 470, y: 165, rx: 45, ry: 26 },
      { x: 40, y: 180, rx: 42, ry: 22 },
    ];
    ctx.fillStyle = palette[2];
    ctx.globalAlpha = 0.9;
    blobs.forEach((b) => {
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.rx, b.ry, 0.15, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  } else {
    for (let i = 0; i < 22; i++) {
      const cx = (hash2(i, 3) * 0.84 + 0.08) * w;
      const cy = (hash2(i, 9) * 0.72 + 0.14) * h;
      const r = 10 + fbm(i, 2) * 26;
      ctx.fillStyle = i % 2 === 0 ? palette[0] : palette[2];
      ctx.globalAlpha = i % 2 === 0 ? 0.48 : 0.38;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 1.25, r, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createVibrantRingTexture(accentHex) {
  const w = 256;
  const h = 16;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  for (let x = 0; x < w; x++) {
    const t = x / w;
    const gap = Math.abs(t - 0.58) < 0.06 ? 0.12 : 1;
    const alpha = Math.sin(t * Math.PI) * gap * 0.9;
    ctx.fillStyle = x % 14 < 7 ? "#fef3c7" : accentHex;
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillRect(x, 0, 1, h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBuildingFacadeTexture(baseHex, litHex, accentHex) {
  const w = 128;
  const h = 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal trim bands
  for (let y = 14; y < h - 10; y += 22) {
    for (let x = 14; x < w - 14; x += 22) {
      const lit = hash2(x, y) > 0.28;
      ctx.fillStyle = lit ? (hash2(y, x) > 0.72 ? accentHex : litHex) : "rgba(0,0,0,0.45)";
      ctx.fillRect(x, y, 13, 12);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// High-DPI City Jumbotron Billboard Painter (All Island Info Lives INSIDE the 3D City!)
function drawCityBillboardCanvas(ctx, w, h, island, slideIdx) {
  const slide = island.slides[slideIdx % island.slides.length] || island.slides[0];

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0b0f22");
  bg.addColorStop(1, "#141a36");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle LED billboard grid
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  for (let y = 0; y < h; y += 8) ctx.fillRect(0, y, w, 2);

  // Neon Frame Border
  ctx.strokeStyle = island.accent;
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  // Header Ribbon
  ctx.fillStyle = island.accent;
  ctx.fillRect(36, 36, w - 72, 6);

  ctx.fillStyle = island.accent;
  ctx.font = "bold 26px monospace";
  ctx.textAlign = "left";
  ctx.fillText(`${slide.heading}   [${slideIdx + 1}/${island.slides.length}]`, 46, 90);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 62px 'Outfit', sans-serif";
  ctx.fillText(slide.title, 46, 168);

  ctx.fillStyle = "#fde68a";
  ctx.font = "bold 30px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(slide.subtitle, 46, 218);

  // Clean Separator
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.fillRect(46, 248, w - 92, 3);

  // Sharp Bulleted Info Lines
  let curY = 314;
  slide.lines.forEach((line) => {
    const isIndented = line.startsWith("   ");
    ctx.fillStyle = isIndented ? "#cbd5e1" : "#f8fafc";
    ctx.font = isIndented
      ? "500 26px 'Plus Jakarta Sans', sans-serif"
      : "700 30px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(line.trimStart(), isIndented ? 76 : 46, curY);
    curY += isIndented ? 50 : 62;
  });

  // City Billboard Footer Bar
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(36, h - 98, w - 72, 54);
  ctx.fillStyle = island.palette[2];
  ctx.font = "bold 24px monospace";
  ctx.fillText(`${island.cityName.toUpperCase()} // LIVE DISPLAY`, 56, h - 63);
}

// Clear Physical Slanted Button Cap Texture (Visible Labels on 3D Dashboard!)
function createButtonCapTexture(text, bgHex, fgHex) {
  const w = 256;
  const h = 112;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, w, h);

  // Inner embossed highlight frame
  ctx.strokeStyle = "rgba(255,255,255,0.42)";
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  ctx.fillStyle = fgHex;
  ctx.font = "900 42px 'Outfit', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2 + 2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Cockpit Monitor Painters
function drawRadarCanvas(ctx, w, h, sweepAngle, activeIdx, inTransit) {
  ctx.fillStyle = "#081712";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(52, 211, 153, 0.18)";
  ctx.lineWidth = 1.5;
  for (let gx = 32; gx < w; gx += 36) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 28; gy < h; gy += 36) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  const cx = w * 0.5;
  const cy = h * 0.46;
  const maxR = Math.min(w, h) * 0.37;

  [0.33, 0.66, 1.0].forEach((s) => {
    ctx.strokeStyle = "rgba(110, 231, 183, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * s, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(sweepAngle);
  const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, maxR);
  grad.addColorStop(0, "rgba(52, 211, 153, 0.48)");
  grad.addColorStop(1, "rgba(16, 185, 129, 0.08)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, maxR, -0.42, 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#6ee7b7";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(0.12) * maxR, Math.sin(0.12) * maxR);
  ctx.stroke();
  ctx.restore();

  ISLANDS.forEach((isl, idx) => {
    const bx = cx + (isl.radarBlip.x - 0.5) * maxR * 1.9;
    const by = cy + (isl.radarBlip.y - 0.5) * maxR * 1.65;
    const isActive = idx === activeIdx;
    ctx.fillStyle = isActive ? "#ff6b2b" : "#34d399";
    ctx.beginPath();
    ctx.arc(bx, by, isActive ? 7 : 4, 0, Math.PI * 2);
    ctx.fill();
    if (isActive) {
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(bx, by, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
  });

  ctx.fillStyle = "#ecfdf5";
  ctx.font = "bold 17px monospace";
  ctx.textAlign = "center";
  ctx.fillText(
    inTransit ? `WARP -> CITY 0${activeIdx + 1}` : `TARGET // 0${activeIdx + 1} ${ISLANDS[activeIdx].cityTheme.toUpperCase()}`,
    cx,
    h - 18
  );
}

function drawSideMonitorCanvas(ctx, w, h, side, island, autopilot) {
  ctx.fillStyle = "#0e1226";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(255,255,255,0.03)";
  for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);

  ctx.fillStyle = island.accent;
  ctx.fillRect(14, 14, w - 28, 8);

  if (side === "left") {
    ctx.fillStyle = "#fde68a";
    ctx.font = "bold 19px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`ISLAND ${island.code}/06`, 20, 52);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(island.cityName, 20, 90);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "bold 19px sans-serif";
    ctx.fillText(island.leftTitle, 20, 124);

    const padY = 148;
    const cols = 4;
    const cellW = (w - 40 - (cols - 1) * 8) / cols;
    const keys = ["#ff7a45", "#fbbf24", "#38bdf8", "#34d399", "#a78bfa", "#f87171", "#f472b6", "#facc15"];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = keys[(r * cols + c) % keys.length];
        ctx.beginPath();
        ctx.roundRect(20 + c * (cellW + 8), padY + r * 38, cellW, 30, 6);
        ctx.fill();
      }
    }
  } else {
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 19px monospace";
    ctx.textAlign = "left";
    ctx.fillText("CITY DOCKING", 20, 52);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("CLICK ISLAND TO LAND", 20, 88);

    ctx.fillStyle = autopilot ? "#34d399" : "#fbbf24";
    ctx.font = "bold 19px monospace";
    ctx.fillText(autopilot ? "AUTO CRUISE: ON" : "MANUAL HELM", 20, 122);

    const baseY = 212;
    for (let i = 0; i < 8; i++) {
      const barH = 22 + Math.abs(Math.sin(i * 1.4 + Number(island.code))) * 44;
      ctx.fillStyle = i % 2 === 0 ? island.accent : "#7dd3fc";
      ctx.beginPath();
      ctx.roundRect(22 + i * 32, baseY - barH, 22, barH, 5);
      ctx.fill();
    }
  }
}

// ---------------------------------------------------------------------------
// Rich Multi-Layer Galaxy + Twinkling Stars + Asteroids + Satellites + Comets
// ---------------------------------------------------------------------------
const DetailedSpaceObstacles = memo(function DetailedSpaceObstacles({ curve, circleSprite, starFlareSprite }) {
  const cometRef = useRef(null);
  const satRefs = useRef([]);
  const rockRefs = useRef([]);

  const { starGeo, flareGeo, nebGeo, trailGeo, obstacles } = useMemo(() => {
    // 1. Dense Starfield (2,600 varied colors along route)
    const count = 2600;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colors = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#fde68a"),
      new THREE.Color("#fdba74"),
      new THREE.Color("#7dd3fc"),
      new THREE.Color("#e879f9"),
    ];
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const anchor = curve.getPoint(Math.random());
      const r = 10 + Math.pow(Math.random(), 0.6) * 86;
      const a = Math.random() * Math.PI * 2;
      pos[i3] = anchor.x + Math.cos(a) * r;
      pos[i3 + 1] = anchor.y + Math.sin(a) * r * 0.72;
      pos[i3 + 2] = anchor.z + (Math.random() - 0.5) * 68;
      const c = colors[i % colors.length];
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    sGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));

    // 2. Hero 4-Point Cartoon Twinkle Stars (320 bright flares!)
    const fCount = 320;
    const fPos = new Float32Array(fCount * 3);
    const fCol = new Float32Array(fCount * 3);
    for (let i = 0; i < fCount; i++) {
      const i3 = i * 3;
      const anchor = curve.getPoint(Math.random());
      const r = 12 + Math.random() * 68;
      const a = Math.random() * Math.PI * 2;
      fPos[i3] = anchor.x + Math.cos(a) * r;
      fPos[i3 + 1] = anchor.y + Math.sin(a) * r * 0.7;
      fPos[i3 + 2] = anchor.z + (Math.random() - 0.5) * 44;
      const c = colors[i % colors.length];
      fCol[i3] = c.r;
      fCol[i3 + 1] = c.g;
      fCol[i3 + 2] = c.b;
    }
    const flGeo = new THREE.BufferGeometry();
    flGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
    flGeo.setAttribute("color", new THREE.BufferAttribute(fCol, 3));

    // 3. Swirling Spiral Galactic Nebula Clouds
    const nCount = 420;
    const nPos = new Float32Array(nCount * 3);
    const nCol = new Float32Array(nCount * 3);
    const nColors = [
      new THREE.Color("#f97316"),
      new THREE.Color("#6366f1"),
      new THREE.Color("#ec4899"),
      new THREE.Color("#06b6d4"),
      new THREE.Color("#fbbf24"),
    ];
    for (let i = 0; i < nCount; i++) {
      const i3 = i * 3;
      const p = curve.getPoint(i / nCount);
      const rad = 11 + (i % 5) * 6.5;
      const a = (i / nCount) * 22 + (i % 4);
      nPos[i3] = p.x + Math.cos(a) * rad;
      nPos[i3 + 1] = p.y + Math.sin(a) * rad * 0.58;
      nPos[i3 + 2] = p.z + (Math.random() - 0.5) * 24;
      const c = nColors[i % nColors.length];
      nCol[i3] = c.r;
      nCol[i3 + 1] = c.g;
      nCol[i3 + 2] = c.b;
    }
    const nbGeo = new THREE.BufferGeometry();
    nbGeo.setAttribute("position", new THREE.BufferAttribute(nPos, 3));
    nbGeo.setAttribute("color", new THREE.BufferAttribute(nCol, 3));

    // 4. Dotted Luminous Route Guideway Connecting All Islands
    const routePts = curve.getPoints(260);
    const trGeo = new THREE.BufferGeometry().setFromPoints(routePts);

    // 5. Detailed Rocky Ore Asteroids, Relay Satellites & Waypoint Rings
    const obsList = [];
    for (let i = 0; i < 36; i++) {
      const t = ((i + 0.5) / 36) * 0.94 + 0.03;
      const anchor = curve.getPoint(t);
      const side = i % 2 === 0 ? 1 : -1;
      const rad = 4.6 + (i % 4) * 2.4;
      const angle = i * 1.45;
      obsList.push({
        type: i % 5 === 0 ? "satellite" : i % 6 === 0 ? "gate" : "asteroid",
        position: [
          anchor.x + side * rad * Math.cos(angle * 0.5),
          anchor.y + Math.sin(angle) * 2.8,
          anchor.z - 2,
        ],
        scale: 0.32 + (i % 3) * 0.14,
        rot: [i * 0.7, i * 0.5, 0],
        veinColor: i % 3 === 0 ? "#ff7a45" : i % 3 === 1 ? "#38bdf8" : "#fbbf24",
      });
    }

    return { starGeo: sGeo, flareGeo: flGeo, nebGeo: nbGeo, trailGeo: trGeo, obstacles: obsList };
  }, [curve]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    rockRefs.current.forEach((rk, i) => {
      if (!rk) return;
      rk.rotation.x += dt * (0.35 + (i % 3) * 0.12);
      rk.rotation.y += dt * 0.45;
    });
    satRefs.current.forEach((sat, i) => {
      if (!sat) return;
      sat.rotation.y += dt * 0.6;
      sat.position.y += Math.sin(t * 1.6 + i) * 0.002;
    });
    if (cometRef.current) {
      const cycle = ((t * 0.12) % 1);
      cometRef.current.position.set(
        THREE.MathUtils.lerp(-42, 46, cycle),
        THREE.MathUtils.lerp(18, -14, cycle),
        THREE.MathUtils.lerp(-35, -140, cycle)
      );
    }
  });

  useEffect(() => {
    return () => {
      starGeo.dispose();
      flareGeo.dispose();
      nebGeo.dispose();
      trailGeo.dispose();
    };
  }, [starGeo, flareGeo, nebGeo, trailGeo]);

  return (
    <group>
      <points geometry={starGeo}>
        <pointsMaterial
          size={0.42}
          map={circleSprite}
          vertexColors
          transparent
          alphaTest={0.01}
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points geometry={flareGeo}>
        <pointsMaterial
          size={1.25}
          map={starFlareSprite}
          vertexColors
          transparent
          alphaTest={0.01}
          opacity={0.92}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points geometry={nebGeo}>
        <pointsMaterial
          size={9.5}
          map={circleSprite}
          vertexColors
          transparent
          alphaTest={0.01}
          opacity={0.2}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Luminous Flight Corridor Stardust Guide */}
      <points geometry={trailGeo}>
        <pointsMaterial
          size={0.22}
          map={circleSprite}
          color="#fb923c"
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Streaking Shooting Comet */}
      <group ref={cometRef} rotation={[0, 0, -0.5]}>
        <mesh>
          <sphereGeometry args={[0.45, 14, 14]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
        <mesh position={[-3.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.45, 6.4, 12]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.42} />
        </mesh>
      </group>

      {/* Detailed Asteroids, Solar Satellites & Flight Waypoint Gates */}
      {obstacles.map((ob, idx) => {
        if (ob.type === "satellite") {
          return (
            <group
              key={idx}
              ref={(el) => {
                satRefs.current[idx] = el;
              }}
              position={ob.position}
              rotation={ob.rot}
            >
              <mesh>
                <cylinderGeometry args={[0.28, 0.28, 0.65, 12]} />
                <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.5} />
              </mesh>
              <mesh position={[0.75, 0, 0]}>
                <boxGeometry args={[0.9, 0.04, 0.42]} />
                <meshStandardMaterial color="#2563eb" roughness={0.3} />
              </mesh>
              <mesh position={[-0.75, 0, 0]}>
                <boxGeometry args={[0.9, 0.04, 0.42]} />
                <meshStandardMaterial color="#2563eb" roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.48, 0]}>
                <sphereGeometry args={[0.1, 10, 10]} />
                <meshBasicMaterial color={ob.veinColor} />
              </mesh>
            </group>
          );
        }

        if (ob.type === "gate") {
          return (
            <group key={idx} position={ob.position} rotation={[0, 0.25, 0]}>
              <mesh>
                <torusGeometry args={[1.4, 0.08, 12, 32]} />
                <meshStandardMaterial color="#cbd5e1" emissive={ob.veinColor} emissiveIntensity={0.35} />
              </mesh>
              <mesh position={[1.4, 0, 0]}>
                <sphereGeometry args={[0.15, 10, 10]} />
                <meshBasicMaterial color={ob.veinColor} />
              </mesh>
            </group>
          );
        }

        // Multi-part Detailed Ore-Vein Cratered Asteroid Obstacle
        return (
          <group
            key={idx}
            ref={(el) => {
              rockRefs.current[idx] = el;
            }}
            position={ob.position}
            rotation={ob.rot}
            scale={ob.scale}
          >
            <mesh>
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color="#475569" roughness={0.65} flatShading />
            </mesh>
            <mesh position={[0.65, 0.4, 0.35]} scale={0.42}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={ob.veinColor}
                emissive={ob.veinColor}
                emissiveIntensity={0.65}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[-0.72, -0.3, -0.3]} scale={0.35}>
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color="#64748b" roughness={0.7} flatShading />
            </mesh>
          </group>
        );
      })}
    </group>
  );
});

// ---------------------------------------------------------------------------
// Miniature 3D City Crown Visible on Each Planet from Orbit
// ---------------------------------------------------------------------------
function OrbitCityCrown({ island }) {
  const R = island.radius;
  const theme = island.cityTheme;

  return (
    <group position={[0, R * 0.56, R * 0.44]} rotation={[0.32, 0, 0]} scale={0.66}>
      {/* Sculpted City Island Base Plate */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[1.55, 0.9, 0.36, 20]} />
        <meshStandardMaterial color={island.cityGround} roughness={0.6} />
      </mesh>

      {theme === "dragon" && (
        <>
          {/* Tiered Dragon Pagoda Skyline */}
          {[-0.65, 0, 0.7].map((px, i) => (
            <group key={i} position={[px, i === 1 ? 0.35 : 0.18, i === 1 ? 0.1 : -0.2]}>
              <mesh>
                <boxGeometry args={[0.38, i === 1 ? 0.75 : 0.48, 0.38]} />
                <meshStandardMaterial color="#b91c1c" />
              </mesh>
              <mesh position={[0, i === 1 ? 0.48 : 0.32, 0]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[0.42, 0.24, 4]} />
                <meshStandardMaterial color="#fbbf24" emissive="#ea580c" emissiveIntensity={0.3} />
              </mesh>
              {i === 1 && (
                <mesh position={[0, 0.72, 0]} rotation={[0, Math.PI / 4, 0]}>
                  <coneGeometry args={[0.3, 0.22, 4]} />
                  <meshStandardMaterial color="#fde047" />
                </mesh>
              )}
            </group>
          ))}
        </>
      )}

      {theme === "sky" && (
        <>
          {/* White Marble Cloud Domes */}
          {[-0.6, 0, 0.65].map((px, i) => (
            <group key={i} position={[px, 0.15, i === 1 ? 0.15 : -0.15]}>
              <mesh>
                <cylinderGeometry args={[0.22, 0.26, i === 1 ? 0.65 : 0.42, 16]} />
                <meshStandardMaterial color="#f8fafc" />
              </mesh>
              <mesh position={[0, i === 1 ? 0.36 : 0.24, 0]}>
                <sphereGeometry args={[0.22, 14, 14]} />
                <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.4} />
              </mesh>
            </group>
          ))}
        </>
      )}

      {theme === "cyber" && (
        <>
          {/* Neon Grid Cyber Towers */}
          {[-0.78, -0.28, 0.26, 0.78].map((px, i) => (
            <group key={i} position={[px, 0.25 + (i % 2) * 0.18, i === 1 ? 0.2 : -0.1]}>
              <mesh>
                <boxGeometry args={[0.34, 0.6 + (i % 2) * 0.45, 0.34]} />
                <meshStandardMaterial color="#1e1b4b" />
              </mesh>
              <mesh position={[0, 0.25 + (i % 2) * 0.16, 0]}>
                <boxGeometry args={[0.36, 0.08, 0.36]} />
                <meshBasicMaterial color={i % 2 === 0 ? "#22d3ee" : "#ff6b2b"} />
              </mesh>
            </group>
          ))}
        </>
      )}

      {theme === "crystal" && (
        <>
          {/* Amethyst Crystal Spires */}
          {[-0.62, 0, 0.62].map((px, i) => (
            <mesh
              key={i}
              position={[px, 0.3 + (i === 1 ? 0.22 : 0), i === 1 ? 0.15 : -0.1]}
              rotation={[0.1 * (i - 1), 0, -0.12 * (i - 1)]}
            >
              <octahedronGeometry args={[i === 1 ? 0.45 : 0.3, 0]} />
              <meshStandardMaterial color="#c4b5fd" emissive="#8b5cf6" emissiveIntensity={0.6} />
            </mesh>
          ))}
        </>
      )}

      {theme === "forge" && (
        <>
          {/* Brass Towers + Gear Ring */}
          {[-0.55, 0.55].map((px, i) => (
            <mesh key={i} position={[px, 0.3, 0]}>
              <cylinderGeometry args={[0.16, 0.24, 0.72, 12]} />
              <meshStandardMaterial color="#d97706" metalness={0.5} roughness={0.35} />
            </mesh>
          ))}
          <mesh position={[0, 0.55, 0]}>
            <torusGeometry args={[0.42, 0.07, 10, 24]} />
            <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.4} />
          </mesh>
        </>
      )}

      {theme === "harbor" && (
        <>
          {/* Glass Conservatory Domes + Lighthouse */}
          <mesh position={[0, 0.48, 0]}>
            <cylinderGeometry args={[0.14, 0.22, 0.96, 16]} />
            <meshStandardMaterial color="#ecfdf5" />
          </mesh>
          <mesh position={[0, 1.0, 0]}>
            <sphereGeometry args={[0.18, 14, 14]} />
            <meshBasicMaterial color="#34d399" />
          </mesh>
        </>
      )}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Planet Island in Orbit (With City Crown & Direct Click-to-Zoom Into City)
// ---------------------------------------------------------------------------
const CartoonPlanetIsland = memo(function CartoonPlanetIsland({ island, ringTex, isActive, onEnterCity }) {
  const planetRef = useRef(null);
  const orbitRef = useRef(null);
  const portalRef = useRef(null);

  const surfaceTex = useMemo(
    () => createStylizedPlanetTexture(island.planetType, island.palette),
    [island.planetType, island.palette]
  );

  useEffect(() => () => surfaceTex.dispose(), [surfaceTex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (planetRef.current) {
      planetRef.current.rotation.y += dt * 0.14;
      planetRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y += dt * 0.42;
    }
    if (portalRef.current) {
      portalRef.current.rotation.z += dt * 0.7;
      portalRef.current.scale.setScalar(1 + Math.sin(t * 3) * 0.06);
    }
  });

  const R = island.radius;

  return (
    <group position={island.pos}>
      <pointLight position={[R * 2.5, R * 2, R * 3]} intensity={2.8} distance={34} color="#fffbeb" />

      <group
        ref={planetRef}
        onClick={(e) => {
          if (isActive) {
            e.stopPropagation();
            onEnterCity?.();
          }
        }}
        onPointerOver={() => {
          if (isActive) document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
      >
        <mesh>
          <sphereGeometry args={[R, 40, 30]} />
          <meshStandardMaterial
            map={surfaceTex}
            roughness={0.48}
            metalness={0.05}
            emissive={island.palette[0]}
            emissiveIntensity={0.24}
          />
        </mesh>

        <OrbitCityCrown island={island} />

        <mesh scale={1.1}>
          <sphereGeometry args={[R, 32, 24]} />
          <meshBasicMaterial
            color={island.accent}
            transparent
            opacity={0.2}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {isActive && (
        <mesh
          ref={portalRef}
          position={[0, 0, R * 1.38]}
          onClick={(e) => {
            e.stopPropagation();
            onEnterCity?.();
          }}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "";
          }}
        >
          <torusGeometry args={[0.74, 0.048, 12, 42]} />
          <meshBasicMaterial color={island.accent} transparent opacity={0.88} />
        </mesh>
      )}

      {island.hasRings && (
        <mesh rotation={[Math.PI / 2.35, 0.25, 0]}>
          <ringGeometry args={[R * 1.32, R * 2.25, 64]} />
          <meshBasicMaterial map={ringTex} side={THREE.DoubleSide} transparent opacity={0.92} depthWrite={false} />
        </mesh>
      )}

      <group ref={orbitRef}>
        <mesh position={[R * 1.68, 0.35, -0.4]}>
          <sphereGeometry args={[0.34, 18, 18]} />
          <meshStandardMaterial color="#fde68a" emissive={island.accent} emissiveIntensity={0.35} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
});

// ---------------------------------------------------------------------------
// 6 Unique Modeled 3D City-Islands + Giant In-City Billboard Screen!
// Zooms smoothly INTO the city when planet is clicked; info lives ON the city!
// ---------------------------------------------------------------------------
const CITY_STOPS = [
  {
    buildingPos: new THREE.Vector3(-10.2, -2.8, -14.5),
    buildingRotY: 0.34,
    camPos: new THREE.Vector3(-3.2, 1.9, 1.8),
    camLook: new THREE.Vector3(-9.4, 1.5, -14.2),
  },
  {
    buildingPos: new THREE.Vector3(10.6, -2.8, -18.5),
    buildingRotY: -0.36,
    camPos: new THREE.Vector3(3.2, 2.0, -2.2),
    camLook: new THREE.Vector3(9.8, 1.5, -18.2),
  },
  {
    buildingPos: new THREE.Vector3(7.2, -2.8, -31.5),
    buildingRotY: -0.22,
    camPos: new THREE.Vector3(1.4, 2.1, -15.0),
    camLook: new THREE.Vector3(6.8, 1.5, -31.2),
  },
  {
    buildingPos: new THREE.Vector3(-9.4, -2.8, -29.0),
    buildingRotY: 0.28,
    camPos: new THREE.Vector3(-3.0, 2.0, -12.6),
    camLook: new THREE.Vector3(-9.0, 1.5, -28.8),
  },
];

function CityDisplayBuilding({
  island,
  stopIdx,
  stop,
  tex,
  facadeTex,
  isActive,
  onSelectSlide,
}) {
  const theme = island.cityTheme;
  const roofColor =
    theme === "dragon"
      ? "#dc2626"
      : theme === "sky"
        ? "#38bdf8"
        : theme === "cyber"
          ? "#22d3ee"
          : theme === "crystal"
            ? "#a855f7"
            : theme === "forge"
              ? "#f59e0b"
              : "#10b981";

  const bodyColor =
    theme === "dragon"
      ? "#7f1d1d"
      : theme === "sky"
        ? "#f1f5f9"
        : theme === "cyber"
          ? "#1e1b4b"
          : theme === "crystal"
            ? "#2e1065"
            : theme === "forge"
              ? "#78350f"
              : "#064e3b";

  return (
    <group position={stop.buildingPos.toArray()} rotation={[0, stop.buildingRotY, 0]}>
      {/* Game-Like Stepped Architectural Pedestal + Streetlamps */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[10.4, 0.6, 6.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[9.4, 0.35, 5.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.4} />
      </mesh>
      {[-4.7, 4.7].map((lx, i) => (
        <group key={`lamp-${i}`} position={[lx, 0.6, 2.5]}>
          <mesh position={[0, 1.0, 0]}>
            <cylinderGeometry args={[0.07, 0.1, 2.0, 8]} />
            <meshStandardMaterial color="#334155" metalness={0.6} />
          </mesh>
          <mesh position={[0, 2.08, 0]}>
            <sphereGeometry args={[0.2, 10, 10]} />
            <meshBasicMaterial color={isActive ? island.accent : "#fde047"} />
          </mesh>
        </group>
      ))}

      {/* Main Theme Building Structure Behind Screen */}
      <mesh position={[0, 4.3, -0.6]}>
        <boxGeometry args={[8.4, 6.8, 3.6]} />
        <meshStandardMaterial
          map={theme === "cyber" || theme === "crystal" ? facadeTex : null}
          color={bodyColor}
          roughness={0.42}
          metalness={theme === "forge" ? 0.55 : 0.22}
        />
      </mesh>

      {/* Architectural Side Buttress Pillars + Glowing Side Strip Windows */}
      {[-4.3, 4.3].map((px, i) => (
        <group key={i} position={[px, 4.3, 0.5]}>
          <mesh>
            <boxGeometry args={[0.78, 6.8, 1.45]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.4} />
          </mesh>
          {[-1.8, -0.4, 1.0, 2.4].map((wy, wi) => (
            <mesh key={wi} position={[px > 0 ? 0.41 : -0.41, wy, 0]}>
              <boxGeometry args={[0.05, 0.36, 0.85]} />
              <meshBasicMaterial color={wi % 2 === 0 ? roofColor : "#fde047"} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Themed Roof Crown (Pagoda Tier / Glass Dome / Cyber Spire / Crystal / Forge / Beacon) */}
      {theme === "dragon" && (
        <mesh position={[0, 8.35, -0.6]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[6.4, 1.8, 4]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.35} metalness={0.3} />
        </mesh>
      )}
      {theme === "sky" && (
        <mesh position={[0, 7.8, -0.6]} scale={[1.4, 0.8, 1]}>
          <sphereGeometry args={[2.8, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} roughness={0.2} />
        </mesh>
      )}
      {(theme === "cyber" || theme === "harbor") && (
        <group position={[0, 7.8, -0.6]}>
          <mesh>
            <boxGeometry args={[6.6, 0.55, 2.6]} />
            <meshBasicMaterial color={roofColor} />
          </mesh>
          <mesh position={[0, 1.4, 0]}>
            <cylinderGeometry args={[0.08, 0.14, 2.4, 10]} />
            <meshBasicMaterial color="#f8fafc" />
          </mesh>
        </group>
      )}
      {theme === "crystal" && (
        <mesh position={[0, 8.9, -0.6]}>
          <octahedronGeometry args={[1.65, 0]} />
          <meshStandardMaterial color="#e9d5ff" emissive="#9333ea" emissiveIntensity={0.65} roughness={0.18} />
        </mesh>
      )}
      {theme === "forge" && (
        <group position={[0, 8.2, -0.6]}>
          <mesh position={[-2.6, 0.6, 0]}>
            <cylinderGeometry args={[0.55, 0.75, 2.2, 14]} />
            <meshStandardMaterial color="#b45309" metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[2.6, 0.6, 0]}>
            <cylinderGeometry args={[0.55, 0.75, 2.2, 14]} />
            <meshStandardMaterial color="#b45309" metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[5.8, 0.4, 2.2]} />
            <meshBasicMaterial color="#fb923c" />
          </mesh>
        </group>
      )}

      {/* Integrated Architectural Facade Screen Mounted Directly on the Building */}
      <group position={[0, 4.35, 1.38]}>
        <RoundedBox args={[7.7, 4.75, 0.35]} radius={0.16}>
          <meshStandardMaterial color="#090d16" roughness={0.3} metalness={0.6} />
        </RoundedBox>
        <RoundedBox args={[7.92, 4.96, 0.22]} radius={0.18} position={[0, 0, -0.06]}>
          <meshBasicMaterial color={isActive ? island.accent : "#334155"} />
        </RoundedBox>
        <mesh
          position={[0, 0, 0.2]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectSlide?.(stopIdx);
          }}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "";
          }}
        >
          <planeGeometry args={[7.35, 4.42]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
}

const ModeledCityWorld = memo(function ModeledCityWorld({ island, slideIdx, onSelectSlide, circleSprite }) {
  const shuttleRefs = useRef([]);
  const monorailRef = useRef(null);
  const gearRef = useRef(null);
  const gear2Ref = useRef(null);
  const radarDishRef = useRef(null);
  const crystalRefs = useRef([]);
  const lanternsRef = useRef([]);

  const billboardTextures = useMemo(() => {
    return island.slides.map((_, idx) => {
      const c = document.createElement("canvas");
      c.width = 1280;
      c.height = 800;
      const ctx = c.getContext("2d");
      drawCityBillboardCanvas(ctx, 1280, 800, island, idx);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return tex;
    });
  }, [island]);

  const facadeTex = useMemo(
    () => createBuildingFacadeTexture(island.cityGround, island.palette[2], island.accent),
    [island]
  );

  const cityParticlePositions = useMemo(() => {
    const arr = new Float32Array(110 * 3);
    for (let i = 0; i < 110; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 48;
      arr[i * 3 + 1] = -2 + Math.random() * 18;
      arr[i * 3 + 2] = -2 - Math.random() * 34;
    }
    return arr;
  }, []);

  useEffect(() => {
    return () => {
      billboardTextures.forEach((tex) => tex.dispose());
      facadeTex.dispose();
    };
  }, [billboardTextures, facadeTex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (monorailRef.current) monorailRef.current.rotation.y += dt * 0.5;
    if (gearRef.current) gearRef.current.rotation.z += dt * 0.45;
    if (gear2Ref.current) gear2Ref.current.rotation.z -= dt * 0.65;
    if (radarDishRef.current) radarDishRef.current.rotation.y = Math.sin(t * 0.7) * 0.75;

    crystalRefs.current.forEach((cr, i) => {
      if (cr) {
        cr.rotation.y += dt * (0.4 + i * 0.12);
        cr.position.y += Math.sin(t * 1.6 + i) * 0.005;
      }
    });

    lanternsRef.current.forEach((lt, i) => {
      if (lt) lt.position.y += Math.sin(t * 1.5 + i * 0.9) * 0.006;
    });

    // Animated city hover-shuttles roaming continuously along streets & airways!
    shuttleRefs.current.forEach((sh, idx) => {
      if (!sh) return;
      const loopT = t * (0.35 + idx * 0.08) + idx * 2.1;
      if (idx % 2 === 0) {
        sh.position.x = Math.sin(loopT) * 17;
        sh.position.z = -18 + (idx === 0 ? 1.4 : -1.4);
        sh.rotation.y = Math.cos(loopT) >= 0 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        sh.position.x = idx === 1 ? -1.4 : 1.4;
        sh.position.z = -18 + Math.sin(loopT) * 14;
        sh.rotation.y = Math.cos(loopT) >= 0 ? 0 : Math.PI;
      }
    });
  });

  const theme = island.cityTheme;

  return (
    <group>
      <ambientLight intensity={1.15} color="#fff7ed" />
      <hemisphereLight args={[island.accent, island.cityGround, 1.15]} />
      <directionalLight position={[16, 26, 16]} intensity={1.65} color="#fffbeb" />
      <pointLight position={[0, 6, -16]} intensity={2.4} distance={54} color={island.accent} />

      {/* Expansive Island City Plateau + Illuminated Boulevard Crossroads */}
      <group position={[0, -4.4, -22]}>
        <mesh>
          <cylinderGeometry args={[36, 26, 3.4, 56]} />
          <meshStandardMaterial color={island.cityGround} roughness={0.72} />
        </mesh>
        <mesh position={[0, 1.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[34.8, 35.9, 64]} />
          <meshBasicMaterial color={island.accent} transparent opacity={0.62} />
        </mesh>

        {/* Cross-City Main Avenues + Center Plaza Roundabout */}
        <mesh position={[0, 1.73, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[62, 4.4]} />
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.73, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <planeGeometry args={[58, 4.4]} />
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.74, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.8, 4.6, 36]} />
          <meshBasicMaterial color={island.palette[2]} transparent opacity={0.75} />
        </mesh>
      </group>

      {/* Roaming City Hover Shuttles */}
      {[0, 1, 2, 3].map((idx) => (
        <group
          key={idx}
          ref={(el) => {
            shuttleRefs.current[idx] = el;
          }}
          position={[0, -2.1 + (idx % 2) * 0.4, -18]}
        >
          <mesh>
            <boxGeometry args={[0.65, 0.32, 1.45]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.72]}>
            <boxGeometry args={[0.5, 0.14, 0.1]} />
            <meshBasicMaterial color={island.accent} />
          </mesh>
        </group>
      ))}

      {/* DISTRICT BUILDING DISPLAYS (Each Stop on a Separate City Building!) */}
      {island.slides.map((_, idx) => {
        const stop = CITY_STOPS[idx % CITY_STOPS.length];
        return (
          <CityDisplayBuilding
            key={idx}
            island={island}
            stopIdx={idx}
            stop={stop}
            tex={billboardTextures[idx]}
            facadeTex={facadeTex}
            isActive={idx === slideIdx}
            onSelectSlide={onSelectSlide}
          />
        );
      })}

      {/* SURROUNDING DISTINCT 3D CITY SKYLINE & ANIMATED LANDMARKS PER ISLAND */}
      <group position={[0, -2.8, -18]}>
        {theme === "dragon" && (
          <group>
            {/* Golden River Canal + Arched Red Wooden Village Bridge */}
            <mesh position={[0, 0.04, -2]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[56, 3.6]} />
              <meshBasicMaterial color="#f59e0b" transparent opacity={0.35} />
            </mesh>
            <mesh position={[0, 0.65, -2]}>
              <boxGeometry args={[4.6, 0.28, 4.4]} />
              <meshStandardMaterial color="#dc2626" roughness={0.45} />
            </mesh>

            {/* Torii Archways Across Avenue */}
            {[-5.4, 5.4].map((az, idx) => (
              <group key={idx} position={[0, 0, az]}>
                <mesh position={[-2.2, 2.1, 0]}>
                  <cylinderGeometry args={[0.22, 0.26, 4.2, 12]} />
                  <meshStandardMaterial color="#dc2626" roughness={0.45} />
                </mesh>
                <mesh position={[2.2, 2.1, 0]}>
                  <cylinderGeometry args={[0.22, 0.26, 4.2, 12]} />
                  <meshStandardMaterial color="#dc2626" roughness={0.45} />
                </mesh>
                <mesh position={[0, 4.2, 0]}>
                  <boxGeometry args={[5.6, 0.38, 0.5]} />
                  <meshStandardMaterial color="#fbbf24" roughness={0.35} />
                </mesh>
              </group>
            ))}

            {/* Village Pagoda Cottages & Stylized Bonsai Trees */}
            {[
              [-18, 0, 4, 1.1],
              [17, 0, 5, 1.05],
              [-16, 0, -13, 1.2],
              [19, 0, -12, 1.15],
              [-4.5, 0, 9, 0.8],
              [4.5, 0, -10, 0.85],
            ].map(([bx, by, bz, sc], i) => (
              <group key={i} position={[bx, by, bz]} scale={sc}>
                {[0, 1.6, 3.0].map((ty, tier) => (
                  <group key={tier} position={[0, ty, 0]}>
                    <mesh position={[0, 0.75, 0]}>
                      <boxGeometry args={[2.5 - tier * 0.45, 1.4, 2.5 - tier * 0.45]} />
                      <meshStandardMaterial color="#991b1b" roughness={0.5} />
                    </mesh>
                    <mesh position={[0, 1.6, 0]} rotation={[0, Math.PI / 4, 0]}>
                      <coneGeometry args={[2.3 - tier * 0.4, 0.7, 4]} />
                      <meshStandardMaterial color="#fbbf24" metalness={0.3} roughness={0.35} />
                    </mesh>
                  </group>
                ))}
              </group>
            ))}

            {[
              [-6.5, 0, 6.5],
              [6.5, 0, 6.5],
              [-14.5, 0, -4],
              [14.5, 0, -4],
            ].map(([tx, ty, tz], i) => (
              <group key={`tree-${i}`} position={[tx, ty, tz]}>
                <mesh position={[0, 1.1, 0]}>
                  <cylinderGeometry args={[0.18, 0.28, 2.2, 8]} />
                  <meshStandardMaterial color="#78350f" roughness={0.8} />
                </mesh>
                <mesh position={[0, 2.5, 0]}>
                  <sphereGeometry args={[1.05, 12, 12]} />
                  <meshStandardMaterial color="#fb7185" roughness={0.6} />
                </mesh>
              </group>
            ))}

            {/* Animated Dragon Serpent Arch */}
            {Array.from({ length: 14 }, (_, idx) => {
              const a = (idx / 13) * Math.PI;
              return (
                <mesh key={idx} position={[Math.cos(a) * 14, 7.6 + Math.sin(a * 2) * 1.4, -2 - Math.sin(a) * 4]}>
                  <sphereGeometry args={[idx === 13 ? 0.9 : 0.55, 14, 14]} />
                  <meshStandardMaterial
                    color={idx === 13 ? "#fbbf24" : idx % 2 === 0 ? "#dc2626" : "#f59e0b"}
                    emissive="#ea580c"
                    emissiveIntensity={0.45}
                  />
                </mesh>
              );
            })}

            {/* Floating Lanterns */}
            {[
              [-3, 5.2, 2],
              [4, 5.8, -5],
              [-12, 6.4, -4],
              [12, 6.2, 2],
            ].map((lp, idx) => (
              <mesh
                key={idx}
                ref={(el) => {
                  lanternsRef.current[idx] = el;
                }}
                position={lp}
              >
                <cylinderGeometry args={[0.35, 0.28, 0.75, 12]} />
                <meshBasicMaterial color={idx % 2 === 0 ? "#fb923c" : "#fde047"} />
              </mesh>
            ))}
          </group>
        )}

        {theme === "sky" && (
          <group>
            {/* Floating Cloud Haven Village Cottages, Windmills & Sky-Domes */}
            {[
              [-17, 0, 4, 4.2],
              [16, 0, 5, 4.6],
              [-15, 0, -12, 5.4],
              [18, 0, -10, 4.8],
              [0, 0, -16, 6.2],
              [-5, 0, 8, 2.8],
              [5.5, 0, -8, 3.0],
            ].map(([sx, sy, sz, sh], i) => (
              <group key={i} position={[sx, sy, sz]}>
                <mesh position={[0, sh / 2, 0]}>
                  <cylinderGeometry args={[1.5, 1.8, sh, 20]} />
                  <meshStandardMaterial color="#f8fafc" roughness={0.35} />
                </mesh>
                <mesh position={[0, sh + 0.3, 0]}>
                  <sphereGeometry args={[1.55, 20, 16]} />
                  <meshStandardMaterial color={i > 4 ? "#fb923c" : "#38bdf8"} emissive="#0284c7" emissiveIntensity={0.3} />
                </mesh>
              </group>
            ))}
            {[-10, 0, 10].map((cx, i) => (
              <mesh key={i} position={[cx, 8.8 - (i % 2) * 1.4, -6]}>
                <sphereGeometry args={[1.8, 16, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={0.7} />
              </mesh>
            ))}
          </group>
        )}

        {theme === "cyber" && (
          <group>
            {/* Neon Cyber Downtown Skyscrapers + Helipads + Neon Street Kiosks */}
            {[
              [-17, 4, 2.2, 9.2],
              [-16, -12, 2.4, 11.4],
              [16, 5, 2.2, 8.8],
              [18, -11, 2.5, 11.8],
              [0, -16, 2.6, 10.6],
              [-4.5, 9, 1.8, 6.4],
              [4.8, -7, 1.6, 5.2],
            ].map(([bx, bz, bw, bh], i) => (
              <group key={i} position={[bx, bh / 2, bz]}>
                <mesh>
                  <boxGeometry args={[bw, bh, bw]} />
                  <meshStandardMaterial map={facadeTex} roughness={0.3} metalness={0.45} />
                </mesh>
                <mesh position={[0, bh / 2 + 0.1, 0]}>
                  <boxGeometry args={[bw + 0.18, 0.18, bw + 0.18]} />
                  <meshBasicMaterial color={i % 2 === 0 ? "#22d3ee" : "#ff6b2b"} />
                </mesh>
                <mesh position={[0, bh / 2 + 1.1, 0]}>
                  <cylinderGeometry args={[0.05, 0.08, 2.0, 8]} />
                  <meshBasicMaterial color="#e0f2fe" />
                </mesh>
              </group>
            ))}
            {/* Elevated Monorail Ring */}
            <group ref={monorailRef} position={[0, 8.8, -2]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[14.5, 0.16, 10, 72]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.72} />
              </mesh>
              <mesh position={[14.5, 0, 0]}>
                <boxGeometry args={[0.5, 0.42, 2.2]} />
                <meshBasicMaterial color="#ff6b2b" />
              </mesh>
            </group>
          </group>
        )}

        {theme === "crystal" && (
          <group>
            {[
              [-16, 4, 1.6, 8.2],
              [16, 5, 1.6, 8.5],
              [-16, -12, 2.0, 10.6],
              [17, -12, 2.0, 10.2],
              [0, -16, 2.2, 11.2],
            ].map(([cx, cz, cr, ch], i) => (
              <group key={i} position={[cx, ch * 0.45, cz]}>
                <mesh
                  ref={(el) => {
                    crystalRefs.current[i] = el;
                  }}
                >
                  <octahedronGeometry args={[cr, 0]} />
                  <meshStandardMaterial color="#ddd6fe" emissive="#7c3aed" emissiveIntensity={0.68} roughness={0.18} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {theme === "forge" && (
          <group>
            {/* Industrial Brass Foundry Stacks & Interlocking Gears */}
            {[
              [-16, 4, 8.4],
              [16, 5, 8.8],
              [-16, -12, 9.8],
              [17, -12, 10.2],
            ].map(([fx, fz, fh], i) => (
              <group key={i} position={[fx, 0, fz]}>
                <mesh position={[0, fh / 2, 0]}>
                  <cylinderGeometry args={[0.95, 1.35, fh, 14]} />
                  <meshStandardMaterial color="#b45309" metalness={0.65} roughness={0.32} />
                </mesh>
                <mesh position={[0, fh + 0.35, 0]}>
                  <sphereGeometry args={[0.55, 12, 12]} />
                  <meshBasicMaterial color="#ff6b2b" />
                </mesh>
              </group>
            ))}
            <group ref={gearRef} position={[0, 7.6, -13]}>
              <mesh>
                <torusGeometry args={[6.2, 0.35, 12, 48]} />
                <meshStandardMaterial color="#fbbf24" metalness={0.6} roughness={0.28} />
              </mesh>
            </group>
            <group ref={gear2Ref} position={[6.5, 4.8, -14]}>
              <mesh>
                <torusGeometry args={[3.4, 0.25, 10, 32]} />
                <meshStandardMaterial color="#ff7a45" metalness={0.55} roughness={0.3} />
              </mesh>
            </group>
          </group>
        )}

        {theme === "harbor" && (
          <group>
            {[
              [-16, 4],
              [16, 5],
              [-15, -12],
              [17, -12],
            ].map(([hx, hz], i) => (
              <group key={i} position={[hx, 0, hz]}>
                <mesh position={[0, 4.0, 0]}>
                  <cylinderGeometry args={[0.75, 1.25, 8.0, 16]} />
                  <meshStandardMaterial color="#ecfdf5" roughness={0.38} />
                </mesh>
                <mesh position={[0, 8.3, 0]}>
                  <sphereGeometry args={[0.85, 16, 16]} />
                  <meshBasicMaterial color="#34d399" />
                </mesh>
              </group>
            ))}
            {/* Rotating Comms Radar Dish */}
            <group ref={radarDishRef} position={[0, 5.2, -14]}>
              <mesh position={[0, -2.6, 0]}>
                <cylinderGeometry args={[0.45, 0.8, 5.2, 12]} />
                <meshStandardMaterial color="#0f766e" roughness={0.4} />
              </mesh>
              <mesh rotation={[0.5, 0, 0]}>
                <coneGeometry args={[2.2, 1.1, 20, 1, true]} />
                <meshStandardMaterial color="#a7f3d0" side={THREE.DoubleSide} metalness={0.4} />
              </mesh>
            </group>
          </group>
        )}
      </group>

      {/* Atmospheric City Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={110}
            itemSize={3}
            array={cityParticlePositions}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.32}
          map={circleSprite}
          color={island.palette[2]}
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
});

// ---------------------------------------------------------------------------
// Complete Sealed 3D Cartoon UFO Bridge Cockpit + City Chase Camera Rig
// ---------------------------------------------------------------------------
const CartoonUfoBridgeRig = memo(function CartoonUfoBridgeRig({
  activeIdx,
  slideIdx,
  curve,
  pointerRef,
  warpSpeedRef,
  flightMode,
  autopilot,
  onTelemetryUpdate,
  onPrevIsland,
  onNextIsland,
  onPrevBuilding,
  onNextBuilding,
  onToggleAutopilot,
  onEnterCity,
  onExitCity,
}) {
  const { camera, size } = useThree();
  const aspect = size.width / Math.max(1, size.height);
  const deskScale = THREE.MathUtils.clamp(aspect / 1.5, 0.36, 0.92);
  const baseHalfH = 1.15 * Math.tan((48 * Math.PI) / 360);
  const baseHalfW = baseHalfH * aspect;
  const strutX = Math.max(0.28, Math.min(1.06, baseHalfW * 0.96));

  const cockpitRef = useRef(null);
  const leftStickRef = useRef(null);
  const rightStickRef = useRef(null);

  const curTRef = useRef(0);
  const velRef = useRef(0);
  const rollRef = useRef(0);
  const lookRef = useRef(new THREE.Vector3(0, 0, -4));
  const cityCamPosRef = useRef(CITY_STOPS[0].camPos.clone());
  const cityLookRef = useRef(CITY_STOPS[0].camLook.clone());
  const enterProgressRef = useRef(0);
  const lastReportRef = useRef(0);
  const radarAngleRef = useRef(0);
  const lastRadarDrawRef = useRef(0);
  const lastReportedRef = useRef({ inTransit: false, pct: 100 });
  const tempIslandFocus = useRef(new THREE.Vector3());
  const tempAhead = useRef(new THREE.Vector3());
  const tempTargetLook = useRef(new THREE.Vector3());
  const tempNextTangent = useRef(new THREE.Vector3());

  const radarCanvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 240;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { c, ctx, tex };
  }, []);

  const leftCanvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 240;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { c, ctx, tex };
  }, []);

  const rightCanvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 240;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { c, ctx, tex };
  }, []);

  // Crystal-Clear Button Cap Labels Facing Camera Directly!
  const btnPrevTex = useMemo(() => createButtonCapTexture("< PREV", "#f59e0b", "#140b06"), []);
  const btnNextTex = useMemo(() => createButtonCapTexture("NEXT >", "#f59e0b", "#140b06"), []);
  const btnEnterTex = useMemo(
    () => createButtonCapTexture(flightMode === "inside" ? "EXIT CITY" : "ENTER CITY", "#ff6b2b", "#ffffff"),
    [flightMode]
  );
  const btnAutoTex = useMemo(
    () => createButtonCapTexture(autopilot ? "AUTO: ON" : "AUTO", autopilot ? "#10b981" : "#38bdf8", "#0b132b"),
    [autopilot]
  );

  useEffect(() => {
    const island = ISLANDS[activeIdx] || ISLANDS[0];
    drawSideMonitorCanvas(leftCanvas.ctx, 320, 240, "left", island, autopilot);
    leftCanvas.tex.needsUpdate = true;
    drawSideMonitorCanvas(rightCanvas.ctx, 320, 240, "right", island, autopilot);
    rightCanvas.tex.needsUpdate = true;
  }, [activeIdx, autopilot, leftCanvas, rightCanvas]);

  useEffect(() => {
    return () => {
      radarCanvas.tex.dispose();
      leftCanvas.tex.dispose();
      rightCanvas.tex.dispose();
      btnPrevTex.dispose();
      btnNextTex.dispose();
      btnEnterTex.dispose();
      btnAutoTex.dispose();
    };
  }, [radarCanvas, leftCanvas, rightCanvas, btnPrevTex, btnNextTex, btnEnterTex, btnAutoTex]);

  const mats = useMemo(
    () => ({
      cream: new THREE.MeshStandardMaterial({ color: "#f2ece1", roughness: 0.42, metalness: 0.08 }),
      creamDark: new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.48, metalness: 0.14 }),
      canopy: new THREE.MeshStandardMaterial({ color: "#686182", roughness: 0.55, metalness: 0.12 }),
      hullWall: new THREE.MeshStandardMaterial({ color: "#2d2a45", roughness: 0.65, metalness: 0.1 }),
      desk: new THREE.MeshStandardMaterial({ color: "#5f59a0", roughness: 0.42, metalness: 0.1 }),
      chair: new THREE.MeshStandardMaterial({ color: "#4e4766", roughness: 0.55, metalness: 0.08 }),
      trim: new THREE.MeshStandardMaterial({
        color: "#ff7a45",
        emissive: "#ff6b2b",
        emissiveIntensity: 0.45,
        roughness: 0.3,
      }),
      lamp: new THREE.MeshBasicMaterial({ color: "#fef3c7" }),
      lampCenter: new THREE.MeshBasicMaterial({ color: "#ff7a45" }),
    }),
    []
  );

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const island = ISLANDS[activeIdx] || ISLANDS[0];
    const px = (pointerRef.current?.x || 0) * 0.42;
    const py = (pointerRef.current?.y || 0) * 0.25;

    if (flightMode === "entering") {
      enterProgressRef.current = Math.min(1, enterProgressRef.current + dt * 2.35);
    } else if (flightMode === "orbit") {
      enterProgressRef.current = Math.max(0, enterProgressRef.current - dt * 2.4);
    }

    if (flightMode === "inside") {
      // Smooth UFO Cockpit Flight Between All 4 City Buildings!
      const stop = CITY_STOPS[slideIdx % CITY_STOPS.length] || CITY_STOPS[0];
      const portraitZoom = aspect < 0.85 ? 4.0 : 0;
      const targetCamX = stop.camPos.x + Math.sin(state.clock.elapsedTime * 0.45) * 0.3 + px * 0.85;
      const targetCamY = stop.camPos.y + Math.cos(state.clock.elapsedTime * 0.55) * 0.14 - py * 0.55 + portraitZoom * 0.12;
      const targetCamZ = stop.camPos.z + portraitZoom;

      const deltaX = targetCamX - cityCamPosRef.current.x;
      cityCamPosRef.current.x = THREE.MathUtils.damp(cityCamPosRef.current.x, targetCamX, 5.5, dt);
      cityCamPosRef.current.y = THREE.MathUtils.damp(cityCamPosRef.current.y, targetCamY, 5.5, dt);
      cityCamPosRef.current.z = THREE.MathUtils.damp(cityCamPosRef.current.z, targetCamZ, 5.5, dt);

      const targetLookX = stop.camLook.x + px * 0.35;
      const targetLookY = stop.camLook.y - 0.15 - py * 0.25;
      const targetLookZ = stop.camLook.z;
      cityLookRef.current.x = THREE.MathUtils.damp(cityLookRef.current.x, targetLookX, 6.2, dt);
      cityLookRef.current.y = THREE.MathUtils.damp(cityLookRef.current.y, targetLookY, 6.2, dt);
      cityLookRef.current.z = THREE.MathUtils.damp(cityLookRef.current.z, targetLookZ, 6.2, dt);

      camera.position.copy(cityCamPosRef.current);
      camera.lookAt(cityLookRef.current);

      const cityBank = THREE.MathUtils.clamp(-deltaX * 0.032, -0.13, 0.13) - (pointerRef.current?.x || 0) * 0.025;
      rollRef.current = THREE.MathUtils.damp(rollRef.current, cityBank, 6.0, dt);
      camera.rotation.z += rollRef.current;

      if (Math.abs(camera.fov - 56) > 0.1) {
        camera.fov = THREE.MathUtils.damp(camera.fov, 56, 6.5, dt);
        camera.updateProjectionMatrix();
      }

      if (cockpitRef.current) {
        cockpitRef.current.position.copy(camera.position);
        cockpitRef.current.quaternion.copy(camera.quaternion);
      }

      const cityFlightNorm = Math.min(1, Math.abs(deltaX) * 0.15);
      if (leftStickRef.current && rightStickRef.current) {
        leftStickRef.current.rotation.x = THREE.MathUtils.damp(leftStickRef.current.rotation.x, -cityFlightNorm * 0.2 - py * 0.12, 7.5, dt);
        leftStickRef.current.rotation.z = THREE.MathUtils.damp(leftStickRef.current.rotation.z, rollRef.current * 2 - px * 0.12, 7.5, dt);
        rightStickRef.current.rotation.x = THREE.MathUtils.damp(rightStickRef.current.rotation.x, -cityFlightNorm * 0.2 - py * 0.12, 7.5, dt);
        rightStickRef.current.rotation.z = THREE.MathUtils.damp(rightStickRef.current.rotation.z, rollRef.current * 2 - px * 0.12, 7.5, dt);
      }

      radarAngleRef.current += dt * 2.4;
      if (state.clock.elapsedTime - lastRadarDrawRef.current > 0.12) {
        lastRadarDrawRef.current = state.clock.elapsedTime;
        drawRadarCanvas(radarCanvas.ctx, 320, 240, radarAngleRef.current, activeIdx, cityFlightNorm > 0.08);
        radarCanvas.tex.needsUpdate = true;
      }
      return;
    }

    const targetT = activeIdx / Math.max(1, ISLANDS.length - 1);
    const diff = targetT - curTRef.current;
    const absDiff = Math.abs(diff);

    if (absDiff > 0.0005) {
      const dir = Math.sign(diff);
      const speed = Math.min(0.36, absDiff * 2.9 + 0.095);
      velRef.current = THREE.MathUtils.damp(velRef.current, dir * speed, 6.5, dt);
      curTRef.current += velRef.current * dt;
      if (Math.sign(targetT - curTRef.current) !== dir) {
        curTRef.current = targetT;
        velRef.current = 0;
      }
    } else {
      curTRef.current = targetT;
      velRef.current = THREE.MathUtils.damp(velRef.current, 0, 10, dt);
    }

    const t = THREE.MathUtils.clamp(curTRef.current, 0, 1);
    const warpNorm = Math.min(1, Math.abs(velRef.current) / 0.22);
    warpSpeedRef.current = warpNorm;

    const camPos = curve.getPoint(t);
    const tangent = curve.getTangent(t);
    const diveShift = enterProgressRef.current * 8.6;

    camera.position.set(camPos.x + px, camPos.y - py * 0.55, camPos.z - diveShift);

    tempIslandFocus.current.copy(island.pos).add(island.lookOffset);
    tempIslandFocus.current.y -= 0.16;
    tempAhead.current.copy(camPos).addScaledVector(tangent, 14);
    tempTargetLook.current.copy(tempIslandFocus.current).lerp(tempAhead.current, warpNorm * 0.72);
    tempTargetLook.current.x += px * 0.45;
    tempTargetLook.current.y -= py * 0.35;

    lookRef.current.lerp(tempTargetLook.current, Math.min(1, dt * 6.5));
    camera.lookAt(lookRef.current);

    curve.getTangent(Math.min(1, t + 0.015), tempNextTangent.current);
    const curveTurnX = tempNextTangent.current.x - tangent.x;
    const desiredRoll =
      flightMode === "entering"
        ? 0
        : -curveTurnX * 1.35 * warpNorm - (pointerRef.current?.x || 0) * 0.035;
    rollRef.current = THREE.MathUtils.damp(rollRef.current, desiredRoll, 6.5, dt);
    camera.rotation.z += rollRef.current;

    const targetFov = 46 + warpNorm * 8.5 + enterProgressRef.current * 24;
    if (Math.abs(camera.fov - targetFov) > 0.08) {
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 6.5, dt);
      camera.updateProjectionMatrix();
    }

    const now = state.clock.elapsedTime;
    if (now - lastReportRef.current > 0.12) {
      lastReportRef.current = now;
      const inTransit = warpNorm > 0.06;
      const pct = Math.max(0, Math.min(100, Math.round((1 - absDiff * (ISLANDS.length - 1)) * 100)));
      const prev = lastReportedRef.current;
      if (prev.inTransit !== inTransit || Math.abs(prev.pct - pct) >= 4) {
        lastReportedRef.current = { inTransit, pct };
        onTelemetryUpdate?.({ warp: warpNorm, inTransit, pct });
      }
    }

    if (cockpitRef.current) {
      cockpitRef.current.position.copy(camera.position);
      cockpitRef.current.quaternion.copy(camera.quaternion);
    }

    const stickPitch = (flightMode === "entering" ? -0.35 : -warpNorm * 0.22) - py * 0.14;
    const stickRoll = rollRef.current * 2.2 - px * 0.15;
    if (leftStickRef.current && rightStickRef.current) {
      leftStickRef.current.rotation.x = THREE.MathUtils.damp(leftStickRef.current.rotation.x, stickPitch, 7.5, dt);
      leftStickRef.current.rotation.z = THREE.MathUtils.damp(leftStickRef.current.rotation.z, stickRoll, 7.5, dt);
      rightStickRef.current.rotation.x = THREE.MathUtils.damp(rightStickRef.current.rotation.x, stickPitch, 7.5, dt);
      rightStickRef.current.rotation.z = THREE.MathUtils.damp(rightStickRef.current.rotation.z, stickRoll, 7.5, dt);
    }

    radarAngleRef.current += dt * 1.95;
    if (state.clock.elapsedTime - lastRadarDrawRef.current > 0.12) {
      lastRadarDrawRef.current = state.clock.elapsedTime;
      drawRadarCanvas(radarCanvas.ctx, 320, 240, radarAngleRef.current, activeIdx, warpNorm > 0.06);
      radarCanvas.tex.needsUpdate = true;
    }
  });

  const handle3DAction = (fn) => (e) => {
    e.stopPropagation();
    fn?.();
  };
  const ptrOver = () => {
    document.body.style.cursor = "pointer";
  };
  const ptrOut = () => {
    document.body.style.cursor = "";
  };

  return (
    <group ref={cockpitRef}>
      <pointLight position={[0, 0.25, -0.35]} intensity={2.6} distance={4.5} color="#fff7ed" />

      {/* SEALED UPPER ROOF COWL + CEILING LIGHTS (Raised for Broad Panoramic Windshield!) */}
      <group position={[0, 0.565, -1.16]}>
        <mesh position={[0, 0.22, -0.05]} material={mats.canopy}>
          <boxGeometry args={[6.2, 0.65, 0.5]} />
        </mesh>
        <RoundedBox args={[6.2, 0.03, 0.18]} radius={0.012} position={[0, -0.055, 0.06]} material={mats.cream} />
        {[-0.24 * deskScale, 0.24 * deskScale].map((lx, idx) => (
          <mesh key={idx} position={[lx, -0.056, 0.08]} rotation={[Math.PI / 2, 0, 0]} material={mats.lamp}>
            <cylinderGeometry args={[0.02 * deskScale, 0.02 * deskScale, 0.01, 16]} />
          </mesh>
        ))}
        <RoundedBox args={[0.09 * deskScale, 0.015, 0.026]} radius={0.005} position={[0, -0.04, 0.11]} material={mats.lampCenter} />
      </group>

      {/* SEALED SIDE BULKHEAD PANELS OUTSIDE WIDE A-PILLARS */}
      <mesh position={[-strutX - 1.24, 0.0, -1.2]} rotation={[0, 0, -0.14]} material={mats.hullWall}>
        <boxGeometry args={[2.4, 2.0, 0.12]} />
      </mesh>
      <mesh position={[strutX + 1.24, 0.0, -1.2]} rotation={[0, 0, 0.14]} material={mats.hullWall}>
        <boxGeometry args={[2.4, 2.0, 0.12]} />
      </mesh>

      {/* SLIM CURVED WINDSHIELD PILLARS */}
      <mesh position={[-strutX, 0.05, -1.16]} rotation={[0.08, -0.14, -0.14]} material={mats.cream}>
        <cylinderGeometry args={[0.015, 0.02, 1.28, 14]} />
      </mesh>
      <mesh position={[strutX, 0.05, -1.16]} rotation={[0.08, 0.14, 0.14]} material={mats.cream}>
        <cylinderGeometry args={[0.015, 0.02, 1.28, 14]} />
      </mesh>

      {/* CONTINUOUS SEALED LOWER COCKPIT WALL + SILL LIP (Lowered for Broad View!) */}
      <mesh position={[0, -0.68, -1.25]} material={mats.hullWall}>
        <boxGeometry args={[6.2, 0.78, 0.16]} />
      </mesh>
      <RoundedBox args={[6.2, 0.036, 0.18]} radius={0.014} position={[0, -0.305, -1.2]} material={mats.creamDark} />

      {/* SCULPTED 3-POD CONTROL BRIDGE */}
      <group position={[0, -0.335, -1.14]} scale={[deskScale * 0.88, Math.max(0.5, deskScale * 0.78), 1]}>
        {/* CENTER RADAR CRT MONITOR */}
        <group position={[0, 0.055, 0.02]}>
          <RoundedBox args={[0.46, 0.3, 0.16]} radius={0.035} material={mats.cream} />
          <mesh
            position={[0, 0.008, 0.082]}
            onClick={handle3DAction(onEnterCity)}
            onPointerOver={ptrOver}
            onPointerOut={ptrOut}
          >
            <planeGeometry args={[0.37, 0.23]} />
            <meshBasicMaterial map={radarCanvas.tex} />
          </mesh>
        </group>

        {/* CENTER LILAC DESK + TWIN JOYSTICKS + CRISP LABELED SWITCH CAPS */}
        <group position={[0, -0.095, 0.21]} rotation={[0.55, 0, 0]}>
          <RoundedBox args={[0.56, 0.1, 0.28]} radius={0.025} material={mats.desk} />

          <group position={[-0.23, 0.05, 0.03]}>
            <mesh material={mats.creamDark}>
              <sphereGeometry args={[0.028, 14, 14]} />
            </mesh>
            <group ref={leftStickRef}>
              <mesh position={[0, 0.055, 0]} material={mats.cream}>
                <cylinderGeometry args={[0.01, 0.012, 0.11, 12]} />
              </mesh>
              <mesh position={[0, 0.11, 0]} material={mats.trim}>
                <sphereGeometry args={[0.024, 14, 14]} />
              </mesh>
            </group>
          </group>

          <group position={[0.23, 0.05, 0.03]}>
            <mesh material={mats.creamDark}>
              <sphereGeometry args={[0.028, 14, 14]} />
            </mesh>
            <group ref={rightStickRef}>
              <mesh position={[0, 0.055, 0]} material={mats.cream}>
                <cylinderGeometry args={[0.01, 0.012, 0.11, 12]} />
              </mesh>
              <mesh position={[0, 0.11, 0]} material={mats.trim}>
                <sphereGeometry args={[0.024, 14, 14]} />
              </mesh>
            </group>
          </group>

          {/* 3 Clickable Labeled Buttons Facing Camera Cleanly */}
          <group
            position={[-0.13, 0.054, 0.06]}
            onClick={handle3DAction(flightMode === "inside" ? onPrevBuilding : onPrevIsland)}
            onPointerOver={ptrOver}
            onPointerOut={ptrOut}
          >
            <RoundedBox args={[0.095, 0.024, 0.048]} radius={0.007} material={mats.creamDark} />
            <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.09, 0.042]} />
              <meshBasicMaterial map={btnPrevTex} />
            </mesh>
          </group>

          <group
            position={[0, 0.058, 0.055]}
            onClick={handle3DAction(flightMode === "inside" ? onExitCity : onEnterCity)}
            onPointerOver={ptrOver}
            onPointerOut={ptrOut}
          >
            <RoundedBox args={[0.145, 0.028, 0.054]} radius={0.008} material={mats.creamDark} />
            <mesh position={[0, 0.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.138, 0.048]} />
              <meshBasicMaterial map={btnEnterTex} />
            </mesh>
          </group>

          <group
            position={[0.13, 0.054, 0.06]}
            onClick={handle3DAction(flightMode === "inside" ? onNextBuilding : onNextIsland)}
            onPointerOver={ptrOver}
            onPointerOut={ptrOut}
          >
            <RoundedBox args={[0.095, 0.024, 0.048]} radius={0.007} material={mats.creamDark} />
            <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.09, 0.042]} />
              <meshBasicMaterial map={btnNextTex} />
            </mesh>
          </group>
        </group>

        {/* LEFT MONITOR POD */}
        <group position={[-0.445, -0.02, 0.08]} rotation={[-0.08, 0.28, 0]}>
          <RoundedBox args={[0.36, 0.26, 0.14]} radius={0.03} material={mats.cream} />
          <mesh
            position={[0, 0.01, 0.072]}
            onClick={handle3DAction(onPrevIsland)}
            onPointerOver={ptrOver}
            onPointerOut={ptrOut}
          >
            <planeGeometry args={[0.3, 0.2]} />
            <meshBasicMaterial map={leftCanvas.tex} />
          </mesh>
        </group>

        {/* RIGHT MONITOR POD + LABELED AUTO BUTTON */}
        <group position={[0.445, -0.02, 0.08]} rotation={[-0.08, -0.28, 0]}>
          <RoundedBox args={[0.36, 0.26, 0.14]} radius={0.03} material={mats.cream} />
          <mesh
            position={[0, 0.01, 0.072]}
            onClick={handle3DAction(onToggleAutopilot)}
            onPointerOver={ptrOver}
            onPointerOut={ptrOut}
          >
            <planeGeometry args={[0.3, 0.2]} />
            <meshBasicMaterial map={rightCanvas.tex} />
          </mesh>

          <group
            position={[0, -0.095, 0.085]}
            onClick={handle3DAction(onToggleAutopilot)}
            onPointerOver={ptrOver}
            onPointerOut={ptrOut}
          >
            <RoundedBox args={[0.135, 0.038, 0.022]} radius={0.006} material={mats.creamDark} />
            <mesh position={[0, 0, 0.013]}>
              <planeGeometry args={[0.128, 0.034]} />
              <meshBasicMaterial map={btnAutoTex} />
            </mesh>
          </group>
        </group>

        {/* CARTOON CAPTAIN CHAIR TOPS */}
        <RoundedBox args={[0.28, 0.28, 0.12]} radius={0.08} position={[-0.58, -0.22, 0.34]} rotation={[0.08, 0.22, 0.06]} material={mats.chair} />
        <RoundedBox args={[0.28, 0.28, 0.12]} radius={0.08} position={[0.58, -0.22, 0.34]} rotation={[0.08, -0.22, -0.06]} material={mats.chair} />
      </group>
    </group>
  );
});

// ---------------------------------------------------------------------------
// Complete Stylized 3D UFO Bridge -> Click Island to Zoom Into 3D City World!
// ---------------------------------------------------------------------------
export default function GalaxyCockpit3D({
  resumeUrl,
  onNavigateSection,
  onLaunchProject,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [flightMode, setFlightMode] = useState("orbit"); // 'orbit' | 'entering' | 'inside'
  const [slideIdx, setSlideIdx] = useState(0);
  const [telemetry, setTelemetry] = useState({ warp: 0, inTransit: false, pct: 100 });
  const [autopilot, setAutopilot] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0 });
  const warpSpeedRef = useRef(0);
  const diveTimerRef = useRef(null);

  const scenicCurve = useMemo(() => buildScenicGalaxyRoute(), []);
  const circleSprite = useMemo(() => createRoundGlowTexture(), []);
  const starFlareSprite = useMemo(() => createStarFlareTexture(), []);
  const ringTex = useMemo(() => createVibrantRingTexture("#fbbf24"), []);

  useEffect(() => {
    return () => {
      if (diveTimerRef.current) clearTimeout(diveTimerRef.current);
      circleSprite.dispose();
      starFlareSprite.dispose();
      ringTex.dispose();
    };
  }, [circleSprite, starFlareSprite, ringTex]);

  const island = ISLANDS[activeIdx] || ISLANDS[0];

  useEffect(() => {
    setSlideIdx(0);
  }, [activeIdx]);

  useEffect(() => {
    if (!autopilot || flightMode !== "orbit") return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ISLANDS.length);
    }, 6400);
    return () => clearInterval(timer);
  }, [autopilot, flightMode]);

  const handleEnterCity = useCallback(() => {
    if (flightMode === "inside") return;
    setAutopilot(false);
    setFlightMode("entering");
    if (diveTimerRef.current) clearTimeout(diveTimerRef.current);
    diveTimerRef.current = setTimeout(() => {
      setFlightMode("inside");
    }, 460);
  }, [flightMode]);

  const handleExitCity = useCallback(() => {
    if (diveTimerRef.current) clearTimeout(diveTimerRef.current);
    setFlightMode("orbit");
  }, []);

  const handlePrev = useCallback(() => {
    setAutopilot(false);
    if (flightMode !== "orbit") setFlightMode("orbit");
    setActiveIdx((prev) => (prev - 1 + ISLANDS.length) % ISLANDS.length);
  }, [flightMode]);

  const handleNext = useCallback(() => {
    setAutopilot(false);
    if (flightMode !== "orbit") setFlightMode("orbit");
    setActiveIdx((prev) => (prev + 1) % ISLANDS.length);
  }, [flightMode]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (flightMode === "inside") {
        if (e.key === "ArrowRight") {
          setSlideIdx((prev) => (prev + 1) % island.slides.length);
        } else if (e.key === "ArrowLeft") {
          setSlideIdx((prev) => (prev - 1 + island.slides.length) % island.slides.length);
        } else if (e.key === "Backspace" || e.key === "Escape") {
          handleExitCity();
        }
        return;
      }
      if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "Enter" && flightMode === "orbit" && !telemetry.inTransit) handleEnterCity();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev, handleEnterCity, handleExitCity, flightMode, telemetry.inTransit, island.slides.length]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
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

  const showOrbitPrompt = flightMode === "orbit" && !telemetry.inTransit;
  const skyBg =
    flightMode === "inside"
      ? `radial-gradient(ellipse at 50% 35%, ${island.citySky[2]}55 0%, ${island.citySky[1]} 52%, ${island.citySky[0]} 100%)`
      : "radial-gradient(ellipse at 50% 42%, #261d56 0%, #151436 54%, #09091a 100%)";

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      className="relative w-full max-w-full min-w-0 h-full min-h-0 overflow-hidden select-none"
      style={{ background: skyBg }}
    >
      <GalaxyErrorBoundary
        fallback={
          <div className="w-full h-full flex items-center justify-center text-sm text-gray-200">
            3D Spaceship view requires WebGL.
          </div>
        }
      >
        <Canvas
          dpr={[1, 1.25]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          style={{ width: "100%", height: "100%", display: "block" }}
          camera={{ position: [0, 0.35, 10.6], fov: 46, near: 0.04, far: 360 }}
        >
          <fog attach="fog" args={[flightMode === "inside" ? island.citySky[0] : "#141533", 40, 185]} />

          {flightMode === "inside" ? (
            <ModeledCityWorld
              island={island}
              slideIdx={slideIdx}
              onSelectSlide={(idx) => setSlideIdx(idx)}
              circleSprite={circleSprite}
            />
          ) : (
            <>
              <ambientLight intensity={1.08} color="#e0e7ff" />
              <hemisphereLight args={["#fef3c7", "#312e81", 0.92]} />
              <directionalLight position={[25, 22, 18]} intensity={1.65} color="#fffbeb" />
              <DetailedSpaceObstacles
                curve={scenicCurve}
                circleSprite={circleSprite}
                starFlareSprite={starFlareSprite}
              />
              {ISLANDS.map((isl, idx) => (
                <CartoonPlanetIsland
                  key={isl.id}
                  island={isl}
                  ringTex={ringTex}
                  isActive={idx === activeIdx && flightMode === "orbit"}
                  onEnterCity={handleEnterCity}
                />
              ))}
            </>
          )}

          <CartoonUfoBridgeRig
            activeIdx={activeIdx}
            slideIdx={slideIdx}
            curve={scenicCurve}
            pointerRef={pointerRef}
            warpSpeedRef={warpSpeedRef}
            flightMode={flightMode}
            autopilot={autopilot}
            onTelemetryUpdate={setTelemetry}
            onPrevIsland={handlePrev}
            onNextIsland={handleNext}
            onPrevBuilding={() =>
              setSlideIdx((prev) => (prev - 1 + island.slides.length) % island.slides.length)
            }
            onNextBuilding={() => setSlideIdx((prev) => (prev + 1) % island.slides.length)}
            onToggleAutopilot={() => setAutopilot((prev) => !prev)}
            onEnterCity={handleEnterCity}
            onExitCity={handleExitCity}
          />
        </Canvas>
      </GalaxyErrorBoundary>

      {/* UNBOXED BOLD CARTOON SPACE HEADER (Top Left & Right) */}
      <div className="absolute top-3 sm:top-4 left-4 right-4 sm:left-8 sm:right-8 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <div className="font-cartoon text-xs sm:text-sm font-bold tracking-wide text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] truncate">
          {island.sectorCode} <span className="text-white/50 mx-1">•</span> {island.cityName}
        </div>
        <div className="font-cartoon text-xs sm:text-sm font-bold tracking-wide text-sky-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] shrink-0">
          {flightMode === "entering"
            ? "ENTERING CITY..."
            : flightMode === "inside"
              ? `${island.planetName}`
              : telemetry.inTransit
                ? `FLYING ${telemetry.pct}%`
                : `ORBIT ${island.code}/06`}
        </div>
      </div>

      {/* ORBIT MODE: UNBOXED CARTOON PROMPT & CLICKABLE ISLAND ENTRY */}
      {flightMode === "orbit" && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Planet"
            className="pointer-events-auto absolute left-2 sm:left-5 top-[38%] -translate-y-1/2 z-30 flex items-center gap-1 px-2.5 py-2 rounded-full bg-black/45 hover:bg-black/75 border border-white/15 backdrop-blur-sm font-cartoon font-bold text-white hover:text-amber-300 transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.6]" />
            <span className="hidden sm:inline text-xs tracking-wider uppercase pr-1">Prev</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Planet"
            className="pointer-events-auto absolute right-2 sm:right-5 top-[38%] -translate-y-1/2 z-30 flex items-center gap-1 px-2.5 py-2 rounded-full bg-black/45 hover:bg-black/75 border border-white/15 backdrop-blur-sm font-cartoon font-bold text-white hover:text-amber-300 transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
          >
            <span className="hidden sm:inline text-xs tracking-wider uppercase pl-1">Next</span>
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.6]" />
          </button>

          {showOrbitPrompt && (
            <div className="pointer-events-none absolute inset-x-4 top-[14%] sm:top-[16%] bottom-[34%] z-20 flex flex-col md:flex-row items-center justify-between max-w-4xl mx-auto">
              <div className="text-center md:text-left max-w-[260px] sm:max-w-[300px]">
                <div
                  className="font-cartoon text-[0.72rem] sm:text-xs font-bold uppercase tracking-[0.2em] mb-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]"
                  style={{ color: island.accent }}
                >
                  {island.badge}
                </div>
                <h3 className="font-cartoon text-2xl sm:text-4xl font-bold text-white leading-none tracking-tight drop-shadow-[0_4px_0_rgba(0,0,0,0.85)]">
                  {island.cityName}
                </h3>
                <p className="font-cartoon text-xs sm:text-sm font-medium text-amber-100/95 mt-1.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                  {island.leftTitle} — {island.leftSubtitle}
                </p>
              </div>

              <div className="pointer-events-auto mt-auto md:mt-0 flex flex-col items-center md:items-end gap-1.5">
                <button
                  type="button"
                  onClick={handleEnterCity}
                  className="group inline-flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full font-cartoon text-sm sm:text-base font-bold text-[#140a05] shadow-[0_6px_0_rgba(0,0,0,0.65),0_12px_32px_rgba(255,107,43,0.45)] hover:scale-105 active:translate-y-1 transition-all cursor-pointer"
                  style={{
                    background: `linear-gradient(135deg, #ffffff 0%, ${island.palette[2]} 100%)`,
                  }}
                >
                  <Building2 className="w-4 h-4 text-[#ea580c]" />
                  <span>ENTER CITY</span>
                  <ChevronRight className="w-4 h-4 text-[#ea580c] group-hover:translate-x-1 transition-transform" />
                </button>
                <span className="font-cartoon text-[0.7rem] text-white/85 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
                  Click the island or ENTER CITY to land
                </span>
              </div>
            </div>
          )}

          {/* Always-Clickable Bottom Orbit Navigation Bar */}
          <div className="pointer-events-auto absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 rounded-full bg-[#0c0809]/85 border border-white/15 backdrop-blur-md shadow-[0_12px_35px_rgba(0,0,0,0.75)] max-w-[96%]">
            <button
              type="button"
              onClick={handlePrev}
              className="px-2.5 py-1 rounded-full bg-white/[0.07] hover:bg-white/20 text-white text-xs font-cartoon font-bold transition-colors cursor-pointer shrink-0"
            >
              ← Prev
            </button>

            <div className="hidden sm:flex items-center gap-1">
              {ISLANDS.map((isl, idx) => (
                <button
                  key={isl.id}
                  type="button"
                  onClick={() => {
                    setAutopilot(false);
                    setActiveIdx(idx);
                  }}
                  title={isl.cityName}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-cartoon font-bold transition-all cursor-pointer ${
                    idx === activeIdx
                      ? "bg-[#ff6b2b] text-white shadow-[0_0_12px_rgba(255,107,43,0.65)]"
                      : "bg-white/[0.06] hover:bg-white/15 text-gray-300"
                  }`}
                >
                  {isl.code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleEnterCity}
              className="px-3.5 py-1 rounded-full bg-[#ff6b2b] hover:bg-[#ff7f47] text-white text-xs font-cartoon font-bold shadow-[0_0_14px_rgba(255,107,43,0.45)] transition-all cursor-pointer shrink-0"
            >
              Enter City
            </button>

            <button
              type="button"
              onClick={() => setAutopilot((prev) => !prev)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-cartoon font-bold border transition-colors cursor-pointer shrink-0 ${
                autopilot
                  ? "bg-emerald-500/25 border-emerald-400/50 text-emerald-200"
                  : "bg-white/[0.06] border-white/15 text-gray-300 hover:text-white"
              }`}
            >
              {autopilot ? "Auto ON" : "Auto"}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="px-2.5 py-1 rounded-full bg-white/[0.07] hover:bg-white/20 text-white text-xs font-cartoon font-bold transition-colors cursor-pointer shrink-0"
            >
              Next →
            </button>
          </div>
        </>
      )}

      {/* INSIDE 3D CITY MODE: COCKPIT WINDSHIELD ARROWS + TOP-RIGHT CONTEXT ACTIONS + BOTTOM BUILDING DOCK */}
      {flightMode === "inside" && (
        <>
          <button
            type="button"
            onClick={() =>
              setSlideIdx((prev) => (prev - 1 + island.slides.length) % island.slides.length)
            }
            aria-label="Previous City Building"
            className="pointer-events-auto absolute left-2 sm:left-5 top-[38%] -translate-y-1/2 z-30 flex items-center gap-1 px-2.5 py-2 rounded-full bg-black/45 hover:bg-black/75 border border-white/15 backdrop-blur-sm font-cartoon font-bold text-white hover:text-amber-300 transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.6]" />
            <span className="hidden sm:inline text-xs tracking-wider uppercase pr-1">Prev Bldg</span>
          </button>

          <button
            type="button"
            onClick={() => setSlideIdx((prev) => (prev + 1) % island.slides.length)}
            aria-label="Next City Building"
            className="pointer-events-auto absolute right-2 sm:right-5 top-[38%] -translate-y-1/2 z-30 flex items-center gap-1 px-2.5 py-2 rounded-full bg-black/45 hover:bg-black/75 border border-white/15 backdrop-blur-sm font-cartoon font-bold text-white hover:text-amber-300 transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
          >
            <span className="hidden sm:inline text-xs tracking-wider uppercase pl-1">Next Bldg</span>
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.6]" />
          </button>

          <div className="pointer-events-auto absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 rounded-full bg-[#0c0809]/85 border border-white/15 backdrop-blur-md shadow-[0_12px_35px_rgba(0,0,0,0.75)] max-w-[96%]">
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + island.slides.length) % island.slides.length)
              }
              className="px-2.5 py-1 rounded-full bg-white/[0.07] hover:bg-white/20 text-white text-xs font-cartoon font-bold transition-colors cursor-pointer shrink-0"
            >
              ← Prev
            </button>

            <div className="flex items-center gap-1">
              {island.slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-cartoon font-bold transition-all cursor-pointer ${
                    idx === slideIdx
                      ? "bg-[#ff6b2b] text-white shadow-[0_0_12px_rgba(255,107,43,0.65)]"
                      : "bg-white/[0.06] hover:bg-white/15 text-gray-300"
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleExitCity}
              className="px-3.5 py-1 rounded-full bg-white hover:bg-amber-100 text-[#100a08] text-xs font-cartoon font-bold transition-all cursor-pointer shrink-0"
            >
              Exit City
            </button>

            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % island.slides.length)}
              className="px-2.5 py-1 rounded-full bg-white/[0.07] hover:bg-white/20 text-white text-xs font-cartoon font-bold transition-colors cursor-pointer shrink-0"
            >
              Next →
            </button>
          </div>

          <div className="absolute top-10 sm:top-11 right-4 sm:right-8 z-20 flex flex-wrap items-center justify-end gap-2 pointer-events-auto">
            <span className="px-3 py-1 rounded-full bg-black/55 border border-white/20 font-cartoon text-xs font-bold text-amber-200 backdrop-blur-md">
              Building {slideIdx + 1}/{island.slides.length}
            </span>

            {island.featuredProjects && island.featuredProjects[slideIdx] && (
              <button
                type="button"
                onClick={() => onLaunchProject(island.featuredProjects[slideIdx].id)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-cartoon text-xs font-bold bg-black/60 hover:bg-white hover:text-black border border-white/25 text-white backdrop-blur-md transition-colors cursor-pointer"
              >
                <span>{island.featuredProjects[slideIdx].name}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            )}

            {island.isContact && (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-cartoon text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/45 text-emerald-200 backdrop-blur-md cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedEmail ? "Copied!" : "Copy Email"}</span>
              </button>
            )}

            {island.id === "intro" && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-cartoon text-xs font-bold bg-black/60 hover:bg-black/80 border border-white/20 text-amber-200 backdrop-blur-md"
              >
                <Download className="w-3 h-3" />
                <span>Resume</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleExitCity}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-cartoon text-xs font-bold bg-white text-[#100a08] hover:bg-amber-100 shadow-md cursor-pointer"
            >
              <Rocket className="w-3 h-3 text-[#ea580c]" />
              <span>Exit City</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection(island.sectionHref)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-cartoon text-xs font-bold text-[#080504] cursor-pointer shadow-md"
              style={{ background: island.accent }}
            >
              <span>{island.actionLabel}</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
