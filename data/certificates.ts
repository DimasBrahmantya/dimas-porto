import { Certificate } from "@/types/certificate";

export const certificatesData: Certificate[] = [
  {
    id: "specialskill-web-dev-ai",
    title: "Website Development with AI",
    credentialType: "Certificate of Competence",
    programType: "Bootcamp",
    issuer: "SpecialSkill",
    issuerLegal: "PT Special Skill Indonesia",
    accreditation:
      "Licensed No. AHU-002214.AH.01.30.Tahun 2025 · NPSN Kemendigdasmen K5669790 · VIN Kemenaker 2604330201 · Komdigi PSE",
    recipient: "Dimas Brahmantya Aryasena",
    certificateId: "SSB81E024",
    issuedDate: "20 December 2026",
    validity: "Valid for 2 years",
    instructor: "Febriyanti Paramudita, S.T",
    performance: "Excellent",
    totalHours: "12 Hours",
    summary:
      "Completed an intensive 12-hour bootcamp focused on AI-assisted full-stack web engineering—covering vibe coding workflows, context engineering, Supabase backend & database integration, Agent Skills & MCP, AI security auditing, and building a SaaS web application for UMKM as the final project.",
    skills: [
      "Vibe Coding Workflow",
      "Context Engineering",
      "AI Frontend Engineering",
      "Supabase",
      "AI Debugging",
      "Agent Skills & MCP",
      "AI Security Audit",
      "SaaS for UMKM",
    ],
    modules: [
      {
        session: 1,
        hours: "2 hours",
        topics: [
          "Vibe Coding Workflow & Context Engineering",
          "AI-Powered Frontend Engineering",
          "Hands on: Build & Deploy Your First Web App with Version Control",
        ],
      },
      {
        session: 2,
        hours: "2 hours",
        topics: [
          "Backend & Database with Supabase",
          "Debugging with AI",
          "Hands on: Connect Your Website to a Real Database",
        ],
      },
      {
        session: 3,
        hours: "2 hours",
        topics: [
          "Agent Skills & MCP",
          "Security Audit with AI",
          "Hands on: Build Business Reports & Launch Your Website",
        ],
      },
      {
        session: 4,
        hours: "6 hours",
        topics: [
          "Final Project: Build Your Own SaaS Web App for UMKM using Vibe Coding",
        ],
      },
    ],
    pdfUrl: "/SSB81E024_Dimas%20Brahmantya%20A.pdf",
    downloadFilename: "SSB81E024-Dimas-Brahmantya-Aryasena-Certificate.pdf",
    previewImage: "/certificates/ssb81e024-preview.png",
  },
];
