"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  CircularScrollStamp,
  MagneticWrap,
  RollingNumber,
  SplitTextReveal,
  TextScramble,
} from "@/components/portfolio/MotionPrimitives";

export type ProjectFilter = "all" | "webapp" | "uiux";

interface ProjectsSectionProps {
  projects: Project[];
  filter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  onSelectProject: (project: Project) => void;
}

const bridgeDots = [
  { id: "wd-1", size: 14, color: "bg-[#2563EB]", top: "18%", left: "14%" },
  { id: "wd-2", size: 10, color: "bg-[#DB2777]", top: "76%", left: "22%" },
  { id: "wd-3", size: 16, color: "bg-[#111216]", top: "24%", left: "48%" },
  { id: "wd-4", size: 8, color: "bg-[#60A5FA]", top: "78%", left: "60%" },
  { id: "wd-5", size: 14, color: "bg-[#F472B6]", top: "20%", left: "82%" },
];

export function ProjectsSection({
  projects,
  filter,
  onFilterChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const desktopRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [maxTranslate, setMaxTranslate] = useState(0);

  const filteredProjects = projects.filter((p) =>
    filter === "all" ? true : p.category === filter
  );

  const counts = {
    all: projects.length,
    webapp: projects.filter((p) => p.category === "webapp").length,
    uiux: projects.filter((p) => p.category === "uiux").length,
  };

  // Curated 4 featured works on homepage when "all", or matching subset when filtered
  const showcaseProjects =
    filter === "all"
      ? [
          projects[0],
          projects[1],
          projects[2],
          projects[4],
        ].filter(Boolean)
      : filteredProjects.slice(0, 4);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const next = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(next);
    };

    const rafId = requestAnimationFrame(measure);
    const observer = new ResizeObserver(() => measure());
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [filter, showcaseProjects.length]);

  const { scrollYProgress } = useScroll({
    target: desktopRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);
  const introNudge = useTransform(smoothProgress, [0, 0.25], ["10vw", "-4vw"]);
  const dotDriftA = useTransform(smoothProgress, [0, 1], [30, -90]);
  const dotDriftB = useTransform(smoothProgress, [0, 1], [-20, 70]);

  const scrollRunwayVh = Math.max(280, (showcaseProjects.length + 2) * 88);

  const tabOptions: {
    id: ProjectFilter;
    label: string;
    activeBg: string;
    idleClass: string;
  }[] = [
    {
      id: "all",
      label: `All (${counts.all})`,
      activeBg: "bg-[#111216]",
      idleClass: "bg-white text-[#475060] border-[#E2E5EC] hover:border-[#CBD2DF]",
    },
    {
      id: "webapp",
      label: `Web App (${counts.webapp})`,
      activeBg: "bg-[#2563EB]",
      idleClass: "bg-white text-[#475060] border-[#E2E5EC] hover:border-[#BFDBFE]",
    },
    {
      id: "uiux",
      label: `UI/UX (${counts.uiux})`,
      activeBg: "bg-[#DB2777]",
      idleClass:
        "bg-[#FDF2F8] text-[#9D174D] border-[#F9A8D4] hover:bg-[#FCE7F3]",
    },
  ];

  return (
    <section
      id="works"
      className="scroll-mt-20 relative bg-[#FAF8F4] border-b border-[#E2E5EC]"
    >
      {/* Desktop Unified Horizontal Runway: SELECTED works -> Featured Projects -> Archive */}
      <div
        ref={desktopRef}
        style={
          { "--works-scroll-h": `${scrollRunwayVh}vh` } as React.CSSProperties
        }
        className="hidden md:block relative md:h-[var(--works-scroll-h)]"
      >
        <div
          ref={viewportRef}
          className={`sticky top-0 h-screen flex flex-col justify-between bg-[#FAF8F4] ${
            prefersReduced ? "overflow-x-auto overflow-y-hidden" : "overflow-hidden"
          }`}
        >
          {/* Subtle Architectural Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-65 z-0"
          />

          {/* Top Control Strip (Clears Floating Pill Navbar) */}
          <div className="relative z-20 max-w-7xl w-full mx-auto px-6 lg:px-8 pt-[86px] pb-3 flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-mono text-xs font-bold tracking-[0.08em] text-[#2563EB] uppercase shrink-0">
                <TextScramble text="01 / SELECTED WORKS" />
              </span>
              <h2 className="font-serif text-xl lg:text-2xl font-bold tracking-tight text-[#111216] truncate">
                <SplitTextReveal text="Featured Projects." />
              </h2>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div
                className="inline-flex items-center gap-1.5"
                role="tablist"
                aria-label="Filter project categories"
              >
                {tabOptions.map((tab) => {
                  const isSelected = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => onFilterChange(tab.id)}
                      className={`relative min-h-[40px] px-3.5 rounded-full text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        isSelected
                          ? "border-transparent text-white"
                          : tab.idleClass
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="works-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className={`absolute inset-0 rounded-full ${tab.activeBg}`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {!prefersReduced && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block w-28 xl:w-36 h-1.5 rounded-full bg-[#E2E5EC] overflow-hidden"
                >
                  <motion.div
                    style={{ scaleX: smoothProgress }}
                    className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#DB2777]"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Continuous Right-to-Left Horizontal Track */}
          <div className="relative z-10 flex-1 flex items-center overflow-hidden">
            <motion.div
              ref={trackRef}
              style={prefersReduced ? undefined : { x: trackX }}
              className="flex items-center gap-8 lg:gap-12 px-8 lg:px-14 w-max will-change-transform"
            >
              {/* Slide 0: SELECTED works Intro Panel */}
              <div className="relative w-[86vw] lg:w-[82vw] shrink-0 flex flex-col items-center justify-center py-8">
                {bridgeDots.map((dot, idx) => (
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
                        ? dotDriftA
                        : dotDriftB,
                    }}
                    className={`pointer-events-none absolute rounded-full ${dot.color} opacity-80`}
                  />
                ))}

                <div className="flex flex-col items-center mb-4">
                  <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#2563EB] uppercase">
                    SCROLL TO EXPLORE MY
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-2 h-5 w-[1.5px] bg-gradient-to-b from-[#2563EB] to-[#DB2777]"
                  />
                </div>

                <motion.p
                  style={prefersReduced ? undefined : { x: introNudge }}
                  className="font-display font-extrabold uppercase text-[12vw] xl:text-[168px] leading-[0.88] tracking-tight text-[#111216] whitespace-nowrap select-none"
                >
                  SELECTED{" "}
                  <span className="font-serif italic font-normal text-[#BE185D] lowercase">
                    works
                  </span>
                </motion.p>

                <span className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5A6272]">
                  KEEP SCROLLING → PROJECT 01
                </span>
              </div>

              {/* Slides 1..N: Horizontal Featured Project Cards */}
              <AnimatePresence mode="popLayout">
                {showcaseProjects.map((project, index) => {
                  const isUiux = project.category === "uiux";
                  const indexLabel = `${String(index + 1).padStart(2, "0")} / ${String(
                    showcaseProjects.length
                  ).padStart(2, "0")}`;

                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={
                        prefersReduced ? false : { opacity: 0, scale: 0.96 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="w-[80vw] max-w-[960px] shrink-0"
                    >
                      <Card
                        className={`overflow-hidden rounded-[28px] bg-white shadow-[0_18px_48px_-14px_rgba(17,18,22,0.1)] ${
                          isUiux ? "border-[#F9A8D4]" : "border-[#E2E5EC]"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 px-6 pt-4 pb-3 border-b border-[#E2E5EC]/80 bg-[#FAF8F4]/60">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold tracking-wider text-[#5A6272] mr-1">
                              {indexLabel}
                            </span>
                            <Badge variant={isUiux ? "pink" : "blue"}>
                              {project.type.toUpperCase()}
                            </Badge>
                            <Badge variant="outline">
                              {isUiux ? "UI/UX" : "WEB APP"}
                            </Badge>
                          </div>
                          {project.role && (
                            <Badge variant="secondary">
                              Role: {project.role}
                            </Badge>
                          )}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 lg:p-6 items-center">
                          <div className="lg:col-span-5 flex flex-col items-start">
                            <h3 className="font-display font-extrabold text-3xl lg:text-[34px] tracking-tight text-[#111216] leading-[1.02] mb-2.5">
                              {project.title}
                            </h3>

                            <p className="text-xs lg:text-sm text-[#272B35] leading-relaxed mb-4 line-clamp-3">
                              {project.desc}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mb-5">
                              {project.tech.slice(0, 4).map((t) => (
                                <Badge key={t} variant="secondary">
                                  #{t}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <MagneticWrap>
                                <Button
                                  size="default"
                                  onClick={() => onSelectProject(project)}
                                >
                                  View Details
                                </Button>
                              </MagneticWrap>

                              {project.liveUrl && (
                                <MagneticWrap>
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                                      isUiux
                                        ? "bg-[#FCE7F3] text-[#9D174D] border border-[#F9A8D4] hover:bg-[#DB2777] hover:text-white"
                                        : "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] hover:bg-[#2563EB] hover:text-white"
                                    }`}
                                  >
                                    <span>
                                      {isUiux ? "Figma Prototype" : "Live Demo"}
                                    </span>
                                    <ExternalLink
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                  </a>
                                </MagneticWrap>
                              )}

                              {project.githubUrl && (
                                <MagneticWrap>
                                  <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-[#F1F3F7] text-[#111216] border border-[#E2E5EC] hover:border-[#CBD2DF] text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                                  >
                                    <Code2
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>GitHub</span>
                                  </a>
                                </MagneticWrap>
                              )}
                            </div>
                          </div>

                          <div className="lg:col-span-7 relative">
                            <button
                              type="button"
                              data-cursor="View ↗"
                              onClick={() => onSelectProject(project)}
                              aria-label={`Open case study details for ${project.title}`}
                              className="relative w-full aspect-[16/10] max-h-[340px] rounded-2xl overflow-hidden bg-[#F1F3F7] border border-[#E2E5EC] group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                            >
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="640px"
                                className={
                                  project.portrait
                                    ? "object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                    : "object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                }
                              />
                            </button>

                            <div className="absolute -bottom-3 -right-2 z-20">
                              <CircularScrollStamp
                                text="VIEW CASE STUDY • INSPECT • "
                                ariaLabel={`Inspect ${project.title} case study`}
                                size={82}
                                accent={isUiux ? "pink" : "blue"}
                                icon="up-right"
                                onClick={() => onSelectProject(project)}
                              />
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Final Slide: Complete Archive CTA */}
              <div className="w-[52vw] max-w-[540px] shrink-0 pr-6">
                <Card className="rounded-[28px] bg-white border-[#F9A8D4] p-8 lg:p-10 shadow-[0_18px_48px_-14px_rgba(17,18,22,0.1)] flex flex-col justify-between min-h-[320px]">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#BE185D] block mb-3">
                      COMPLETE CATALOG
                    </span>
                    <h3 className="font-display font-extrabold text-4xl lg:text-5xl text-[#111216] leading-[0.98] tracking-tight">
                      Explore all{" "}
                      <span className="font-serif italic font-normal text-[#BE185D]">
                        <RollingNumber value={counts.all} /> works.
                      </span>
                    </h3>
                    <p className="text-sm text-[#5A6272] mt-3 leading-relaxed">
                      Filter by technology stack, search by role, and inspect
                      all deployed apps &amp; Figma prototypes.
                    </p>
                  </div>

                  <div className="pt-6">
                    <MagneticWrap>
                      <Link
                        href="/projects"
                        data-cursor="Archive ↗"
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#111216] hover:bg-[#272B35] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <span>
                          Open Archive (<RollingNumber value={counts.all} />)
                        </span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </MagneticWrap>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>

          {/* Subtle Bottom Hint */}
          <div className="relative z-20 max-w-7xl w-full mx-auto px-6 lg:px-8 pb-4 flex items-center justify-between text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5A6272]">
            <span>SCROLL VERTICAL TO SLIDE HORIZONTALLY</span>
            <span>{showcaseProjects.length} FEATURED ON HOMEPAGE</span>
          </div>
        </div>
      </div>

      {/* Mobile Non-Pinned Layout */}
      <div className="md:hidden py-14 px-4 space-y-8">
        <div>
          <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#2563EB] uppercase block mb-1.5">
            01 / SELECTED WORKS
          </span>
          <p className="font-display font-extrabold uppercase text-[46px] leading-[0.92] tracking-tight text-[#111216]">
            SELECTED{" "}
            <span className="font-serif italic font-normal text-[#BE185D] lowercase">
              works
            </span>
          </p>
          <p className="text-sm text-[#5A6272] mt-2">
            Built and deployed web applications, full-stack systems, and UI/UX
            prototypes.
          </p>

          <div
            className="mt-5 inline-flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter project categories"
          >
            {tabOptions.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(tab.id)}
                  className={`relative min-h-[44px] px-4 rounded-full text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isSelected
                      ? `${tab.activeBg} border-transparent text-white`
                      : tab.idleClass
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          {showcaseProjects.map((project, index) => {
            const isUiux = project.category === "uiux";
            return (
              <Card
                key={project.id}
                className={`overflow-hidden rounded-3xl bg-white ${
                  isUiux ? "border-[#F9A8D4]" : "border-[#E2E5EC]"
                }`}
              >
                <div className="p-4 pb-0">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F1F3F7] border border-[#E2E5EC] block"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="100vw"
                      className={
                        project.portrait
                          ? "object-contain p-2"
                          : "object-cover object-top"
                      }
                    />
                  </button>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#5A6272]">
                      0{index + 1}
                    </span>
                    <Badge variant={isUiux ? "pink" : "blue"}>
                      {project.type.toUpperCase()}
                    </Badge>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl text-[#111216]">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#272B35] leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <Badge key={t} variant="secondary">
                        #{t}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <Button size="sm" onClick={() => onSelectProject(project)}>
                      View Details
                    </Button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-semibold"
                      >
                        <span>{isUiux ? "Figma" : "Live Demo"}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white border border-[#E2E5EC] p-6 space-y-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#BE185D] block">
            COMPLETE CATALOG
          </span>
          <h3 className="font-serif text-xl font-bold text-[#111216]">
            Inspect all {counts.all} built projects
          </h3>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[#111216] text-white text-xs font-semibold"
          >
            <span>Open Archive ({counts.all})</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
