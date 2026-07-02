"use client";

import { useEffect, useRef, useState } from "react";

interface UseTypingEffectOptions {
  speed?: number;
  delay?: number;
  onComplete?: () => void;
}

export function useTypingEffect(
  text: string,
  { speed = 60, delay = 0, onComplete }: UseTypingEffectOptions = {}
) {
  const [displayed, setDisplayed] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setDisplayed("");
    setIsComplete(false);

    let timeoutId: ReturnType<typeof setTimeout>;
    let index = 0;

    const type = () => {
      if (index < text.length) {
        setDisplayed(text.slice(0, index + 1));
        index += 1;
        timeoutId = setTimeout(type, speed);
      } else {
        setIsComplete(true);
        onCompleteRef.current?.();
      }
    };

    timeoutId = setTimeout(type, delay);

    return () => clearTimeout(timeoutId);
  }, [text, speed, delay]);

  return { displayed, isComplete };
}

export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reducedMotion;
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return progress;
}

export function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

export function useBackToTopVisible(threshold = 400) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return visible;
}
