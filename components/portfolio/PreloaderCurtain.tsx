"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

// Module-level flag ensures fresh page loads play the opening while intra-app
// navigation (e.g. returning from /projects) skips replaying it.
let hasPlayedIntro = false;

type OpeningPhase = "writing" | "dissolve" | "done";

interface PreloaderCurtainProps {
  onRevealStart?: () => void;
}

const TOTAL_TILES = 60;
const WELCOME_TEXT = "welcome to my portfolio";
const WELCOME_CHARS = Array.from(WELCOME_TEXT);
// Index where "my portfolio" begins inside "welcome to my portfolio"
const ACCENT_START_IDX = "welcome to ".length;

const microSparks = [
  { id: "s1", size: 6, color: "bg-[#2563EB]", top: "24%", left: "18%", dy: -12, delay: 0.1 },
  { id: "s2", size: 5, color: "bg-[#DB2777]", top: "30%", left: "80%", dy: 14, delay: 0.35 },
  { id: "s3", size: 4, color: "bg-[#FAF8F4]/70", top: "68%", left: "22%", dy: -10, delay: 0.55 },
  { id: "s4", size: 6, color: "bg-[#DB2777]", top: "64%", left: "78%", dy: -14, delay: 0.2 },
  { id: "s5", size: 5, color: "bg-[#2563EB]", top: "46%", left: "10%", dy: 10, delay: 0.45 },
  { id: "s6", size: 4, color: "bg-[#F9A8D4]", top: "48%", left: "88%", dy: -8, delay: 0.7 },
];

export function PreloaderCurtain({ onRevealStart }: PreloaderCurtainProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<OpeningPhase>(() =>
    hasPlayedIntro ? "done" : "writing"
  );
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const onRevealStartRef = useRef(onRevealStart);
  const revealedRef = useRef(false);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
  }, [onRevealStart]);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const notifyRevealOnce = useCallback(() => {
    if (!revealedRef.current) {
      revealedRef.current = true;
      onRevealStartRef.current?.();
    }
  }, []);

  const triggerDissolve = useCallback(() => {
    clearAllTimers();
    notifyRevealOnce();
    setPhase((prev) => (prev === "done" ? "done" : "dissolve"));

    const doneTimer = setTimeout(() => {
      hasPlayedIntro = true;
      setPhase("done");
    }, 720);
    timersRef.current.push(doneTimer);
  }, [clearAllTimers, notifyRevealOnce]);

  useEffect(() => {
    if (hasPlayedIntro || prefersReduced) {
      hasPlayedIntro = true;
      const id = setTimeout(() => {
        notifyRevealOnce();
        setPhase("done");
      }, 0);
      return () => clearTimeout(id);
    }

    document.body.style.overflow = "hidden";

    const dissolveTimer = setTimeout(() => {
      notifyRevealOnce();
      setPhase("dissolve");

      const doneTimer = setTimeout(() => {
        hasPlayedIntro = true;
        setPhase("done");
      }, 720);
      timersRef.current.push(doneTimer);
    }, 1650);

    timersRef.current.push(dissolveTimer);

    return () => {
      clearAllTimers();
      document.body.style.overflow = "";
    };
  }, [clearAllTimers, notifyRevealOnce, prefersReduced]);

  useEffect(() => {
    if (phase === "done") {
      document.body.style.overflow = "";
    }
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="preloader-curtain"
          data-lenis-prevent
          aria-live="polite"
          aria-label="Opening greeting: hello, welcome to my portfolio"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Pixel-Tile Mosaic Backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-6 grid-rows-10 sm:grid-cols-10 sm:grid-rows-6 pointer-events-none"
          >
            {Array.from({ length: TOTAL_TILES }).map((_, i) => {
              const col = i % 10;
              const row = Math.floor(i / 10);
              const jitter = ((i * 37) % 11) * 0.014;
              const tileDelay = (row + col) * 0.015 + jitter;
              const flashColor =
                i % 7 === 0
                  ? "#2563EB"
                  : i % 11 === 0
                  ? "#DB2777"
                  : "#111216";

              return (
                <motion.div
                  key={i}
                  initial={{ scale: 1, opacity: 1, backgroundColor: "#111216" }}
                  animate={
                    phase === "dissolve"
                      ? {
                          scale: 0,
                          opacity: 0,
                          backgroundColor: flashColor,
                        }
                      : { scale: 1, opacity: 1, backgroundColor: "#111216" }
                  }
                  transition={{
                    duration: 0.34,
                    delay: phase === "dissolve" ? tileDelay : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="w-full h-full will-change-transform"
                />
              );
            })}
          </div>

          {/* Subtle Paper Grain Overlay */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: phase === "dissolve" ? 0 : 0.06 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 editorial-grain"
          />

          {/* Top Editorial Tag */}
          <motion.div
            animate={
              phase === "dissolve"
                ? { opacity: 0, y: -8 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.25 }}
            className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between text-[11px] font-mono font-bold tracking-[0.16em] uppercase text-[#94A3B8]"
          >
            <span>DIMAS BAS · PORTFOLIO 2026</span>
            <span className="hidden sm:inline text-[#CBD2DF]">
              FULL-STACK &amp; CREATIVE DEV
            </span>
          </motion.div>

          {/* Subtle Floating Micro-Pixel Sparks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
          >
            {microSparks.map((spark) => (
              <motion.span
                key={spark.id}
                style={{
                  width: spark.size,
                  height: spark.size,
                  top: spark.top,
                  left: spark.left,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  phase === "dissolve"
                    ? { opacity: 0, scale: 0 }
                    : {
                        opacity: [0, 0.85, 0.45, 0.85],
                        scale: 1,
                        y: [0, spark.dy, 0],
                      }
                }
                transition={{
                  duration: 2.2,
                  delay: spark.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute rounded-[1px] ${spark.color}`}
              />
            ))}
          </div>

          {/* Center Handwriting Greeting: "hello." -> "welcome to my portfolio" */}
          <motion.div
            animate={
              phase === "dissolve"
                ? { opacity: 0, scale: 0.94, y: -10 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center justify-center w-full max-w-3xl text-center"
          >
            {/* Line 1: Handwritten "hello." with Ink Nib Sweep */}
            <div className="relative inline-block px-2">
              <motion.p
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 0.62, ease: [0.37, 0, 0.63, 1] }}
                className="font-script text-6xl sm:text-8xl lg:text-[108px] font-bold leading-none tracking-normal text-[#FAF8F4]"
              >
                hello<span className="text-[#DB2777]">.</span>
              </motion.p>

              {/* Glowing Ink-Nib Tracer Dot */}
              <motion.span
                aria-hidden="true"
                initial={{ left: "0%", opacity: 1, scale: 1 }}
                animate={{ left: "100%", opacity: [1, 1, 0], scale: [1, 1.15, 0.4] }}
                transition={{
                  duration: 0.62,
                  ease: [0.37, 0, 0.63, 1],
                  times: [0, 0.85, 1],
                }}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#DB2777] shadow-[0_0_16px_rgba(219,39,119,0.95)]"
              />
            </div>

            {/* Line 2: Character-by-Character Handwritten "welcome to my portfolio" */}
            <div className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center px-2">
              <p className="font-script text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-tight tracking-normal inline-flex flex-wrap items-center justify-center">
                {WELCOME_CHARS.map((ch, idx) => {
                  const isAccent = idx >= ACCENT_START_IDX;
                  return (
                    <motion.span
                      key={`${ch}-${idx}`}
                      initial={{ opacity: 0, y: 8, rotate: -5 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: 0.48 + idx * 0.032,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block ${
                        isAccent ? "text-[#F9A8D4]" : "text-[#FAF8F4]"
                      }`}
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </motion.span>
                  );
                })}
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0, 1, 0] }}
                  transition={{
                    duration: 0.9,
                    delay: 0.48 + WELCOME_CHARS.length * 0.032,
                    repeat: Infinity,
                  }}
                  className="inline-block w-[2.5px] h-7 sm:h-10 bg-[#2563EB] ml-1.5 rounded-full"
                />
              </p>
            </div>

            {/* Handwritten SVG Brush Flourish Underline */}
            <svg
              viewBox="0 0 320 24"
              fill="none"
              aria-hidden="true"
              className="mt-3 w-52 sm:w-72 h-5 overflow-visible"
            >
              <defs>
                <linearGradient
                  id="preloader-flourish-grad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#DB2777" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 8 15 Q 95 4, 175 13 T 312 9"
                stroke="url(#preloader-flourish-grad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 0.52,
                  delay: 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>
          </motion.div>

          {/* Skip Button for Keyboard & Returning Visitors */}
          <motion.button
            type="button"
            onClick={triggerDissolve}
            animate={{ opacity: phase === "dissolve" ? 0 : 1 }}
            aria-label="Skip opening greeting"
            className="absolute bottom-6 right-6 z-20 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#CBD2DF] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Skip Intro →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
