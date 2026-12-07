import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { portfolioApi } from "../services/api";
import NewsletterBackground from "./NewsletterBackground";
import { Scroll3DPerspective, TiltSpotlightCard } from "./InteractivePrimitives";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await portfolioApi.subscribeNewsletter(cleanEmail);
      if (res.success) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage(res.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Unable to connect to newsletter service. Try again later.");
    }
  };

  return (
    <section
      id="newsletter"
      className="relative py-28 sm:py-36 z-20 overflow-hidden bg-gradient-to-b from-[#080505] via-[#0c0705] to-[#0a0605]"
    >
      {/* 3D Perspective Ember Horizon Architectural Grid */}
      <NewsletterBackground />

      {/* Top Hairline Horizon Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

      <div className="section-container max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <Scroll3DPerspective tiltX={7} perspective={1400}>
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
            {/* LEFT COLUMN: Clean Heading & Intro */}
            <div className="text-left">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-white tracking-tight leading-[1.04] mb-4">
                Stay in the <span className="text-accent-warm">Loop.</span>
              </h2>

              <p className="text-gray-300 text-sm sm:text-base max-w-lg leading-relaxed">
                Occasional write-ups on new projects, software architecture notes, and UI experiments — straight to your inbox.
              </p>
            </div>

            {/* RIGHT COLUMN: Clean 3D-Tilt Subscribe Form */}
            <TiltSpotlightCard
              maxTilt={3.5}
              glowRadius={360}
              className="relative rounded-3xl bg-gradient-to-br from-[#170e0a]/85 via-[#0f0907]/90 to-[#060404]/95 border border-white/15 hover:border-accent-warm/45 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.1)]"
            >
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded-2xl bg-accent-warm/10 border border-accent-warm/35 flex items-center gap-3.5"
                >
                  <CheckCircle2 className="w-6 h-6 text-accent-warm shrink-0" />
                  <div>
                    <p className="font-display font-bold text-white text-sm">You&apos;re subscribed!</p>
                    <p className="text-xs text-amber-200/80 mt-0.5">
                      Thanks for joining — look out for future updates.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      <Mail className="w-4 h-4 text-accent-warm" />
                    </div>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      placeholder="you@domain.com"
                      className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/[0.05] border border-white/15 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-accent-warm focus:ring-2 focus:ring-accent-warm/25 transition-all"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-white to-[#ffedd5] hover:from-[#ffedd5] hover:to-white text-[#080504] font-bold text-sm transition-all shadow-[0_6px_26px_rgba(255,107,43,0.22)] disabled:opacity-50 cursor-pointer"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Subscribing...</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <ArrowRight className="w-4 h-4 text-[#ea580c]" />
                      </>
                    )}
                  </motion.button>

                  {status === "error" && (
                    <p className="text-xs text-red-400 font-medium">{errorMessage}</p>
                  )}

                  <p className="pt-1 text-xs text-gray-500 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-accent-warm shrink-0" />
                    <span>Unsubscribe anytime in one click.</span>
                  </p>
                </form>
              )}
            </TiltSpotlightCard>
          </div>
        </Scroll3DPerspective>
      </div>
    </section>
  );
}
