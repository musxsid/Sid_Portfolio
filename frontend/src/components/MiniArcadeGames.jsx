import { useCallback, useEffect, useRef, useState } from "react";
import {
  Rocket,
  Zap,
  Gamepad2,
  Play,
  RotateCcw,
  Trophy,
  Heart,
  Shield,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const GAME_CATALOG = [
  {
    id: "dodger",
    title: "UFO Galaxy Dodger",
    badge: "3 Lives • Shields",
    subtitle: "Pilot a mini saucer through asteroids & grab glowing stars.",
    icon: Rocket,
    gradient: "from-white/[0.06] to-white/[0.015]",
    iconColor: "text-accent-warm",
  },
  {
    id: "breaker",
    title: "Cosmic Breaker DX",
    badge: "Particles • Combos",
    subtitle: "Smash glowing space bricks with trails, sparks & 3 lives.",
    icon: Zap,
    gradient: "from-white/[0.06] to-white/[0.015]",
    iconColor: "text-[#f3efec]",
  },
  {
    id: "snake",
    title: "Ember Snake DX",
    badge: "Classic • Smooth",
    subtitle: "Guide the glowing serpent to collect energy orbs.",
    icon: Gamepad2,
    gradient: "from-white/[0.06] to-white/[0.015]",
    iconColor: "text-accent-warm",
  },
];

// ===========================================================================
// GAME 1: UFO GALAXY DODGER (Mouse / Touch / Keys + Starfield + Orbs + Shield)
// ===========================================================================
function UfoDodgerGame() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("idle"); // 'idle' | 'playing' | 'over'
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [hasShield, setHasShield] = useState(false);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem("sid_ufo_dodge_best") || 0);
    } catch {
      return 0;
    }
  });

  const keysRef = useRef({ left: false, right: false });
  const stateRef = useRef({
    shipX: 280,
    targetX: null,
    lives: 3,
    shield: false,
    score: 0,
    invulnFrames: 0,
    stars: [],
    rocks: [],
    pickups: [],
    particles: [],
    frame: 0,
  });

  const makeStars = () =>
    Array.from({ length: 48 }, () => ({
      x: Math.random() * 560,
      y: Math.random() * 340,
      speed: 0.8 + Math.random() * 2.2,
      size: 1 + Math.random() * 1.6,
    }));

  const drawScene = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const st = stateRef.current;

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#050712");
    bg.addColorStop(1, "#0b0706");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Scrolling stars
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    st.stars.forEach((s) => {
      ctx.globalAlpha = 0.35 + s.speed * 0.2;
      ctx.fillRect(s.x, s.y, s.size, s.size * 2.2);
    });
    ctx.globalAlpha = 1;

    // Pickups (Amber Star Orbs + Cyan Shields)
    st.pickups.forEach((p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = p.kind === "shield" ? "#38bdf8" : "#fbbf24";
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 0, p.r * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Asteroids
    st.rocks.forEach((r) => {
      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.rotate(r.rot);
      ctx.fillStyle = "#4b4240";
      ctx.strokeStyle = "#fb923c";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, r.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#292321";
      ctx.beginPath();
      ctx.arc(-r.r * 0.25, -r.r * 0.2, r.r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Sparks / Particles
    st.particles.forEach((pt) => {
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Stylized Playful Mini UFO Ship
    const blinkSkip = st.invulnFrames > 0 && Math.floor(st.invulnFrames / 4) % 2 === 0;
    if (!blinkSkip) {
      const sx = st.shipX;
      const sy = h - 42;

      if (st.shield) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.8)";
        ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, sy, 31, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Thruster beam
      ctx.fillStyle = "rgba(255, 107, 43, 0.45)";
      ctx.beginPath();
      ctx.moveTo(sx - 10, sy + 7);
      ctx.lineTo(sx + 10, sy + 7);
      ctx.lineTo(sx, sy + 24);
      ctx.closePath();
      ctx.fill();

      // UFO Saucer Rim
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.ellipse(sx, sy + 2, 24, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Dome canopy
      ctx.fillStyle = "#ff7a45";
      ctx.beginPath();
      ctx.arc(sx, sy - 2, 11, Math.PI, 0);
      ctx.fill();
    }
  }, []);

  const startGame = () => {
    stateRef.current = {
      shipX: 280,
      targetX: null,
      lives: 3,
      shield: false,
      score: 0,
      invulnFrames: 0,
      stars: makeStars(),
      rocks: [],
      pickups: [],
      particles: [],
      frame: 0,
    };
    setScore(0);
    setLives(3);
    setHasShield(false);
    setStatus("playing");
  };

  useEffect(() => {
    stateRef.current.stars = makeStars();
    drawScene();
  }, [drawScene]);

  useEffect(() => {
    if (status !== "playing") return;

    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        e.preventDefault();
        stateRef.current.targetX = null;
        keysRef.current.left = true;
      }
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        e.preventDefault();
        stateRef.current.targetX = null;
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keysRef.current.left = false;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keysRef.current.right = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let rafId;
    const tick = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      const st = stateRef.current;
      st.frame += 1;

      if (keysRef.current.left) st.shipX -= 5.8;
      if (keysRef.current.right) st.shipX += 5.8;
      if (st.targetX !== null) {
        st.shipX += (st.targetX - st.shipX) * 0.25;
      }
      st.shipX = Math.max(28, Math.min(w - 28, st.shipX));

      if (st.invulnFrames > 0) st.invulnFrames -= 1;

      const difficulty = 1 + Math.min(1.6, st.score / 550);

      st.stars.forEach((s) => {
        s.y += s.speed * difficulty;
        if (s.y > h) {
          s.y = -4;
          s.x = Math.random() * w;
        }
      });

      // Spawn asteroids
      if (st.frame % Math.max(16, Math.round(30 / difficulty)) === 0) {
        st.rocks.push({
          x: 24 + Math.random() * (w - 48),
          y: -24,
          r: 12 + Math.random() * 11,
          speed: (2.3 + Math.random() * 2.1) * difficulty,
          rot: Math.random() * 6,
        });
      }

      // Spawn bonus stars / shields
      if (st.frame % 75 === 0) {
        st.pickups.push({
          x: 24 + Math.random() * (w - 48),
          y: -18,
          r: 9,
          speed: 2.5,
          kind: Math.random() < 0.22 && !st.shield ? "shield" : "star",
        });
      }

      const sx = st.shipX;
      const sy = h - 42;

      const emit = (x, y, color, count) => {
        for (let i = 0; i < count; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 1 + Math.random() * 3.5;
          st.particles.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            size: 2 + Math.random() * 2.5,
            life: 1,
            color,
          });
        }
      };

      // Update pickups
      for (let i = st.pickups.length - 1; i >= 0; i--) {
        const p = st.pickups[i];
        p.y += p.speed;
        if (Math.hypot(p.x - sx, p.y - sy) < p.r + 22) {
          if (p.kind === "shield") {
            st.shield = true;
            setHasShield(true);
            emit(p.x, p.y, "#38bdf8", 12);
          } else {
            st.score += 25;
            setScore(st.score);
            emit(p.x, p.y, "#fbbf24", 10);
          }
          st.pickups.splice(i, 1);
        } else if (p.y > h + 24) {
          st.pickups.splice(i, 1);
        }
      }

      // Update asteroids
      for (let i = st.rocks.length - 1; i >= 0; i--) {
        const r = st.rocks[i];
        r.y += r.speed;
        r.rot += 0.03;

        if (st.invulnFrames === 0 && Math.hypot(r.x - sx, r.y - sy) < r.r + 16) {
          st.rocks.splice(i, 1);
          if (st.shield) {
            st.shield = false;
            setHasShield(false);
            st.invulnFrames = 35;
            emit(sx, sy, "#38bdf8", 16);
          } else {
            st.lives -= 1;
            setLives(st.lives);
            st.invulnFrames = 55;
            emit(sx, sy, "#ff6b2b", 18);
            if (st.lives <= 0) {
              setStatus("over");
              setBestScore((prev) => {
                const best = Math.max(prev, st.score);
                try {
                  localStorage.setItem("sid_ufo_dodge_best", String(best));
                } catch {
                  // Ignore storage errors
                }
                return best;
              });
              drawScene();
              return;
            }
          }
          continue;
        }

        if (r.y > h + 30) {
          st.rocks.splice(i, 1);
          st.score += 5;
          setScore(st.score);
        }
      }

      // Update particles
      for (let i = st.particles.length - 1; i >= 0; i--) {
        const pt = st.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 0.04;
        if (pt.life <= 0) st.particles.splice(i, 1);
      }

      drawScene();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      cancelAnimationFrame(rafId);
    };
  }, [status, drawScene]);

  const pointerSteer = (clientX) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    stateRef.current.targetX = ((clientX - rect.left) / rect.width) * canvas.width;
  };

  return (
    <div className="flex flex-col h-full min-h-0 gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold">
          <span className="text-white">
            Score: <span className="text-accent-warm">{score}</span>
          </span>
          <span className="text-gray-400 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            Best: <span className="text-white">{Math.max(bestScore, score)}</span>
          </span>
          <span className="flex items-center gap-1">
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < lives ? "fill-rose-500 text-rose-500" : "text-gray-600"
                }`}
              />
            ))}
          </span>
          {hasShield && (
            <span className="inline-flex items-center gap-1 text-sky-400 text-xs">
              <Shield className="w-3.5 h-3.5 fill-sky-400/20" />
              Shield
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#080504] hover:bg-[#ffedd5] text-xs font-bold cursor-pointer"
        >
          {status === "playing" ? (
            <RotateCcw className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
          <span>{status === "playing" ? "Restart" : "Play UFO Dodger"}</span>
        </button>
      </div>

      <div className="relative flex-1 min-h-[200px] flex items-center justify-center rounded-2xl bg-[#060711] border border-white/12 overflow-hidden p-1.5">
        <canvas
          ref={canvasRef}
          width={560}
          height={330}
          onMouseMove={(e) => pointerSteer(e.clientX)}
          onTouchMove={(e) => {
            if (e.touches[0]) pointerSteer(e.touches[0].clientX);
          }}
          className="w-full h-full max-w-[560px] max-h-[330px] object-contain rounded-xl touch-none"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
            <h4 className="font-display text-xl font-bold text-white mb-1">
              {status === "over" ? "Great Flight!" : "UFO Galaxy Dodger"}
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 mb-4 max-w-xs">
              {status === "over"
                ? `Final Score: ${score} pts. Grab cyan shields and golden orbs next flight!`
                : "Move your mouse, slide your finger, or use Arrow keys to dodge asteroids."}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080504] hover:bg-[#ffedd5] text-xs font-bold shadow-[0_0_24px_rgba(255,107,43,0.35)] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{status === "over" ? "Fly Again" : "Launch Saucer"}</span>
            </button>
          </div>
        )}
      </div>

      <div className="shrink-0 flex items-center justify-between text-xs text-gray-400">
        <span>Move pointer / slide or use ← → buttons</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onMouseDown={() => {
              stateRef.current.targetX = null;
              keysRef.current.left = true;
            }}
            onMouseUp={() => {
              keysRef.current.left = false;
            }}
            onMouseLeave={() => {
              keysRef.current.left = false;
            }}
            onClick={() => {
              stateRef.current.targetX = null;
              stateRef.current.shipX = Math.max(28, stateRef.current.shipX - 36);
            }}
            aria-label="Steer UFO Left"
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={() => {
              stateRef.current.targetX = null;
              keysRef.current.right = true;
            }}
            onMouseUp={() => {
              keysRef.current.right = false;
            }}
            onMouseLeave={() => {
              keysRef.current.right = false;
            }}
            onClick={() => {
              stateRef.current.targetX = null;
              stateRef.current.shipX = Math.min(532, stateRef.current.shipX + 36);
            }}
            aria-label="Steer UFO Right"
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 text-white cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ===========================================================================
// GAME 2: COSMIC BREAKER DX (Ball Trail + Shatter Sparks + Combo + 3 Lives)
// ===========================================================================
function CosmicBreakerDX() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("idle"); // 'idle' | 'playing' | 'won' | 'over'
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(1);

  const stateRef = useRef({
    paddleX: 230,
    ballX: 280,
    ballY: 270,
    vx: 3.3,
    vy: -3.6,
    bricks: [],
    sparks: [],
    trail: [],
    score: 0,
    lives: 3,
    combo: 1,
  });

  const buildBricks = () => {
    const palette = ["#ff6b2b", "#ff8a4c", "#e5e0dc", "#9ca3af", "#d67a45"];
    const out = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 8; c++) {
        out.push({
          x: 20 + c * 66,
          y: 22 + r * 24,
          w: 58,
          h: 15,
          alive: true,
          color: palette[r % palette.length],
        });
      }
    }
    return out;
  };

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const st = stateRef.current;

    ctx.fillStyle = "#080607";
    ctx.fillRect(0, 0, w, h);

    // Bricks
    st.bricks.forEach((b) => {
      if (!b.alive) return;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.w, b.h, 5);
      ctx.fill();
    });

    // Trail behind ball
    st.trail.forEach((t, i) => {
      ctx.globalAlpha = ((i + 1) / st.trail.length) * 0.45;
      ctx.fillStyle = "#ff7a45";
      ctx.beginPath();
      ctx.arc(t.x, t.y, 4 + i * 0.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Shatter sparks
    st.sparks.forEach((sp) => {
      ctx.globalAlpha = Math.max(0, sp.life);
      ctx.fillStyle = sp.color;
      ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
    });
    ctx.globalAlpha = 1;

    // Paddle
    const pGrad = ctx.createLinearGradient(st.paddleX, 0, st.paddleX + 102, 0);
    pGrad.addColorStop(0, "#fbbf24");
    pGrad.addColorStop(0.5, "#ffffff");
    pGrad.addColorStop(1, "#ff6b2b");
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.roundRect(st.paddleX, h - 24, 102, 11, 6);
    ctx.fill();

    // Glowing Ball
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(st.ballX, st.ballY, 7.5, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const startBreaker = () => {
    stateRef.current = {
      paddleX: 230,
      ballX: 280,
      ballY: 268,
      vx: 3.3,
      vy: -3.6,
      bricks: buildBricks(),
      sparks: [],
      trail: [],
      score: 0,
      lives: 3,
      combo: 1,
    };
    setScore(0);
    setLives(3);
    setCombo(1);
    setStatus("playing");
  };

  useEffect(() => {
    stateRef.current.bricks = buildBricks();
    drawFrame();
  }, [drawFrame]);

  useEffect(() => {
    if (status !== "playing") return;
    let rafId;

    const tick = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      const st = stateRef.current;

      st.trail.push({ x: st.ballX, y: st.ballY });
      if (st.trail.length > 7) st.trail.shift();

      st.ballX += st.vx;
      st.ballY += st.vy;

      if (st.ballX < 8 || st.ballX > w - 8) st.vx *= -1;
      if (st.ballY < 8) st.vy *= -1;

      if (
        st.vy > 0 &&
        st.ballY >= h - 32 &&
        st.ballY <= h - 16 &&
        st.ballX >= st.paddleX - 8 &&
        st.ballX <= st.paddleX + 110
      ) {
        const hitPos = (st.ballX - (st.paddleX + 51)) / 51;
        st.vx = hitPos * 4.8;
        st.vy = -Math.abs(st.vy);
        st.combo = 1;
        setCombo(1);
      }

      for (const b of st.bricks) {
        if (!b.alive) continue;
        if (
          st.ballX >= b.x - 6 &&
          st.ballX <= b.x + b.w + 6 &&
          st.ballY >= b.y - 6 &&
          st.ballY <= b.y + b.h + 6
        ) {
          b.alive = false;
          st.vy *= -1;
          st.score += 20 * st.combo;
          st.combo = Math.min(5, st.combo + 1);
          setScore(st.score);
          setCombo(st.combo);

          for (let k = 0; k < 10; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 1.2 + Math.random() * 2.8;
            st.sparks.push({
              x: b.x + b.w / 2,
              y: b.y + b.h / 2,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              size: 2.5 + Math.random() * 2,
              life: 1,
              color: b.color,
            });
          }
          break;
        }
      }

      for (let i = st.sparks.length - 1; i >= 0; i--) {
        const sp = st.sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.04;
        if (sp.life <= 0) st.sparks.splice(i, 1);
      }

      if (st.bricks.every((b) => !b.alive)) {
        drawFrame();
        setStatus("won");
        return;
      }

      if (st.ballY > h + 14) {
        st.lives -= 1;
        setLives(st.lives);
        if (st.lives <= 0) {
          setStatus("over");
          return;
        }
        st.ballX = st.paddleX + 51;
        st.ballY = h - 42;
        st.vx = 3.1;
        st.vy = -3.6;
        st.trail = [];
        st.combo = 1;
        setCombo(1);
      }

      drawFrame();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [status, drawFrame]);

  const movePaddle = (clientX) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width - 51;
    stateRef.current.paddleX = Math.max(8, Math.min(canvas.width - 110, x));
  };

  return (
    <div className="flex flex-col h-full min-h-0 gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold">
          <span className="text-white">
            Score: <span className="text-accent-warm">{score}</span>
          </span>
          {combo > 1 && <span className="text-amber-400 text-xs">{combo}x Streak!</span>}
          <span className="flex items-center gap-1">
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < lives ? "fill-rose-500 text-rose-500" : "text-gray-600"
                }`}
              />
            ))}
          </span>
        </div>

        <button
          type="button"
          onClick={startBreaker}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#080504] hover:bg-[#ffedd5] text-xs font-bold cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{status === "playing" ? "Restart" : "Start Game"}</span>
        </button>
      </div>

      <div className="relative flex-1 min-h-[210px] flex items-center justify-center rounded-2xl bg-[#080607] border border-white/12 overflow-hidden p-1.5">
        <canvas
          ref={canvasRef}
          width={560}
          height={330}
          onMouseMove={(e) => movePaddle(e.clientX)}
          onTouchMove={(e) => {
            if (e.touches[0]) movePaddle(e.touches[0].clientX);
          }}
          className="w-full h-full max-w-[560px] max-h-[330px] object-contain rounded-xl touch-none"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 bg-black/72 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
            <h4 className="font-display text-xl font-bold text-white mb-1">
              {status === "won"
                ? "Galaxy Cleared!"
                : status === "over"
                ? "Great Match!"
                : "Cosmic Breaker DX"}
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 mb-4 max-w-xs">
              Slide your cursor or finger to bounce the plasma orb and smash all glowing bricks.
            </p>
            <button
              type="button"
              onClick={startBreaker}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080504] hover:bg-[#ffedd5] text-xs font-bold shadow-[0_0_24px_rgba(56,189,248,0.3)] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{status === "idle" ? "Start Breaker" : "Play Again"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ===========================================================================
// GAME 3: EMBER SNAKE DX (Stylized Eyes, Orbs, Pop Particles, Smooth Turns)
// ===========================================================================
const SNAKE_COLS = 18;
const SNAKE_ROWS = 11;

function EmberSnakeDX() {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem("sid_snake_dx_best") || 0);
    } catch {
      return 0;
    }
  });

  const gameRef = useRef({
    snake: [
      { x: 6, y: 5 },
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    food: { x: 12, y: 5 },
    burst: null,
    score: 0,
  });

  const spawnFood = (snake) => {
    for (let i = 0; i < 100; i++) {
      const fx = Math.floor(Math.random() * SNAKE_COLS);
      const fy = Math.floor(Math.random() * SNAKE_ROWS);
      if (!snake.some((s) => s.x === fx && s.y === fy)) return { x: fx, y: fy };
    }
    return { x: 2, y: 2 };
  };

  const drawBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cw = w / SNAKE_COLS;
    const ch = h / SNAKE_ROWS;
    const g = gameRef.current;

    ctx.fillStyle = "#080605";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 107, 43, 0.06)";
    for (let x = 0; x < SNAKE_COLS; x++) {
      for (let y = 0; y < SNAKE_ROWS; y++) {
        ctx.fillRect(x * cw + cw * 0.5 - 1, y * ch + ch * 0.5 - 1, 2, 2);
      }
    }

    // Eat burst ring
    if (g.burst && g.burst.alpha > 0.05) {
      ctx.strokeStyle = `rgba(255, 122, 69, ${g.burst.alpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(g.burst.x, g.burst.y, g.burst.r, 0, Math.PI * 2);
      ctx.stroke();
      g.burst.r += 4;
      g.burst.alpha *= 0.8;
    }

    // Energy Orb
    const fx = g.food.x * cw + cw / 2;
    const fy = g.food.y * ch + ch / 2;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(fx, fy, Math.min(cw, ch) * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff6b2b";
    ctx.beginPath();
    ctx.arc(fx - 2, fy - 2, 3, 0, Math.PI * 2);
    ctx.fill();

    // Snake Body (Theme-Matched Warm Ember & Dark Obsidian Charcoal)
    g.snake.forEach((seg, idx) => {
      const head = idx === 0;
      const pad = head ? 2 : 3.5;
      ctx.fillStyle = head ? "#ff6b2b" : idx % 2 === 0 ? "#d95722" : "#9c3b14";
      ctx.beginPath();
      ctx.roundRect(seg.x * cw + pad, seg.y * ch + pad, cw - pad * 2, ch - pad * 2, head ? 8 : 6);
      ctx.fill();

      if (head) {
        const cx = seg.x * cw + cw / 2;
        const cy = seg.y * ch + ch / 2;
        ctx.fillStyle = "#0b0605";
        ctx.beginPath();
        ctx.arc(cx - 4, cy - 2, 2.2, 0, Math.PI * 2);
        ctx.arc(cx + 4, cy - 2, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }, []);

  const startSnake = () => {
    const startBody = [
      { x: 6, y: 5 },
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ];
    gameRef.current = {
      snake: startBody,
      dir: { x: 1, y: 0 },
      nextDir: { x: 1, y: 0 },
      food: spawnFood(startBody),
      burst: null,
      score: 0,
    };
    setScore(0);
    setStatus("playing");
    drawBoard();
  };

  const steer = useCallback(
    (nx, ny) => {
      if (status !== "playing") return;
      const cur = gameRef.current.dir;
      if (cur.x + nx === 0 && cur.y + ny === 0) return;
      gameRef.current.nextDir = { x: nx, y: ny };
    },
    [status]
  );

  useEffect(() => {
    drawBoard();
  }, [drawBoard]);

  useEffect(() => {
    if (status !== "playing") return;
    const onKeyDown = (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") steer(0, -1);
      if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") steer(0, 1);
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") steer(-1, 0);
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") steer(1, 0);
    };
    window.addEventListener("keydown", onKeyDown);

    const timer = setInterval(() => {
      const g = gameRef.current;
      g.dir = g.nextDir;
      const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y };
      const hitWall = head.x < 0 || head.x >= SNAKE_COLS || head.y < 0 || head.y >= SNAKE_ROWS;
      const hitSelf = g.snake.some((s) => s.x === head.x && s.y === head.y);
      if (hitWall || hitSelf) {
        setStatus("over");
        setBestScore((prev) => {
          const updated = Math.max(prev, g.score);
          try {
            localStorage.setItem("sid_snake_dx_best", String(updated));
          } catch {
            // Ignore storage errors
          }
          return updated;
        });
        return;
      }

      const next = [head, ...g.snake];
      if (head.x === g.food.x && head.y === g.food.y) {
        g.score += 10;
        setScore(g.score);
        g.burst = {
          x: (g.food.x + 0.5) * (540 / SNAKE_COLS),
          y: (g.food.y + 0.5) * (330 / SNAKE_ROWS),
          r: 8,
          alpha: 0.9,
        };
        g.food = spawnFood(next);
      } else {
        next.pop();
      }
      g.snake = next;
      drawBoard();
    }, 125);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearInterval(timer);
    };
  }, [status, drawBoard, steer]);

  return (
    <div className="flex flex-col h-full min-h-0 gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold">
          <span className="text-white">
            Score: <span className="text-accent-warm">{score}</span>
          </span>
          <span className="text-gray-400 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            Best: <span className="text-white">{Math.max(bestScore, score)}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={startSnake}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#080504] hover:bg-[#ffedd5] text-xs font-bold cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{status === "playing" ? "Restart" : "Play Snake"}</span>
        </button>
      </div>

      <div className="relative flex-1 min-h-[200px] flex items-center justify-center rounded-2xl bg-[#080605] border border-white/12 overflow-hidden p-1.5">
        <canvas
          ref={canvasRef}
          width={540}
          height={330}
          className="w-full h-full max-w-[540px] max-h-[330px] object-contain rounded-xl"
        />
        {status !== "playing" && (
          <div className="absolute inset-0 bg-black/72 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
            <h4 className="font-display text-xl font-bold text-white mb-1">
              {status === "over" ? "Nice Run!" : "Ember Snake DX"}
            </h4>
            <p className="text-xs sm:text-sm text-gray-300 mb-4 max-w-xs">
              Collect the glowing orange orbs without hitting the edges.
            </p>
            <button
              type="button"
              onClick={startSnake}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080504] hover:bg-[#ffedd5] text-xs font-bold cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{status === "idle" ? "Start Snake" : "Play Again"}</span>
            </button>
          </div>
        )}
      </div>

      <div className="shrink-0 flex items-center justify-between">
        <span className="text-xs text-gray-400 hidden sm:inline">
          Use Arrow Keys / WASD or tap controls →
        </span>
        <div className="flex items-center gap-1.5 mx-auto sm:mx-0">
          <button
            type="button"
            onClick={() => steer(-1, 0)}
            aria-label="Snake Left"
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => steer(0, -1)}
            aria-label="Snake Up"
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 text-white cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => steer(0, 1)}
            aria-label="Snake Down"
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 text-white cursor-pointer"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => steer(1, 0)}
            aria-label="Snake Right"
            className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 text-white cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ===========================================================================
// EXPORTED ARCADE HUB (Windows-11 Friendly Vibrant Game Switcher)
// ===========================================================================
export default function MiniArcadeGames() {
  const [selectedId, setSelectedId] = useState("dodger");

  return (
    <div className="flex flex-col h-full min-h-0 gap-3">
      {/* Game Picker Cards */}
      <div className="shrink-0 grid grid-cols-1 sm:grid-cols-3 gap-2">
        {GAME_CATALOG.map((g) => {
          const Icon = g.icon;
          const active = g.id === selectedId;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className={`text-left rounded-2xl p-2.5 sm:p-3 border transition-all cursor-pointer bg-gradient-to-br ${g.gradient} ${
                active
                  ? "border-accent-warm shadow-[0_0_20px_rgba(255,107,43,0.18)]"
                  : "border-white/10 hover:border-white/25 opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-black/45 border border-white/15 flex items-center justify-center">
                    <Icon className={`w-4 h-4 ${g.iconColor}`} />
                  </div>
                  <span className="font-display text-xs sm:text-sm font-bold text-white">
                    {g.title}
                  </span>
                </div>
                <span className="text-[0.62rem] font-semibold text-gray-300 hidden md:inline">
                  {g.badge}
                </span>
              </div>
              <p className="text-[0.7rem] text-gray-300 leading-snug line-clamp-1">{g.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Active Game Area */}
      <div className="flex-1 min-h-0">
        {selectedId === "dodger" && <UfoDodgerGame />}
        {selectedId === "breaker" && <CosmicBreakerDX />}
        {selectedId === "snake" && <EmberSnakeDX />}
      </div>
    </div>
  );
}
