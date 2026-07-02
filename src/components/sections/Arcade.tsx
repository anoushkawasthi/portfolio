"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Play, RotateCcw } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const GRID_W = 30;
const GRID_H = 14;
const CELL = 22;
const WIDTH = GRID_W * CELL;
const HEIGHT = GRID_H * CELL;
const BEST_KEY = "portfolio-arcade-best";
const START_SPEED = 150;
const MIN_SPEED = 75;

type Vec = { x: number; y: number };
type Status = "idle" | "playing" | "over";

const DIRS: Record<string, Vec> = {
  arrowup: { x: 0, y: -1 },
  w: { x: 0, y: -1 },
  arrowdown: { x: 0, y: 1 },
  s: { x: 0, y: 1 },
  arrowleft: { x: -1, y: 0 },
  a: { x: -1, y: 0 },
  arrowright: { x: 1, y: 0 },
  d: { x: 1, y: 0 },
};

function randomFood(snake: Vec[]): Vec {
  let cell: Vec;
  do {
    cell = {
      x: Math.floor(Math.random() * GRID_W),
      y: Math.floor(Math.random() * GRID_H),
    };
  } while (snake.some((s) => s.x === cell.x && s.y === cell.y));
  return cell;
}

function initialSnake(): Vec[] {
  const midY = Math.floor(GRID_H / 2);
  const midX = Math.floor(GRID_W / 2);
  return [
    { x: midX + 1, y: midY },
    { x: midX, y: midY },
    { x: midX - 1, y: midY },
  ];
}

function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snakeRef = useRef<Vec[]>(initialSnake());
  const dirRef = useRef<Vec>({ x: 1, y: 0 });
  const nextDirRef = useRef<Vec>({ x: 1, y: 0 });
  const foodRef = useRef<Vec>(randomFood(snakeRef.current));
  const speedRef = useRef(START_SPEED);
  const scoreRef = useRef(0);
  const bestRef = useRef(0);
  const touchStart = useRef<Vec | null>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    const stored = Number(localStorage.getItem(BEST_KEY) ?? "0");
    if (!Number.isNaN(stored)) {
      bestRef.current = stored;
      setBest(stored);
    }
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(canvas);
    const accent = css.getPropertyValue("--text-accent").trim() || "#22d3ee";
    const grid = css.getPropertyValue("--border-color").trim() || "#27272a";
    const bg = css.getPropertyValue("--bg-primary").trim() || "#0a0a0a";

    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== WIDTH * dpr) {
      canvas.width = WIDTH * dpr;
      canvas.height = HEIGHT * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.strokeStyle = grid;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID_W; i += 1) {
      ctx.beginPath();
      ctx.moveTo(i * CELL, 0);
      ctx.lineTo(i * CELL, HEIGHT);
      ctx.stroke();
    }
    for (let i = 1; i < GRID_H; i += 1) {
      ctx.beginPath();
      ctx.moveTo(0, i * CELL);
      ctx.lineTo(WIDTH, i * CELL);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const food = foodRef.current;
    ctx.save();
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL / 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const snake = snakeRef.current;
    snake.forEach((seg, i) => {
      ctx.fillStyle = accent;
      ctx.globalAlpha = i === 0 ? 1 : Math.max(0.4, 0.95 - i * 0.05);
      const pad = i === 0 ? 1.5 : 2.5;
      const r = 4;
      const x = seg.x * CELL + pad;
      const y = seg.y * CELL + pad;
      const w = CELL - pad * 2;
      ctx.beginPath();
      ctx.roundRect(x, y, w, w, r);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }, []);

  const endGame = useCallback(() => {
    const final = scoreRef.current;
    if (final > bestRef.current) {
      bestRef.current = final;
      setBest(final);
      localStorage.setItem(BEST_KEY, String(final));
    }
    setStatus("over");
  }, []);

  const tick = useCallback(() => {
    const dir = nextDirRef.current;
    dirRef.current = dir;
    const head = snakeRef.current[0];
    const nx = head.x + dir.x;
    const ny = head.y + dir.y;

    if (nx < 0 || ny < 0 || nx >= GRID_W || ny >= GRID_H) {
      endGame();
      return;
    }

    const ate = nx === foodRef.current.x && ny === foodRef.current.y;
    const body = ate ? snakeRef.current : snakeRef.current.slice(0, -1);
    if (body.some((s) => s.x === nx && s.y === ny)) {
      endGame();
      return;
    }

    const next = [{ x: nx, y: ny }, ...snakeRef.current];
    if (ate) {
      foodRef.current = randomFood(next);
      scoreRef.current += 1;
      setScore(scoreRef.current);
      speedRef.current = Math.max(MIN_SPEED, speedRef.current - 5);
    } else {
      next.pop();
    }
    snakeRef.current = next;
  }, [endGame]);

  const start = useCallback(() => {
    snakeRef.current = initialSnake();
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    foodRef.current = randomFood(snakeRef.current);
    speedRef.current = START_SPEED;
    scoreRef.current = 0;
    setScore(0);
    setStatus("playing");
  }, []);

  const steer = useCallback((d: Vec) => {
    const cur = dirRef.current;
    if (d.x === -cur.x && d.y === -cur.y) return;
    if (d.x === cur.x && d.y === cur.y) return;
    nextDirRef.current = d;
  }, []);

  useEffect(() => {
    if (status !== "playing") {
      draw();
      return;
    }
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const frame = (now: number) => {
      acc += now - last;
      last = now;
      while (acc >= speedRef.current) {
        acc -= speedRef.current;
        tick();
      }
      draw();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [status, tick, draw]);

  useEffect(() => {
    if (status !== "playing") return;
    const onKey = (e: KeyboardEvent) => {
      const d = DIRS[e.key.toLowerCase()];
      if (d) {
        e.preventDefault();
        steer(d);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [status, steer]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current || status !== "playing") return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      steer({ x: dx > 0 ? 1 : -1, y: 0 });
    } else {
      steer({ x: 0, y: dy > 0 ? 1 : -1 });
    }
    touchStart.current = null;
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-4 flex items-center justify-between font-mono text-sm">
        <span style={{ color: "var(--text-secondary)" }}>
          SCORE <span style={{ color: "var(--text-accent)" }}>{String(score).padStart(3, "0")}</span>
        </span>
        <span className="section-title !mb-0">snake.exe</span>
        <span style={{ color: "var(--text-secondary)" }}>
          BEST <span style={{ color: "var(--text-accent)" }}>{String(best).padStart(3, "0")}</span>
        </span>
      </div>

      <div
        className="relative w-full overflow-hidden rounded-2xl border"
        style={{ borderColor: "var(--border-color)", aspectRatio: `${GRID_W} / ${GRID_H}` }}
      >
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          className="h-full w-full touch-none"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-label="Snake game board"
        />

        <AnimatePresence>
          {status !== "playing" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center backdrop-blur-sm"
              style={{ background: "color-mix(in srgb, var(--bg-primary) 70%, transparent)" }}
            >
              {status === "over" && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--text-accent)" }}>
                    game over
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                    {score} {score === best && score > 0 ? "· new best!" : `pts`}
                  </p>
                </div>
              )}
              {status === "idle" && (
                <p className="max-w-[15rem] font-mono text-sm" style={{ color: "var(--text-secondary)" }}>
                  Eat the dots. Don&apos;t bite yourself.
                </p>
              )}
              <button
                type="button"
                onClick={start}
                className="btn-primary"
                data-cursor-ring
              >
                {status === "over" ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {status === "over" ? "Play again" : "Start game"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Touch D-pad */}
      <div className="mt-5 grid grid-cols-3 gap-2 sm:hidden" aria-hidden={status !== "playing"}>
        <span />
        <DpadButton onPress={() => steer({ x: 0, y: -1 })} label="Up"><ArrowUp className="h-5 w-5" /></DpadButton>
        <span />
        <DpadButton onPress={() => steer({ x: -1, y: 0 })} label="Left"><ArrowLeft className="h-5 w-5" /></DpadButton>
        <DpadButton onPress={() => steer({ x: 0, y: 1 })} label="Down"><ArrowDown className="h-5 w-5" /></DpadButton>
        <DpadButton onPress={() => steer({ x: 1, y: 0 })} label="Right"><ArrowRight className="h-5 w-5" /></DpadButton>
      </div>

      <p className="mt-5 text-center font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
        <span className="hidden sm:inline">Arrow keys / WASD to move · </span>
        <span className="sm:hidden">Swipe or tap the pad · </span>
        psst — open the terminal (Ctrl+M) and run <span style={{ color: "var(--text-accent)" }}>neofetch</span> for my real stack.
      </p>
    </div>
  );
}

function DpadButton({
  onPress,
  label,
  children,
}: {
  onPress: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onPress}
      className="flex items-center justify-center rounded-lg border py-3 transition-colors active:scale-95"
      style={{
        borderColor: "var(--border-color)",
        background: "var(--bg-secondary)",
        color: "var(--text-accent)",
      }}
    >
      {children}
    </button>
  );
}

export function Arcade() {
  return (
    <section
      id="play"
      className="py-24"
      style={{ background: "color-mix(in srgb, var(--bg-secondary) 55%, transparent)" }}
    >
      <div className="section-container">
        <SectionHeader
          index="06"
          kicker="Take a break"
          title="Arcade"
          description="Code can wait. Here's a little game — no frameworks, no resume, just snake. Beat your high score."
        />
        <Reveal>
          <SnakeGame />
        </Reveal>
      </div>
    </section>
  );
}
