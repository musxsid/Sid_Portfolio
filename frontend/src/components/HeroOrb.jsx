import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function HeroOrb() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 100, mass: 1.5 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 100, mass: 1.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [35, -35]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-35, 35]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none perspective-[1000px] overflow-hidden">
      <motion.div
        style={{ rotateX, rotateY, willChange: "transform" }}
        className="relative w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] transform-style-3d opacity-85"
      >
        {/* Warm Editorial Ember-Copper Glow (GPU-free radial gradient avoids expensive dynamic blur filters) */}
        <div
          className="absolute inset-[-32%] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255, 90, 31, 0.24) 0%, rgba(234, 88, 12, 0.12) 40%, rgba(245, 158, 11, 0.04) 65%, transparent 80%)",
          }}
        />

        <motion.div
          animate={{ rotateZ: 360, rotateX: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-18%] border-[1.5px] border-white/[0.08] rounded-full"
          style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        />

        <motion.div
          animate={{ rotateZ: -360, rotateY: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[10%] border-[3px] border-[#ff7a45]/20 rounded-full shadow-[0_0_50px_rgba(255,107,43,0.12)]"
          style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        />

        <motion.div
          animate={{ translateZ: [40, 130, 40], scale: [1, 1.2, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[20%] w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_18px_#fff]"
        />
        <motion.div
          animate={{ translateZ: [-40, -130, -40], scale: [1, 1.4, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[28%] right-[20%] w-3.5 h-3.5 bg-[#ff6b2b] rounded-full shadow-[0_0_20px_#ff6b2b]"
        />
      </motion.div>
    </div>
  );
}
