"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const certificates = [
  {
    id: 1,
    title: "AI Engineering Professional",
    issuer: "DeepLearning.AI",
    date: "Mar 2025",
    initial: "AI",
    accent: "#b873ff",
  },
  {
    id: 2,
    title: "React Advanced Patterns",
    issuer: "Frontend Masters",
    date: "Feb 2025",
    initial: "R",
    accent: "#4dc4ff",
  },
  {
    id: 3,
    title: "Cloud Architecture (AWS)",
    issuer: "Amazon Web Services",
    date: "Jan 2025",
    initial: "AWS",
    accent: "#ffd24a",
  },
  {
    id: 4,
    title: "Hackathon Grand Prize",
    issuer: "DevHacks 2024",
    date: "Dec 2024",
    initial: "DH",
    accent: "#6dffb8",
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function CertificateGallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-text-primary">
            Certificates
          </h3>
          <p className="mt-0.5 text-[12px] text-text-muted">
            AI-extracted, verified, and shareable with one click.
          </p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-[0.1em] text-text-faint">
            Verified
          </div>
          <div className="font-mono text-[15px] font-medium text-accent-cyan">
            {certificates.length}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {certificates.map((cert, i) => (
          <motion.a
            key={cert.id}
            href="#"
            aria-label={`Open ${cert.title} from ${cert.issuer}`}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, ease: easing }}
            onMouseEnter={() => setHoveredId(cert.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={`group relative block overflow-hidden rounded-xl border bg-bg-mid/40 p-4 transition-colors ${
              hoveredId === cert.id
                ? "border-border-hover bg-bg-card"
                : "border-border-card"
            }`}
          >
            {/* Accent strip */}
            <div
              className="absolute left-0 top-0 h-full w-0.5"
              style={{ backgroundColor: cert.accent, opacity: 0.7 }}
            />

            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border-card font-mono text-[11px] tracking-tight"
                style={{ color: cert.accent }}
              >
                {cert.initial}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="truncate text-[14px] font-medium leading-snug text-text-primary">
                  {cert.title}
                </h4>
                <p className="mt-1 truncate text-[12px] text-text-secondary">
                  {cert.issuer}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-faint">
                    {cert.date}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider transition-opacity ${
                      hoveredId === cert.id ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ color: cert.accent }}
                  >
                    Open
                  </span>
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Footnote */}
      <div className="mt-5 flex items-center justify-between rounded-lg border border-border-subtle bg-bg-mid/30 px-3 py-2.5 text-[11px] text-text-muted">
        <span className="font-mono uppercase tracking-wider text-text-faint">
          Verified
        </span>
        <span>Tamper-proof · AI-verified · one-click share</span>
      </div>
    </div>
  );
}
