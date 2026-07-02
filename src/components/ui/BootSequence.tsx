"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/config";
import { TERMINAL_SHORTCUTS } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useTypingEffect";

const LINES = [
  "$ whoami",
  `> ${siteConfig.name.toLowerCase()} — software developer`,
  "> loading projects ......... ok",
  "> loading experiments ..... ok",
  "> ready. welcome in.",
];

export function BootSequence() {
  const [show, setShow] = useState(false);
  const [text, setText] = useState("");
  const reduced = useReducedMotion();
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    localStorage.setItem(TERMINAL_SHORTCUTS.storageKeys.bootSeen, "true");
    setShow(false);
  }, []);

  useEffect(() => {
    const seen = localStorage.getItem(TERMINAL_SHORTCUTS.storageKeys.bootSeen);
    if (!seen) setShow(true);
  }, []);

  useEffect(() => {
    if (!show) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";

    if (reduced) {
      setText(LINES.join("\n"));
      const t = setTimeout(finish, 1000);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }

    let line = 0;
    let char = 0;
    let buffer = "";
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (line >= LINES.length) {
        timer = setTimeout(finish, 650);
        return;
      }
      const current = LINES[line];
      if (char <= current.length) {
        setText(buffer + current.slice(0, char));
        char += 1;
        timer = setTimeout(step, 18);
      } else {
        buffer += `${current}\n`;
        line += 1;
        char = 0;
        timer = setTimeout(step, 140);
      }
    };
    step();

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [show, reduced, finish]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="boot"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          onClick={finish}
          onKeyDown={finish}
          role="button"
          tabIndex={0}
          aria-label="Skip intro"
          className="fixed inset-0 z-[200] flex items-center justify-center px-6"
          style={{ background: "var(--bg-primary)" }}
        >
          <div className="grain pointer-events-none absolute inset-0 opacity-40" />
          <pre
            className="text-glow relative max-w-full whitespace-pre-wrap font-mono text-xs leading-relaxed sm:text-sm"
            style={{ color: "var(--text-accent)" }}
          >
            {text}
            <span className="animate-pulse">▋</span>
          </pre>
          <span
            className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-widest"
            style={{ color: "var(--text-secondary)" }}
          >
            press anything to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
