"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { Certificate } from "@/types/certificate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MagneticWrap,
  ShapeReveal,
  SplitTextReveal,
  TextScramble,
} from "@/components/portfolio/MotionPrimitives";

interface CertificatesSectionProps {
  certificates: Certificate[];
  onSelectCertificate: (certificate: Certificate) => void;
}

export function CertificatesSection({
  certificates,
  onSelectCertificate,
}: CertificatesSectionProps) {
  return (
    <section
      id="certificates"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto"
    >
      <ShapeReveal variant="fade-up" className="mb-10">
        <span className="font-mono text-xs font-bold tracking-[0.08em] text-[#2563EB] uppercase block mb-2">
          <TextScramble text="03 / CREDENTIALS & CERTIFICATIONS" />
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-[#111216]">
          <SplitTextReveal text="Certificates." />
        </h2>
        <p className="text-sm sm:text-[15px] text-[#5A6272] mt-2 max-w-xl">
          Verified credentials and intensive technical training supporting my
          full-stack web development workflow.
        </p>
      </ShapeReveal>

      <div className="space-y-6">
        {certificates.map((cert, idx) => (
          <ShapeReveal
            key={cert.id}
            variant="curtain-up"
            delay={idx * 0.08}
          >
            <Card className="overflow-hidden rounded-3xl shadow-[0_12px_32px_-8px_rgba(17,18,22,0.08)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8 items-center">
                {/* Left: Certificate Preview Thumbnail + Quick Credential Strip */}
                <div className="lg:col-span-5 space-y-3">
                  <button
                    type="button"
                    data-cursor="Inspect ↗"
                    onClick={() => onSelectCertificate(cert)}
                    aria-label={`Inspect ${cert.title} certificate details`}
                    className="relative w-full aspect-[1684/1191] rounded-2xl overflow-hidden bg-[#F1F3F7] border border-[#E2E5EC] group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <Image
                      src={cert.previewImage}
                      alt={`${cert.credentialType} — ${cert.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 500px"
                      className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E2E5EC]">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A6272] block">
                        ID
                      </span>
                      <span className="font-mono text-xs font-bold text-[#111216]">
                        {cert.certificateId}
                      </span>
                    </div>
                    <div className="px-3 py-2 rounded-xl bg-[#FDF2F8] border border-[#F9A8D4]">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9D174D] block">
                        Grade
                      </span>
                      <span className="font-mono text-xs font-bold text-[#111216]">
                        {cert.performance}
                      </span>
                    </div>
                    <div className="px-3 py-2 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE]">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8] block">
                        Duration
                      </span>
                      <span className="font-mono text-xs font-bold text-[#111216]">
                        {cert.totalHours}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Certificate Details, Highlights & Actions */}
                <div className="lg:col-span-7 flex flex-col items-start">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="blue">
                      <Award className="w-3 h-3" aria-hidden="true" />
                      {cert.credentialType.toUpperCase()}
                    </Badge>
                    <Badge variant="pink">{cert.performance.toUpperCase()}</Badge>
                    <Badge variant="outline">{cert.programType.toUpperCase()}</Badge>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111216]">
                    {cert.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-[#5A6272]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#111216]">
                      <ShieldCheck
                        className="w-3.5 h-3.5 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      {cert.issuer} ({cert.issuerLegal})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar
                        className="w-3.5 h-3.5 text-[#BE185D]"
                        aria-hidden="true"
                      />
                      Issued {cert.issuedDate} ({cert.validity})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock
                        className="w-3.5 h-3.5 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      Instructor: {cert.instructor}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-[#272B35] leading-relaxed">
                    {cert.summary}
                  </p>

                  {/* Compact 4-Session Curriculum Preview */}
                  <div className="mt-5 w-full p-4 rounded-2xl bg-[#FAF8F4] border border-[#E2E5EC]">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] flex items-center gap-1.5 mb-2.5">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Key Curriculum Covered ({cert.modules.length} Sessions ·{" "}
                      {cert.totalHours})
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {cert.modules.map((mod) => (
                        <motion.div
                          key={mod.session}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{
                            duration: 0.35,
                            delay: mod.session * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="p-3 rounded-xl bg-white border border-[#E2E5EC]"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#BE185D]">
                              Session {mod.session}
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-[#5A6272]">
                              {mod.hours}
                            </span>
                          </div>
                          <p className="text-xs text-[#272B35] leading-snug">
                            {mod.topics[0]}
                            {mod.topics.length > 1 && (
                              <span className="text-[#5A6272]">
                                {" "}
                                +{mod.topics.length - 1} more
                              </span>
                            )}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Skill Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        #{skill}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <MagneticWrap>
                      <Button
                        size="default"
                        onClick={() => onSelectCertificate(cert)}
                      >
                        View Full Syllabus
                      </Button>
                    </MagneticWrap>

                    <MagneticWrap>
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] hover:bg-[#2563EB] hover:text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <span>Open PDF</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </MagneticWrap>

                    <MagneticWrap>
                      <a
                        href={cert.pdfUrl}
                        download={cert.downloadFilename}
                        className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-[#F1F3F7] text-[#111216] border border-[#E2E5EC] hover:border-[#CBD2DF] text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download</span>
                      </a>
                    </MagneticWrap>
                  </div>
                </div>
              </div>
            </Card>
          </ShapeReveal>
        ))}
      </div>
    </section>
  );
}
