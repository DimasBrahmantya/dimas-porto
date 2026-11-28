"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CV_HREF } from "@/lib/site";
import {
  MagneticWrap,
  RollingNumber,
  ScrollScrubText,
  ShapeReveal,
  SplitTextReveal,
  TextScramble,
} from "@/components/portfolio/MotionPrimitives";
import { TechBrandIcon } from "@/components/portfolio/TechBrandIcon";

interface ExpertiseItem {
  num: string;
  title: string;
  summary: string;
  tags: string[];
  previewImage: string;
  previewLabel: string;
  accent: "blue" | "pink";
}

const expertiseRows: ExpertiseItem[] = [
  {
    num: "01",
    title: "Full-Stack Web Applications",
    summary:
      "End-to-end production apps with Next.js App Router, TypeScript, Supabase RLS, and MongoDB.",
    tags: ["Next.js", "TypeScript", "Supabase"],
    previewImage: "/projects/loyaltycard-v2.png",
    previewLabel: "LoyaltyCard Web App",
    accent: "blue",
  },
  {
    num: "02",
    title: "Backend APIs & Architecture",
    summary:
      "Modular REST services, PostgreSQL atomic RPCs, NestJS microservices, and Laravel hospital workflows.",
    tags: ["Laravel", "NestJS", "PostgreSQL"],
    previewImage: "/projects/securehub-v2.png",
    previewLabel: "Secure Hub · NestJS",
    accent: "blue",
  },
  {
    num: "03",
    title: "Interactive Frontend & Motion",
    summary:
      "Editorial typography, responsive Tailwind CSS v4 layouts, Lenis smooth scroll, and Framer Motion.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    previewImage: "/projects/remadja-v2.png",
    previewLabel: "Remadja.Inc Storefront",
    accent: "pink",
  },
  {
    num: "04",
    title: "UI/UX Prototyping & Systems",
    summary:
      "User-centered wireframes, Figma Auto-Layout component libraries, and clickable flows.",
    tags: ["Figma", "Design Systems"],
    previewImage: "/projects/smartlaundry-v2.png",
    previewLabel: "Smart Laundry · Figma",
    accent: "pink",
  },
];

const stackGroups = [
  {
    title: "FRONTEND & MOTION",
    boxClass: "bg-[#FAF8F4] border-[#E2E5EC]",
    titleClass: "text-[#1D4ED8]",
    items: [
      { label: "Next.js", highlighted: "blue" as const, delay: 0 },
      { label: "React", highlighted: null, delay: 0.3 },
      { label: "TypeScript", highlighted: "blue" as const, delay: 0.6 },
      { label: "Tailwind CSS", highlighted: null, delay: 0.2 },
      { label: "Framer Motion", highlighted: null, delay: 0.8 },
    ],
  },
  {
    title: "BACKEND & DATABASES",
    boxClass: "bg-[#FAF8F4] border-[#E2E5EC]",
    titleClass: "text-[#5A6272]",
    items: [
      { label: "Laravel", highlighted: null, delay: 0.4 },
      { label: "NestJS", highlighted: null, delay: 0.15 },
      { label: "Node.js", highlighted: null, delay: 0.65 },
      { label: "Python", highlighted: null, delay: 0.25 },
      { label: "PostgreSQL RLS", highlighted: null, delay: 0.75 },
      { label: "MySQL", highlighted: null, delay: 0.5 },
      { label: "MongoDB", highlighted: null, delay: 0.1 },
      { label: "Supabase", highlighted: null, delay: 0.55 },
    ],
  },
  {
    title: "WORKFLOW, DEPLOYMENT & UI/UX",
    boxClass: "bg-[#FDF2F8] border-[#F9A8D4]",
    titleClass: "text-[#9D174D]",
    items: [
      { label: "Git", highlighted: null, delay: 0.2 },
      { label: "GitHub", highlighted: null, delay: 0.7 },
      { label: "Vercel", highlighted: "blue" as const, delay: 0.35 },
      { label: "Solo Scrum", highlighted: null, delay: 0.85 },
      { label: "Figma", highlighted: "pink" as const, delay: 0.45 },
      { label: "Design Systems", highlighted: "pink" as const, delay: 0.9 },
    ],
  },
];

const capBridgeDots = [
  { id: "cb-1", size: 14, color: "bg-[#2563EB]", top: "22%", left: "16%" },
  { id: "cb-2", size: 10, color: "bg-[#DB2777]", top: "74%", left: "24%" },
  { id: "cb-3", size: 16, color: "bg-[#111216]", top: "24%", left: "52%" },
  { id: "cb-4", size: 9, color: "bg-[#60A5FA]", top: "78%", left: "66%" },
  { id: "cb-5", size: 14, color: "bg-[#F472B6]", top: "20%", left: "84%" },
];

const internshipHighlights = [
  "Built and improved the hospital's outpatient registration module using Laravel, PHP, MySQL, and Bootstrap.",
  "Used by hospital registration staff and outpatient clinic teams to handle BPJS Kesehatan and general patient intake.",
  "Translated operational feedback from hospital staff into structured patient lookup and queue-slip workflows.",
];

export function ProfileSection() {
  const prefersReduced = useReducedMotion();
  const aboutBridgeRef = useRef<HTMLDivElement>(null);
  const mobileBridgeRef = useRef<HTMLDivElement>(null);
  const capBridgeRef = useRef<HTMLDivElement>(null);
  const mobileCapBridgeRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [activePreview, setActivePreview] = useState<ExpertiseItem | null>(null);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(null);

  // Beat 1: Left-to-Right Horizontal Intro Bridge for About
  const { scrollYProgress: aboutBridgeProgress } = useScroll({
    target: aboutBridgeRef,
    offset: ["start start", "end end"],
  });
  const smoothAboutProgress = useSpring(aboutBridgeProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });
  const aboutX = useTransform(smoothAboutProgress, [0, 1], ["-65vw", "18vw"]);

  const { scrollYProgress: mobileBridgeProgress } = useScroll({
    target: mobileBridgeRef,
    offset: ["start end", "end start"],
  });
  const mobileAboutX = useTransform(
    mobileBridgeProgress,
    [0, 1],
    ["-24vw", "24vw"]
  );

  // Beat 3 Intro: Right-to-Left Horizontal Intro Bridge for Core Expertise
  const { scrollYProgress: capBridgeProgress } = useScroll({
    target: capBridgeRef,
    offset: ["start start", "end end"],
  });
  const smoothCapProgress = useSpring(capBridgeProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });
  const capX = useTransform(smoothCapProgress, [0, 1], ["65vw", "-18vw"]);
  const capDotDriftA = useTransform(smoothCapProgress, [0, 1], [28, -56]);
  const capDotDriftB = useTransform(smoothCapProgress, [0, 1], [-22, 48]);

  const { scrollYProgress: mobileCapProgress } = useScroll({
    target: mobileCapBridgeRef,
    offset: ["start end", "end start"],
  });
  const mobileCapX = useTransform(mobileCapProgress, [0, 1], ["24vw", "-24vw"]);

  // Cursor-following preview coordinates
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 260, damping: 26, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 260, damping: 26, mass: 0.45 });

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !listRef.current) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const rect = listRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left - 112);
    cursorY.set(e.clientY - rect.top - 74);
  };

  return (
    <section id="about" className="scroll-mt-20 relative bg-[#FAF8F4]">
      {/* BEAT 1: Left-to-Right Horizontal Intro Bridge */}
      <div
        ref={aboutBridgeRef}
        className="hidden md:block relative h-[135vh]"
      >
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden bg-[#FAF8F4] border-b border-[#E2E5EC]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-60 z-0"
          />

          <div className="relative z-10 w-full flex flex-col items-center justify-center px-6">
            <div className="flex flex-col items-center mb-5">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#BE185D] uppercase">
                02 / SCROLL TO DISCOVER
              </span>
              <span
                aria-hidden="true"
                className="mt-2 h-6 w-[1.5px] bg-gradient-to-b from-[#DB2777] to-[#2563EB]"
              />
            </div>

            <div className="w-full flex justify-center overflow-visible">
              <motion.p
                style={prefersReduced ? undefined : { x: aboutX }}
                className="font-display font-extrabold uppercase text-[16vw] xl:text-[205px] leading-[0.88] tracking-tight text-[#111216] whitespace-nowrap select-none will-change-transform"
              >
                ABOUT{" "}
                <span className="font-serif italic font-normal text-[#2563EB] lowercase">
                  me
                </span>
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Compact Left-to-Right About Intro */}
      <div
        ref={mobileBridgeRef}
        className="md:hidden relative py-14 px-4 text-center overflow-hidden border-b border-[#E2E5EC]"
      >
        <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#BE185D] uppercase block mb-2.5">
          02 / SCROLL TO DISCOVER
        </span>
        <motion.p
          style={prefersReduced ? undefined : { x: mobileAboutX }}
          className="font-display font-extrabold uppercase text-[56px] leading-[0.9] tracking-tight text-[#111216] whitespace-nowrap will-change-transform"
        >
          ABOUT{" "}
          <span className="font-serif italic font-normal text-[#2563EB] lowercase">
            me
          </span>
        </motion.p>
      </div>

      {/* BEAT 2: Dedicated ABOUT ME Block (Appears First) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20">
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-center bg-[#E2E5EC] mb-10"
        />

        <div className="mb-12">
          <span className="font-mono text-xs font-bold tracking-[0.08em] text-[#BE185D] uppercase block mb-3">
            <TextScramble text="02 / ABOUT ME" />
          </span>

          <ScrollScrubText
            className="font-display font-extrabold uppercase text-3xl sm:text-5xl lg:text-[54px] leading-[1.03] tracking-tight max-w-5xl"
            segments={[
              { text: "I BUILD" },
              { text: "FULL-STACK WEB APPS", highlight: "blue" },
              { text: "WHERE" },
              { text: "CLEAN ARCHITECTURE" },
              { text: "MEETS" },
              { text: "INTERACTIVE CRAFT.", highlight: "pink" },
            ]}
          />

          <h2 className="sr-only">
            <SplitTextReveal text="About Dimas Brahmantya Aryasena." />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Bio & Language & CV */}
          <ShapeReveal variant="curtain-up" className="lg:col-span-5 flex">
            <Card className="w-full rounded-3xl">
              <CardContent className="p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB] block mb-2">
                    PROFILE
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111216]">
                    Dimas Brahmantya Aryasena
                  </h3>
                  <p className="mt-4 text-sm text-[#272B35] leading-relaxed">
                    Based in Indonesia. Informatics Engineering graduate from
                    Universitas Muhammadiyah Malang focused on building and
                    deploying full-stack web applications, clean APIs, and
                    responsive interfaces.
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E2E5EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#5A6272] uppercase tracking-wider block mb-1">
                      LANGUAGE PROFICIENCY
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#111216]">
                      Indonesian (Native) | English (Intermediate)
                    </p>
                  </div>

                  <MagneticWrap strength={0.16}>
                    <a
                      href={CV_HREF}
                      download="CV-Dimas-Brahmantya-Aryasena.pdf"
                      className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full bg-[#FAF8F4] border border-[#CBD2DF] hover:bg-[#F1F3F7] text-xs font-semibold text-[#111216] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <Download
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>Download CV</span>
                    </a>
                  </MagneticWrap>
                </div>
              </CardContent>
            </Card>
          </ShapeReveal>

          {/* Right: Dedicated Experience & Education Card */}
          <ShapeReveal
            variant="diagonal-wipe"
            delay={0.08}
            className="lg:col-span-7 flex"
          >
            <Card className="w-full rounded-3xl">
              <CardContent className="p-6 sm:p-8 flex flex-col justify-center h-full space-y-7">
                {/* Experience */}
                <motion.div
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3.5"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 20,
                      delay: 0.1,
                    }}
                    className="w-2.5 h-2.5 rounded-full bg-[#DB2777] mt-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#BE185D] uppercase tracking-wider block">
                      FULLSTACK WEB DEVELOPER INTERN | AUG 2025 - SEP 2025
                    </span>
                    <p className="text-lg font-bold text-[#111216] mt-0.5">
                      RSUD Grati Hospital, Pasuruan
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#5A6272] leading-relaxed list-disc pl-4">
                      {internshipHighlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                <div className="border-t border-[#E2E5EC]" />

                {/* Education */}
                <motion.div
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-start gap-3.5"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 20,
                      delay: 0.18,
                    }}
                    className="w-2.5 h-2.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#2563EB] uppercase tracking-wider block">
                      B.SC. INFORMATICS | GPA{" "}
                      <RollingNumber value={3.8} decimals={2} /> / 4.00
                    </span>
                    <p className="text-lg font-bold text-[#111216] mt-0.5">
                      Universitas Muhammadiyah Malang
                    </p>
                    <p className="text-xs sm:text-sm text-[#5A6272] mt-1">
                      Final Thesis: Outpatient Registration System at RSUD Grati
                      Using Solo Scrum
                    </p>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </ShapeReveal>
        </div>
      </div>

      {/* BEAT 3 INTRO: Right-to-Left Horizontal Bridge for Core Expertise */}
      <div
        ref={capBridgeRef}
        className="hidden md:block relative h-[130vh]"
      >
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden bg-[#FAF8F4] border-y border-[#E2E5EC]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-60 z-0"
          />

          {capBridgeDots.map((dot, idx) => (
            <motion.span
              key={dot.id}
              aria-hidden="true"
              style={{
                width: dot.size,
                height: dot.size,
                top: dot.top,
                left: dot.left,
                x: prefersReduced
                  ? 0
                  : idx % 2 === 0
                  ? capDotDriftA
                  : capDotDriftB,
              }}
              className={`pointer-events-none absolute rounded-full ${dot.color} opacity-80 z-10`}
            />
          ))}

          <div className="relative z-10 w-full flex flex-col items-center justify-center px-6">
            <div className="flex flex-col items-center mb-5">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#2563EB] uppercase">
                03 / CAPABILITIES &amp; STACK
              </span>
              <span
                aria-hidden="true"
                className="mt-2 h-6 w-[1.5px] bg-gradient-to-b from-[#2563EB] to-[#DB2777]"
              />
            </div>

            <div className="w-full flex justify-center overflow-visible">
              <motion.p
                style={prefersReduced ? undefined : { x: capX }}
                className="font-display font-extrabold uppercase text-[15vw] xl:text-[192px] leading-[0.88] tracking-tight text-[#111216] whitespace-nowrap select-none will-change-transform"
              >
                CORE{" "}
                <span className="font-serif italic font-normal text-[#BE185D] lowercase">
                  expertise
                </span>
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Compact Right-to-Left Core Expertise Intro */}
      <div
        ref={mobileCapBridgeRef}
        className="md:hidden relative py-14 px-4 text-center overflow-hidden border-y border-[#E2E5EC]"
      >
        <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#2563EB] uppercase block mb-2.5">
          03 / CAPABILITIES &amp; STACK
        </span>
        <motion.p
          style={prefersReduced ? undefined : { x: mobileCapX }}
          className="font-display font-extrabold uppercase text-[52px] leading-[0.9] tracking-tight text-[#111216] whitespace-nowrap will-change-transform"
        >
          CORE{" "}
          <span className="font-serif italic font-normal text-[#BE185D] lowercase">
            expertise
          </span>
        </motion.p>
      </div>

      {/* BEAT 3: Dedicated CORE EXPERTISE & TECH STACK Block */}
      <div id="capabilities">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-24">
          <ShapeReveal variant="fade-up" className="mb-10 sm:mb-12">
            <span className="font-mono text-xs font-bold tracking-[0.08em] text-[#2563EB] uppercase block mb-2">
              <TextScramble text="03 / CAPABILITIES & STACK" />
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111216]">
              <SplitTextReveal text="Core Expertise & Stack." />
            </h2>
          </ShapeReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Structured 3-Group Tech Stack with Hover Logo Pop-Ups */}
            <ShapeReveal variant="curtain-up" className="lg:col-span-5 overflow-visible">
              <Card className="w-full rounded-3xl overflow-visible">
                <CardContent className="p-6 sm:p-8 space-y-5 overflow-visible">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#BE185D] block mb-1.5">
                      VERIFIED TOOLKIT
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111216]">
                      Technologies &amp; Tools
                    </h3>
                    <p className="text-sm text-[#5A6272] mt-1.5 leading-relaxed">
                      Hover any tool pill to reveal its logo. Core frontend,
                      backend, databases, deployment, and Figma systems.
                    </p>
                  </div>

                  <div className="space-y-3.5 overflow-visible">
                    {stackGroups.map((group) => (
                      <div
                        key={group.title}
                        className={`p-4 rounded-2xl border overflow-visible ${group.boxClass}`}
                      >
                        <span
                          className={`font-mono text-[11px] font-bold uppercase tracking-wider block mb-2.5 ${group.titleClass}`}
                        >
                          {group.title}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => {
                            const variant =
                              item.highlighted === "blue"
                                ? "blue"
                                : item.highlighted === "pink"
                                ? "pink"
                                : "outline";
                            const isToolHovered = hoveredTool === item.label;
                            const popBorder =
                              item.highlighted === "pink"
                                ? "border-[#F9A8D4]"
                                : item.highlighted === "blue"
                                ? "border-[#BFDBFE]"
                                : "border-[#CBD2DF]";

                            return (
                              <motion.div
                                key={item.label}
                                whileHover={
                                  prefersReduced
                                    ? undefined
                                    : { y: -4, scale: 1.06 }
                                }
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 20,
                                }}
                                style={
                                  prefersReduced
                                    ? undefined
                                    : { animationDelay: `${item.delay}s` }
                                }
                                className={`relative inline-flex ${
                                  !prefersReduced
                                    ? "animate-float-gentle"
                                    : ""
                                } ${isToolHovered ? "z-30" : "z-0"}`}
                              >
                                <AnimatePresence>
                                  {isToolHovered && (
                                    <motion.div
                                      aria-hidden="true"
                                      initial={
                                        prefersReduced
                                          ? { opacity: 0 }
                                          : { opacity: 0, y: 8, scale: 0.6, rotate: -10 }
                                      }
                                      animate={
                                        prefersReduced
                                          ? { opacity: 1 }
                                          : { opacity: 1, y: 0, scale: 1, rotate: 0 }
                                      }
                                      exit={
                                        prefersReduced
                                          ? { opacity: 0 }
                                          : { opacity: 0, y: 4, scale: 0.72, rotate: 6 }
                                      }
                                      transition={{
                                        type: "spring",
                                        stiffness: 440,
                                        damping: 20,
                                      }}
                                      className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 z-40 w-11 h-11 rounded-2xl bg-white border ${popBorder} shadow-[0_14px_28px_-6px_rgba(17,18,22,0.18)] flex items-center justify-center`}
                                    >
                                      <TechBrandIcon
                                        name={item.label}
                                        className="w-6 h-6"
                                      />
                                      <span
                                        className={`absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white border-r border-b ${popBorder}`}
                                      />
                                    </motion.div>
                                  )}
                                </AnimatePresence>

                                <button
                                  type="button"
                                  onMouseEnter={() => setHoveredTool(item.label)}
                                  onMouseLeave={() =>
                                    setHoveredTool((prev) =>
                                      prev === item.label ? null : prev
                                    )
                                  }
                                  onFocus={() => setHoveredTool(item.label)}
                                  onBlur={() =>
                                    setHoveredTool((prev) =>
                                      prev === item.label ? null : prev
                                    )
                                  }
                                  onClick={() =>
                                    setHoveredTool((prev) =>
                                      prev === item.label ? null : item.label
                                    )
                                  }
                                  aria-label={`${item.label} technology`}
                                  className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                                >
                                  <Badge
                                    variant={variant}
                                    className="h-8 px-3 text-xs font-sans font-semibold select-none shadow-xs"
                                  >
                                    {item.label}
                                  </Badge>
                                </button>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ShapeReveal>

            {/* Right: 4 Interactive Expertise Rows + Cursor-Following Floating Preview */}
            <ShapeReveal
              variant="diagonal-wipe"
              delay={0.08}
              className="lg:col-span-7"
            >
              <Card className="w-full rounded-3xl overflow-hidden">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-[#111216]">
                        What I Build
                      </h3>
                      <p className="text-sm text-[#5A6272] mt-1">
                        Hover any capability row to preview live project work.
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                      INTERACTIVE PREVIEW
                    </span>
                  </div>

                  <div
                    ref={listRef}
                    onMouseMove={handleListMouseMove}
                    onMouseLeave={() => setActivePreview(null)}
                    className="relative divide-y divide-[#E2E5EC] border-y border-[#E2E5EC]"
                  >
                    {expertiseRows.map((row, idx) => {
                      const isMobileOpen = mobileOpenIdx === idx;
                      const isPink = row.accent === "pink";
                      return (
                        <div
                          key={row.num}
                          onMouseEnter={() => setActivePreview(row)}
                          className="group relative py-4 transition-colors hover:bg-[#FAF8F4]/70 px-2 -mx-2 rounded-xl"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setMobileOpenIdx(isMobileOpen ? null : idx)
                            }
                            aria-expanded={isMobileOpen}
                            className="w-full text-left flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
                          >
                            <div className="flex items-start gap-3.5 min-w-0">
                              <span
                                className={`font-mono text-xs font-bold pt-1 shrink-0 ${
                                  isPink ? "text-[#BE185D]" : "text-[#2563EB]"
                                }`}
                              >
                                {row.num}
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-sans text-base sm:text-lg font-bold text-[#111216] group-hover:translate-x-1 transition-transform">
                                  {row.title}
                                </h4>
                                <p className="text-xs sm:text-[13px] text-[#5A6272] mt-1 leading-relaxed">
                                  {row.summary}
                                </p>
                                <div className="flex flex-wrap gap-1.5 mt-2.5">
                                  {row.tags.map((tag) => (
                                    <Badge
                                      key={tag}
                                      variant={isPink ? "pink" : "blue"}
                                      className="text-[10px] py-0 px-2"
                                    >
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <span
                              className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                                isPink
                                  ? "bg-[#FDF2F8] border-[#F9A8D4] text-[#9D174D] group-hover:bg-[#DB2777] group-hover:text-white"
                                  : "bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8] group-hover:bg-[#2563EB] group-hover:text-white"
                              }`}
                              aria-hidden="true"
                            >
                              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </button>

                          <AnimatePresence>
                            {isMobileOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.24 }}
                                className="md:hidden overflow-hidden pt-3"
                              >
                                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#E2E5EC] bg-[#F1F3F7]">
                                  <Image
                                    src={row.previewImage}
                                    alt={row.previewLabel}
                                    fill
                                    sizes="100vw"
                                    className="object-cover object-top"
                                  />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}

                    {/* Desktop Cursor-Following Floating Preview Card */}
                    <AnimatePresence>
                      {!prefersReduced && activePreview && (
                        <motion.div
                          key={activePreview.num}
                          aria-hidden="true"
                          style={{ x: smoothX, y: smoothY }}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.18 }}
                          className="pointer-events-none hidden md:block absolute top-0 left-0 z-30 w-56 rounded-2xl bg-white p-1.5 border border-[#CBD2DF] shadow-[0_20px_44px_-10px_rgba(17,18,22,0.22)]"
                        >
                          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#F1F3F7]">
                            <Image
                              src={activePreview.previewImage}
                              alt=""
                              fill
                              sizes="224px"
                              className="object-cover object-top"
                            />
                          </div>
                          <div className="px-2 py-1.5 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold text-[#111216] truncate">
                              {activePreview.previewLabel}
                            </span>
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                activePreview.accent === "pink"
                                  ? "bg-[#DB2777]"
                                  : "bg-[#2563EB]"
                              }`}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            </ShapeReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
