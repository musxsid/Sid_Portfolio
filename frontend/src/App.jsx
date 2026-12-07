import { Component, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { API_BASE_URL } from "./services/api";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import GitHubContributions from "./components/GitHubContributions";
import Skills from "./components/Skills";
import Newsletter from "./components/Newsletter";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Chatbot from "./components/Chatbot";
import ScrollProgressAndRail from "./components/ScrollProgressAndRail";

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#060404] text-white flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-display text-3xl font-black mb-3">
            Siddharth Shakyawal<span className="text-[#ff6b2b]">.</span>
          </h1>
          <p className="text-sm text-gray-400 mb-6 max-w-md">
            Something unexpected happened while rendering this view. Refresh the page to continue.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs cursor-pointer"
          >
            Reload Portfolio
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const { scrollYProgress } = useScroll();

  // Fire-and-forget silent pre-warm to awaken Render / Koyeb free container on user arrival
  useEffect(() => {
    try {
      fetch(`${API_BASE_URL}/health`, { method: "GET", mode: "cors" }).catch(() => {
        // Silent catch: pre-warm trigger only
      });
    } catch {
      // Ignore network errors on pre-warm
    }
  }, []);

  // Butter-smooth, consistent inertia scroll engine across all sections (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.56,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.4,
      touchMultiplier: 1.45,
      infinite: false,
    });

    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // Cohesive warm obsidian-ember backdrop progression across all sections
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1],
    [
      "#060404", // Charred obsidian (Hero)
      "#0b0605", // Warm deep espresso-obsidian (About)
      "#0e0806", // Volcanic dark bronze (Experience)
      "#080505", // Deep ember slate (Projects & GitHub Activity)
      "#080505", // Warm obsidian (Skills)
      "#0a0605", // Deep charred amber-black (Newsletter)
      "#050404", // Pure obsidian (Contact/Footer)
    ]
  );

  return (
    <AppErrorBoundary>
      <motion.div
        style={{ backgroundColor }}
        className="relative min-h-screen text-white"
      >
        <ScrollProgressAndRail />
        <CustomCursor />
        <Navbar />
        <main className="relative">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <GitHubContributions />
          <Skills />
          <Newsletter />
          <Contact />
        </main>
        <Footer />
        <Chatbot />
      </motion.div>
    </AppErrorBoundary>
  );
}
