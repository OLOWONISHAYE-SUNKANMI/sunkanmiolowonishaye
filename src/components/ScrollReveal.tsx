"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  threshold = 0.08,
}: ScrollRevealProps) {
  // Always visible by default so SSR, no-JS, and reduced-motion never hide essential content.
  // Subtle fade/slide enhancement runs strictly via IntersectionObserver callbacks.
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const element = ref.current;
    if (!element) return;

    let timerId: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delayMs > 0) {
            timerId = setTimeout(() => setHidden(false), delayMs);
          } else {
            setHidden(false);
          }
          observer.unobserve(element);
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          setHidden(true);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(element);

    return () => {
      if (timerId) clearTimeout(timerId);
      observer.disconnect();
    };
  }, [delayMs, threshold]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${
        hidden ? "opacity-0 translate-y-5" : "opacity-100 translate-y-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
