"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

// Ensures pixel assembly runs once per fresh page load and stays crisp on revisit
let hasPlayedHeroPixels = false;

interface PixelRevealPortraitProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  startReveal: boolean;
}

interface PixelParticle {
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  r: number;
  g: number;
  b: number;
  a: number;
  delay: number;
  accent: string | null;
}

export function PixelRevealPortrait({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  startReveal,
}: PixelRevealPortraitProps) {
  const prefersReduced = useReducedMotion();
  const [animStatus, setAnimStatus] = useState<"waiting" | "playing" | "done">(
    () => (hasPlayedHeroPixels ? "done" : "waiting")
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReduced || hasPlayedHeroPixels) {
      hasPlayedHeroPixels = true;
      const id = setTimeout(() => {
        if (imageWrapRef.current) {
          imageWrapRef.current.style.opacity = "1";
        }
        setAnimStatus("done");
      }, 0);
      return () => clearTimeout(id);
    }
  }, [prefersReduced]);

  useEffect(() => {
    if (!startReveal || prefersReduced || hasPlayedHeroPixels) return;

    let cancelled = false;
    const safetyTimer = setTimeout(() => {
      if (cancelled) return;
      hasPlayedHeroPixels = true;
      if (imageWrapRef.current) {
        imageWrapRef.current.style.opacity = "1";
      }
      setAnimStatus("done");
    }, 1700);

    const img = new window.Image();
    img.src = src;

    img.onload = () => {
      if (cancelled) return;

      const cols = 34;
      const rows = Math.max(1, Math.round(cols * (height / width)));
      const offscreen = document.createElement("canvas");
      offscreen.width = cols;
      offscreen.height = rows;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) {
        hasPlayedHeroPixels = true;
        if (imageWrapRef.current) imageWrapRef.current.style.opacity = "1";
        setAnimStatus("done");
        return;
      }

      offCtx.drawImage(img, 0, 0, cols, rows);
      const data = offCtx.getImageData(0, 0, cols, rows).data;

      const cellSize = 14;
      const canvasW = cols * cellSize;
      const canvasH = rows * cellSize;
      const centerX = canvasW / 2;
      const centerY = canvasH / 2;

      const particles: PixelParticle[] = [];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = (row * cols + col) * 4;
          const a = data[idx + 3];
          if (a < 28) continue;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          const tx = col * cellSize;
          const ty = row * cellSize;

          // Deterministic scatter hash so SSR/CSR stay consistent
          const seed = (row * 73 + col * 139) % 997;
          const angle = ((seed % 360) * Math.PI) / 180;
          const radius = 58 + (seed % 82);
          const dxFromCenter = tx - centerX;
          const dyFromCenter = ty - centerY;

          const sx =
            tx + Math.cos(angle) * radius + dxFromCenter * 0.28;
          const sy =
            ty + Math.sin(angle) * radius + dyFromCenter * 0.22 - 24;

          // Wave sweeps smoothly from bottom/center upward + tiny jitter
          const normalizedRow = 1 - row / rows;
          const jitter = ((seed % 19) / 19) * 0.14;
          const delay = Math.min(0.42, normalizedRow * 0.28 + jitter);

          const accent =
            seed % 17 === 0
              ? "#2563EB"
              : seed % 23 === 0
              ? "#DB2777"
              : null;

          particles.push({
            tx,
            ty,
            sx,
            sy,
            r,
            g,
            b,
            a: a / 255,
            delay,
            accent,
          });
        }
      }

      setAnimStatus("playing");

      const startTime = performance.now();
      const durationMs = 960;

      const renderFrame = (now: number) => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) {
          rafRef.current = requestAnimationFrame(renderFrame);
          return;
        }

        if (canvas.width !== canvasW || canvas.height !== canvasH) {
          canvas.width = canvasW;
          canvas.height = canvasH;
        }

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const globalT = Math.min(1, (now - startTime) / durationMs);
        ctx.clearRect(0, 0, canvasW, canvasH);

        // Crossfade canvas -> crisp Image in final 25%
        const imageOpacity =
          globalT > 0.74 ? Math.min(1, (globalT - 0.74) / 0.26) : 0;
        const canvasOpacity =
          globalT > 0.78 ? Math.max(0, 1 - (globalT - 0.78) / 0.22) : 1;

        if (imageWrapRef.current) {
          imageWrapRef.current.style.opacity = String(imageOpacity);
        }
        canvas.style.opacity = String(canvasOpacity);

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const localRaw = (globalT - pt.delay) / (1 - pt.delay);
          if (localRaw <= 0) continue;

          const clamped = Math.min(1, localRaw);
          const eased = 1 - Math.pow(1 - clamped, 3);

          const x = pt.sx + (pt.tx - pt.sx) * eased;
          const y = pt.sy + (pt.ty - pt.sy) * eased;
          const size = cellSize * (1.55 - 0.53 * eased);

          if (pt.accent && clamped > 0.14 && clamped < 0.44) {
            ctx.fillStyle = pt.accent;
            ctx.globalAlpha = 0.9;
          } else {
            ctx.fillStyle = `rgb(${pt.r}, ${pt.g}, ${pt.b})`;
            ctx.globalAlpha = pt.a * Math.min(1, clamped * 1.4);
          }

          ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(size), Math.ceil(size));
        }
        ctx.globalAlpha = 1;

        if (globalT < 1) {
          rafRef.current = requestAnimationFrame(renderFrame);
        } else {
          clearTimeout(safetyTimer);
          hasPlayedHeroPixels = true;
          if (imageWrapRef.current) {
            imageWrapRef.current.style.opacity = "1";
          }
          setAnimStatus("done");
        }
      };

      rafRef.current = requestAnimationFrame(renderFrame);
    };

    img.onerror = () => {
      if (cancelled) return;
      clearTimeout(safetyTimer);
      hasPlayedHeroPixels = true;
      if (imageWrapRef.current) {
        imageWrapRef.current.style.opacity = "1";
      }
      setAnimStatus("done");
    };

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [height, prefersReduced, src, startReveal, width]);

  const showImageImmediately = prefersReduced || animStatus === "done";

  return (
    <div className="relative w-full">
      <div
        ref={imageWrapRef}
        style={{ opacity: showImageImmediately ? 1 : 0 }}
        className="w-full"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          fetchPriority="high"
          sizes={sizes}
          className={className}
        />
      </div>

      {!showImageImmediately && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-contain"
        />
      )}
    </div>
  );
}
