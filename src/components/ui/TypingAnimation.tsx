"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypingAnimationProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  showCursor?: boolean;
  onComplete?: () => void;
}

export function TypingAnimation({
  text,
  speed = 60,
  delay = 0,
  className,
  showCursor = true,
  onComplete,
}: TypingAnimationProps) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const type = () => {
      if (index < text.length) {
        setDisplayed(text.slice(0, index + 1));
        index += 1;
        timeoutId = setTimeout(type, speed);
      } else {
        setDone(true);
        onComplete?.();
      }
    };

    timeoutId = setTimeout(type, delay);
    return () => clearTimeout(timeoutId);
  }, [text, speed, delay, onComplete]);

  return (
    <span className={cn(className, showCursor && done && "blink-cursor")}>
      {displayed}
    </span>
  );
}
