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
  threshold = 0.06,
}: ScrollRevealProps) {
  // Always visible on SSR; bi-directional IntersectionObserver animates smoothly
  // both when scrolling down and when scrolling back up to the top.
  const [visible, setVisible] = useState(true);
  const [fromTop, setFromTop] = useState(false);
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
            timerId = setTimeout(() => setVisible(true), delayMs);
          } else {
            setVisible(true);
          }
        } else {
          if (timerId) clearTimeout(timerId);
          setFromTop(entry.boundingClientRect.top < 0);
          setVisible(false);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -16px 0px",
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
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible
          ? "opacity-100 translate-y-0"
          : fromTop
          ? "opacity-0 -translate-y-6"
          : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}
