"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Framer-style bi-directional clip-mask reveal (`overflow-hidden` -> smooth glide).
 * Animates upward when scrolling down, and glides smoothly back in when scrolling up to the top.
 */
export function MaskedReveal({
  children,
  delayMs = 0,
  className = "",
  immediate = false,
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  immediate?: boolean;
}) {
  const [revealed, setRevealed] = useState(true);
  const [fromTop, setFromTop] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    if (immediate) {
      setRevealed(false);
      const id = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(id);
    }

    const initialRect = el.getBoundingClientRect();
    if (initialRect.top >= window.innerHeight * 0.96) {
      setFromTop(false);
      setRevealed(false);
    } else if (initialRect.bottom <= 0) {
      setFromTop(true);
      setRevealed(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
        } else {
          setFromTop(entry.boundingClientRect.top < 0);
          setRevealed(false);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{
          transitionDelay: revealed ? `${delayMs}ms` : "0ms",
        }}
        className={`transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          revealed
            ? "translate-y-0 opacity-100"
            : fromTop
            ? "-translate-y-[70%] opacity-0"
            : "translate-y-[105%] opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Bi-directional staggered fade + directional lift reveal for bento tiles and cards.
 */
export function StaggerReveal({
  children,
  delayMs = 0,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(true);
  const [fromTop, setFromTop] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const initialRect = el.getBoundingClientRect();
    if (initialRect.top > window.innerHeight * 0.96) {
      setFromTop(false);
      setVisible(false);
    } else if (initialRect.bottom < 0) {
      setFromTop(true);
      setVisible(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          setFromTop(entry.boundingClientRect.top < 0);
          setVisible(false);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible
          ? "opacity-100 translate-y-0 scale-100"
          : fromTop
          ? "opacity-0 -translate-y-6 scale-[0.98]"
          : "opacity-0 translate-y-7 scale-[0.98]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Signature Ignitex scroll-linked word-by-word opacity reveal
 * (naturally bi-directional as user scrolls down or back up).
 */
export function ScrollWordReveal({
  segments,
  className = "",
}: {
  segments: { text: string; script?: boolean }[];
  className?: string;
}) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [progress, setProgress] = useState(1);

  const tokens: { word: string; script?: boolean }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((word) => {
      if (word.trim()) {
        tokens.push({ word, script: seg.script });
      }
    });
  });

  useEffect(() => {
    if (prefersReducedMotion()) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const total = tokens.length;

  return (
    <h2 ref={containerRef} className={className}>
      {tokens.map((token, idx) => {
        const threshold = idx / Math.max(1, total);
        const span = 1 / Math.max(1, total);
        const wordOpacity = Math.max(
          0.18,
          Math.min(1, 0.18 + ((progress - threshold) / (span * 2.2)) * 0.82)
        );

        return (
          <span
            key={`${token.word}-${idx}`}
            style={{ opacity: wordOpacity }}
            className={`inline-block transition-opacity duration-150 mr-[0.26em] ${
              token.script
                ? "font-script text-[1.18em] font-normal leading-[0.8] px-0.5"
                : ""
            }`}
          >
            {token.word}
          </span>
        );
      })}
    </h2>
  );
}

/**
 * Signature Ignitex kinetic opposing horizontal scroll parallax
 * (naturally bi-directional as user scrolls down or back up).
 */
export function KineticIdeasLockup() {
  const ref = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let rafId = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh && rect.bottom > 0) {
        const ratio = (vh - rect.top) / (vh + rect.height) - 0.5;
        setShift(ratio);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const dx = Math.round(shift * 64);
  const ampScale = 1 + shift * 0.08;

  return (
    <div ref={ref} className="relative select-none py-4 sm:py-8 overflow-hidden">
      <div
        style={{ transform: `translate3d(${dx}px, 0, 0)` }}
        className="text-[clamp(3.5rem,12vw,10.5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-[#05080c] will-change-transform transition-transform duration-100 ease-out"
      >
        Ideas
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 -my-3 sm:-my-8">
        <span
          aria-hidden="true"
          style={{ transform: `scale(${ampScale.toFixed(3)})` }}
          className="font-script text-[clamp(5.5rem,17vw,15rem)] leading-[0.75] text-[#c4c4c8] mx-auto will-change-transform transition-transform duration-100 ease-out"
        >
          &amp;
        </span>
      </div>
      <div
        style={{ transform: `translate3d(${-dx}px, 0, 0)` }}
        className="text-right text-[clamp(3.5rem,12vw,10.5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-[#05080c] will-change-transform transition-transform duration-100 ease-out"
      >
        Execution
      </div>
    </div>
  );
}

/**
 * Bi-directional smooth ease-out count-up number whenever scrolled into view
 * (replays cleanly when scrolling back up as well as scrolling down).
 */
export function AnimatedCounter({
  target,
  durationMs = 950,
}: {
  target: number;
  durationMs?: number;
}) {
  const [value, setValue] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cancelAnimationFrame(animFrameRef.current);
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = now - start;
            const t = Math.min(1, elapsed / durationMs);
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(Math.max(1, Math.round(eased * target)));
            if (t < 1) {
              animFrameRef.current = requestAnimationFrame(step);
            } else {
              setValue(target);
            }
          };

          setValue(0);
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          cancelAnimationFrame(animFrameRef.current);
          setValue(0);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      observer.disconnect();
    };
  }, [target, durationMs]);

  return <span ref={ref}>{value}</span>;
}
