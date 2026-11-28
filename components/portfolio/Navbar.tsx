"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CV_HREF } from "@/lib/site";
import {
  LiveMalangClock,
  MagneticWrap,
} from "@/components/portfolio/MotionPrimitives";

export type NavTab = "home" | "works" | "about" | "contact";

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onScrollToSection: (id: string) => void;
  onOpenModal: () => void;
}

const navItems: { id: NavTab; num: string; label: string }[] = [
  { id: "home", num: "01", label: "Home" },
  { id: "works", num: "02", label: "Works" },
  { id: "about", num: "03", label: "About" },
  { id: "contact", num: "04", label: "Contact" },
];

export function Navbar({
  activeTab,
  onSelectTab,
  onScrollToSection,
  onOpenModal,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<NavTab | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 48;
    if (next !== isScrolled) {
      setIsScrolled(next);
    }
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavigate = (id: NavTab) => {
    onSelectTab(id);
    onScrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-[padding] duration-300 ease-out ${
          isScrolled ? "px-3 sm:px-6 pt-3" : "px-0 pt-0"
        }`}
      >
        <div
          className={`relative mx-auto overflow-hidden transition-all duration-300 ease-out ${
            isScrolled
              ? "max-w-4xl rounded-full bg-white/78 backdrop-blur-xl saturate-150 border border-white/80 ring-1 ring-[#111216]/[0.07] shadow-[0_12px_36px_-8px_rgba(17,18,22,0.14)]"
              : "max-w-full rounded-none bg-[#FAF8F4]/90 backdrop-blur-md border-b border-[#E2E5EC]/70"
          }`}
        >
          <div
            className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
              isScrolled
                ? "px-4 sm:px-6 h-[64px]"
                : "max-w-7xl px-4 sm:px-8 h-[76px]"
            }`}
          >
            {/* Left: Editorial Serif Brand */}
            <motion.a
              href="#home"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate("home");
              }}
              className="inline-flex items-center min-h-[44px] font-serif italic text-2xl sm:text-[26px] font-bold tracking-tight text-[#111216] rounded-lg px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              aria-label="Dimas Brahmantya home"
            >
              <span className="inline-flex items-baseline gap-1">
                <span>Dimas</span>
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-[#DB2777] mb-1 shrink-0"
                  whileHover={{ scale: 1.5 }}
                  aria-hidden="true"
                />
              </span>
            </motion.a>

            {/* Center: Desktop Section Links with Cursor-Sliding Hover Pill & Morphing Active Indicator */}
            <nav
              className="hidden md:flex items-center gap-1.5"
              aria-label="Primary Navigation"
              onMouseLeave={() => setHoveredTab(null)}
            >
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                const isHovered = hoveredTab === item.id;

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onMouseEnter={() => setHoveredTab(item.id)}
                    onFocus={() => setHoveredTab(item.id)}
                    onBlur={() => setHoveredTab(null)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex items-center min-h-[40px] py-1.5 px-4 text-sm font-sans transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isActive
                        ? "text-[#111216] font-semibold"
                        : "text-[#5A6272] font-medium hover:text-[#111216]"
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="navbar-hover-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#FDF2F8]/90 border border-[#F9A8D4]/70 -z-10"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute left-3.5 right-3.5 bottom-0.5 flex items-center gap-1"
                        aria-hidden="true"
                      >
                        <span className="h-[2.5px] flex-1 rounded-full bg-[#2563EB]" />
                        <span className="h-[2.5px] w-3 rounded-full bg-[#DB2777]" />
                      </motion.span>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right: Download CV + Desktop Contact CTA + Fullscreen Index Trigger */}
            <div className="flex items-center gap-2">
              <MagneticWrap strength={0.16} className="hidden lg:inline-flex">
                <a
                  href={CV_HREF}
                  download="CV-Dimas-Brahmantya-Aryasena.pdf"
                  className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white/90 border border-[#CBD2DF] text-xs font-semibold text-[#111216] hover:bg-[#F1F3F7] hover:border-[#94A3B8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Download
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>CV</span>
                </a>
              </MagneticWrap>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="editorial-curtain-menu"
                aria-label={
                  menuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                className="md:hidden inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-white/90 border border-[#CBD2DF] text-xs font-semibold text-[#111216] hover:bg-[#F1F3F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                {menuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Menu</span>
              </button>

              <MagneticWrap>
                <Button
                  size="default"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal();
                  }}
                  aria-label="Open direct contact message form"
                  className="h-10 px-5"
                >
                  Contact
                </Button>
              </MagneticWrap>

              <MagneticWrap strength={0.16} className="hidden md:inline-flex">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="editorial-curtain-menu"
                  aria-label={
                    menuOpen
                      ? "Close full-screen navigation index"
                      : "Open full-screen navigation index"
                  }
                  data-cursor="Index"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 border border-[#CBD2DF] text-[#111216] hover:bg-[#111216] hover:text-white hover:border-[#111216] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {menuOpen ? (
                    <X className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Menu className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </MagneticWrap>
            </div>
          </div>

          {/* Thin Scroll Progress Line at Bottom Edge of Navbar */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: smoothProgress }}
              className="absolute bottom-0 left-0 right-0 h-[2px] origin-left pointer-events-none bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#DB2777]"
            />
          )}
        </div>
      </header>

      {/* Full-Screen Editorial Curtain Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-curtain-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen site navigation"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#111216] text-[#FAF8F4] px-6 sm:px-10 py-6 overflow-y-auto"
          >
            {/* Subtle Grain */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 editorial-grain opacity-[0.06]"
            />

            {/* Top Bar */}
            <div className="relative z-10 max-w-7xl w-full mx-auto flex items-center justify-between">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate("home");
                }}
                className="inline-flex items-baseline gap-1 min-h-[44px] font-serif italic text-3xl font-bold text-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg px-2"
              >
                <span>Dimas</span>
                <span className="w-2 h-2 rounded-full bg-[#DB2777]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-4 rounded-full bg-white/10 border border-white/15 text-xs font-mono font-bold uppercase tracking-wider text-[#FAF8F4] hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <span>Close</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Center Oversized Editorial Links */}
            <nav
              aria-label="Editorial Navigation"
              className="relative z-10 max-w-5xl w-full mx-auto my-auto py-8 flex flex-col gap-2 sm:gap-3"
            >
              {navItems.map((item, idx) => {
                const isActive = activeTab === item.id;
                return (
                  <div key={item.id} className="overflow-hidden border-b border-white/10 pb-2 sm:pb-3">
                    <motion.a
                      href={`#${item.id}`}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-60%", opacity: 0 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.08 + idx * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      className="group flex items-baseline justify-between gap-4 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-7">
                        <span className="font-mono text-xs sm:text-sm font-bold text-[#94A3B8] group-hover:text-[#DB2777] transition-colors">
                          {item.num}
                        </span>
                        <span
                          className={`font-display font-extrabold uppercase text-4xl sm:text-6xl lg:text-7xl leading-none tracking-tight transition-all duration-300 group-hover:translate-x-3 group-hover:italic ${
                            isActive
                              ? "text-[#FAF8F4]"
                              : "text-[#CBD2DF] group-hover:text-white"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <span className="flex items-center gap-3">
                        {isActive && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                        )}
                        <ArrowUpRight
                          className="w-5 h-5 sm:w-7 sm:h-7 text-[#94A3B8] group-hover:text-[#DB2777] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                          aria-hidden="true"
                        />
                      </span>
                    </motion.a>
                  </div>
                );
              })}

              {/* 05 Archive Link */}
              <div className="overflow-hidden pt-1">
                <motion.div
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href="/projects"
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between gap-4 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span className="font-mono text-xs sm:text-sm font-bold text-[#DB2777]">
                        05
                      </span>
                      <span className="font-serif italic font-normal text-3xl sm:text-5xl lg:text-6xl leading-none text-[#F9A8D4] group-hover:text-white group-hover:translate-x-3 transition-all duration-300">
                        Project Archive
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#94A3B8] group-hover:text-white transition-colors">
                      /projects ↗
                    </span>
                  </Link>
                </motion.div>
              </div>
            </nav>

            {/* Bottom Utility Row */}
            <div className="relative z-10 max-w-7xl w-full mx-auto pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CV_HREF}
                  download="CV-Dimas-Brahmantya-Aryasena.pdf"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white text-[#111216] text-xs font-semibold hover:bg-[#F1F3F7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal();
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#DB2777] text-white text-xs font-semibold hover:bg-[#BE185D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <span>Send Message</span>
                </button>
              </div>

              <LiveMalangClock className="text-[#CBD2DF]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
