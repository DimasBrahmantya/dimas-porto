"use client";

import Image from "next/image";
import {
  Award,
  BookOpen,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Certificate } from "@/types/certificate";
import { Dialog } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface CertificateDetailModalProps {
  certificate: Certificate | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CertificateDetailModal({
  certificate,
  isOpen,
  onClose,
}: CertificateDetailModalProps) {
  if (!certificate) return null;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      ariaLabel={`Certificate details for ${certificate.title}`}
      className="max-w-3xl"
    >
      <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
        {/* Certificate Preview */}
        <div className="relative w-full aspect-[1684/1191] rounded-2xl overflow-hidden border border-[#E2E5EC] bg-[#F1F3F7]">
          <Image
            src={certificate.previewImage}
            alt={`${certificate.credentialType} — ${certificate.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain"
          />
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
            <Badge variant="blue">{certificate.programType.toUpperCase()}</Badge>
            <Badge variant="pink">{certificate.performance.toUpperCase()}</Badge>
          </div>
        </div>

        {/* Title & Issuer */}
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs font-bold tracking-wider uppercase text-[#2563EB]">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {certificate.credentialType} · {certificate.issuer}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#111216]">
            {certificate.title}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5A6272]">
            Issued to <strong className="text-[#111216]">{certificate.recipient}</strong>{" "}
            by {certificate.issuerLegal}
          </p>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E2E5EC]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A6272] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
              Certificate ID
            </span>
            <p className="mt-1 font-mono text-xs sm:text-sm font-bold text-[#111216]">
              {certificate.certificateId}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E2E5EC]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A6272] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#BE185D]" aria-hidden="true" />
              Date Issued
            </span>
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#111216]">
              {certificate.issuedDate}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E2E5EC]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A6272] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
              Learning Hours
            </span>
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#111216]">
              {certificate.totalHours}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FDF2F8] border border-[#F9A8D4]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9D174D] flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#BE185D]" aria-hidden="true" />
              Instructor
            </span>
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#111216]">
              {certificate.instructor}
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-[#FAF8F4] border border-[#E2E5EC] rounded-2xl p-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#272B35] mb-2">
            Program Overview
          </h3>
          <p className="text-sm text-[#272B35] leading-relaxed">
            {certificate.summary}
          </p>
          <p className="mt-3 text-xs text-[#5A6272] font-mono">
            {certificate.validity} · {certificate.accreditation}
          </p>
        </div>

        {/* Curriculum Modules */}
        <div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#272B35] mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
            <span>Bootcamp Syllabus &amp; Modules ({certificate.totalHours})</span>
          </h3>
          <div className="space-y-2.5">
            {certificate.modules.map((mod) => (
              <div
                key={mod.session}
                className="p-4 rounded-xl bg-white border border-[#E2E5EC]"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Session {mod.session}
                  </span>
                  <Badge variant="outline">{mod.hours}</Badge>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#272B35] leading-relaxed">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#DB2777] mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Covered */}
        <div className="flex flex-wrap gap-1.5">
          {certificate.skills.map((skill) => (
            <Badge key={skill} variant="secondary">
              #{skill}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-[#E2E5EC] flex flex-wrap items-center gap-3">
          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#111216] text-white hover:bg-[#2563EB] text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span>Open Full PDF</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={certificate.pdfUrl}
            download={certificate.downloadFilename}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#FAF8F4] text-[#111216] border border-[#CBD2DF] hover:bg-[#F1F3F7] text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download Certificate</span>
          </a>
        </div>
      </div>
    </Dialog>
  );
}
