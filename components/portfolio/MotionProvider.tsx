"use client";

import * as React from "react";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { EditorialCursor } from "@/components/portfolio/EditorialCursor";

interface SmoothScrollContextValue {
  scrollTo: (target: string | number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: (target) => {
    if (typeof window === "undefined") return;
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
  },
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    if (document.body.style.overflow === "hidden") {
      lenis.stop();
    }

    const observer = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      } else {
        lenis.start();
      }
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  const scrollTo = useCallback(
    (target: string | number) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(target, { offset: 0 });
        return;
      }

      if (typeof window === "undefined") return;
      const behavior = prefersReduced ? "auto" : "smooth";
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior });
      } else {
        document.querySelector(target)?.scrollIntoView({ behavior });
      }
    },
    [prefersReduced]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      <MotionConfig reducedMotion="user">
        {/* Subtle Editorial Paper Grain Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] editorial-grain opacity-[0.032] mix-blend-multiply"
        />
        <EditorialCursor />
        {children}
      </MotionConfig>
    </SmoothScrollContext.Provider>
  );
}
