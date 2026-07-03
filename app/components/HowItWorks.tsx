"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Upload your artifacts",
    description:
      "Drop your résumé, certificates, GitHub profile, or LinkedIn PDF. Questfolio accepts everything and extracts automatically.",
    accent: "text-accent-cyan",
    border: "border-accent-cyan/30",
    bg: "bg-accent-cyan/[0.06]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 0 1-.88-7.903A5 5 0 1 1 15.9 6L16 6a5 5 0 0 1 1 9.9M15 13l-3-3m0 0-3 3m3-3v12" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "AI verifies & extracts",
    description:
      "Our engine parses, extracts, and verifies every skill, achievement, and award. Cross-references sources so nothing slips through.",
    accent: "text-accent-purple",
    border: "border-accent-purple/30",
    bg: "bg-accent-purple/[0.06]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a7 7 0 0 1 7 7c0 3-1.5 5-3 6.5V18a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2.5C6.5 14 5 12 5 9a7 7 0 0 1 7-7zM9 22h6" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Your profile is born",
    description:
      "Trophies land on a virtual shelf, XP ticks up, your skill tree branches out, and your first AI-recommended quest appears — in real time.",
    accent: "text-accent-gold",
    border: "border-accent-gold/30",
    bg: "bg-accent-gold/[0.06]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16 2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easing }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="chip chip-cyan">How It Works</span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] text-text-primary sm:text-4xl md:text-5xl">
            Three simple steps to{" "}
            <span className="gradient-text">level up</span>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            From scattered documents to a living, breathing achievement profile —
            in minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative mt-16">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: easing }}
                className="relative"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-[88px] w-[88px] shrink-0 flex-col items-center justify-center rounded-2xl border ${step.border} ${step.bg}`}
                  >
                    <span className={`font-mono text-[10px] tracking-widest ${step.accent}`}>
                      {step.step}
                    </span>
                    <span className={`mt-1 ${step.accent}`}>{step.icon}</span>
                  </div>
                  <div className="pt-2">
                    <h3 className="text-[17px] font-semibold leading-snug text-text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
