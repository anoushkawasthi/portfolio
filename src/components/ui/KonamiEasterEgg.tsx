"use client";

import { useEffect, useState } from "react";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

const CHARS = "01{}[]<>/\\|@#$%^&*ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function KonamiEasterEgg() {
  const [active, setActive] = useState(false);
  const [chars, setChars] = useState<{ id: number; x: number; char: string; delay: number }[]>([]);

  useEffect(() => {
    let index = 0;

    const onKey = (e: KeyboardEvent) => {
      if (e.code === KONAMI[index]) {
        index += 1;
        if (index === KONAMI.length) {
          index = 0;
          triggerRain();
        }
      } else {
        index = e.code === KONAMI[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const triggerRain = () => {
    const newChars = Array.from({ length: 60 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      char: CHARS[Math.floor(Math.random() * CHARS.length)],
      delay: Math.random() * 2,
    }));
    setChars(newChars);
    setActive(true);
    setTimeout(() => {
      setActive(false);
      setChars([]);
    }, 3000);
  };

  if (!active) return null;

  return (
    <div className="konami-rain" aria-hidden>
      {chars.map((c) => (
        <span
          key={c.id}
          className="konami-char"
          style={{
            left: `${c.x}%`,
            animationDelay: `${c.delay}s`,
            fontSize: `${12 + Math.random() * 12}px`,
          }}
        >
          {c.char}
        </span>
      ))}
    </div>
  );
}
