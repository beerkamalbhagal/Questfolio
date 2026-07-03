"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/**
 * Questfolio — focused landing hero.
 *
 * Layout (matches the design reference):
 *   1. Display headline "Your life, leveled up." with a multi-stop
 *      cyan → blue → purple → pink → gold gradient applied to "leveled up."
 *      via .gradient-text-leveled. Bricolage Grotesque Variable (display face).
 *   2. Description lead; key terms emphasised inline with neutral cyan
 *      bold (single accent only — the multi-stop gradient is reserved for
 *      the hero headline per the imprint brand rule).
 *   3. Four equal-sized step cards (Upload / Extract / Build / Quests)
 *      arranged in a 2×2 grid. Each carries a mono-eyebrow number, the
 *      step name in display weight, and a mono-uppercase accent description.
 *      Single shared anatomy so all four read as the same tier.
 *   4. Two pill action buttons (primary with cyan accent dot, ghost with
 *      bordered circle indicator).
 */

type Step = {
  id: string;
  name: string;
  description: string;
  dotClass: string;
  textClass: string;
};

const steps: Step[] = [
  {
    id: "01",
    name: "Upload",
    description: "RESUME · CERTIFICATES · GITHUB",
    dotClass: "bg-accent-cyan",
    textClass: "text-accent-cyan",
  },
  {
    id: "02",
    name: "Extract",
    description: "AI VIEWS RAW DATA",
    dotClass: "bg-accent-purple",
    textClass: "text-accent-purple",
  },
  {
    id: "03",
    name: "Build",
    description: "3D TROPHY CABINET",
    dotClass: "bg-accent-gold",
    textClass: "text-accent-gold",
  },
  {
    id: "04",
    name: "Quests",
    description: "PERSONALIZED NEXT MOVE",
    dotClass: "bg-accent-glow",
    textClass: "text-accent-glow",
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.32 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easing } },
};

function StepCard({ step }: { step: Step }) {
  return (
    <div className="step-card">
      <div className="flex items-center justify-between">
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${step.textClass}`}
        >
          {step.id}
        </span>
        <span
          className={`h-1.5 w-1.5 rounded-full ${step.dotClass}`}
          aria-hidden
        />
      </div>
      <div className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-text-primary">
        {step.name}
      </div>
      <div className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-text-muted">
        {step.description}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* Atmospheric backdrop — the only place the multi-stop mesh
          gradient is allowed at decoration scale (per imprint). */}
      <div
        className="pointer-events-none absolute inset-0 mesh-bg-hero"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 grid-pattern opacity-40"
        aria-hidden
      />
      {/* Single ambient orb, no animation. */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-[120px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        {/* Eyebrow chip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easing }}
        >
          <span className="chip chip-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            <span>AI-powered · Gamified · Lifelong</span>
          </span>
        </motion.div>

        {/* Headline — display-weight, negative tracking, gradient on "leveled up." */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: easing }}
          className="mt-7 font-display text-balance text-[56px] font-semibold leading-[1.0] tracking-[-0.04em] text-text-primary sm:text-7xl md:text-[88px] lg:text-[104px]"
        >
          Your life,
          <br />
          <span className="gradient-text-leveled">leveled up.</span>
        </motion.h1>

        {/* Subtitle lead — single inline cyan accent (rather than stacking
            three gradients, which would leak the brand-mesh palette into
            body copy and break the "hero-scale only" rule). */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: easing }}
          className="mt-7 max-w-2xl text-balance text-[15px] leading-relaxed text-text-secondary sm:text-base"
        >
          Upload your résumé, certificates, GitHub, and LinkedIn. Watch AI
          transform them into a{" "}
          <span className="text-accent-cyan font-medium">trophy cabinet</span>,
          a <span className="text-accent-purple font-medium">skill tree</span>,
          an XP bar that actually feels earned, and a personalized{" "}
          <span className="text-accent-gold font-medium">next quest</span> — a
          living profile, not a static résumé.
        </motion.p>

        {/* Four equal-sized step cards in a 2×2 grid */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={containerVariants}
          className="mt-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {steps.map((step) => (
            <motion.div key={step.id} variants={itemVariants}>
              <StepCard step={step} />
            </motion.div>
          ))}
        </motion.div>

        {/* Action button row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.62, ease: easing }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link href="/dashboard" className="btn-pill-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            Start the demo
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12h14m-6-6 6 6-6 6"
              />
            </svg>
          </Link>
          <Link href="#" className="btn-pill-ghost">
            <span className="flex h-3 w-3 items-center justify-center rounded-full border border-text-muted">
              <span className="h-1 w-1 rounded-full bg-text-muted" />
            </span>
            Run fully offline
            <span className="text-text-faint">·</span>
            <span className="text-text-muted">No signup, block ads</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
