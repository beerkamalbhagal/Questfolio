"use client";

import { motion } from "framer-motion";

const items = [
  {
    problem: "Certificates buried in email",
    solution: "Imports from any source and builds a single unified gallery.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
      </svg>
    ),
  },
  {
    problem: "Hackathon wins scattered everywhere",
    solution: "One profile gathers every recognition, in one place.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m4 0V2m0 2h-4m4 0h4m-6 6h6m-6 4h6" />
      </svg>
    ),
  },
  {
    problem: "Projects isolated on GitHub",
    solution: "AI extracts your best work and presents it as interactive trophies.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4 4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    problem: "Volunteer hours lost to memory",
    solution: "Every contribution is recognized and counted toward growth.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-4.35-7-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.65-7 10-7 10h-4z" />
      </svg>
    ),
  },
  {
    problem: "LinkedIn only lists — never celebrates",
    solution: "Gamified trophies and XP turn every achievement into something you feel.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 0 0 .95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 0 0-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 0 0-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 0 0-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 0 0 .951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    problem: "Achievements disappearing between jobs",
    solution: "A permanent living record that travels with you, your whole career.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
      </svg>
    ),
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function ProblemSolution() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easing }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="chip chip-purple">The Problem</span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] text-text-primary sm:text-4xl md:text-5xl">
            Your achievements are{" "}
            <span className="gradient-text-purple">scattered</span>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Today&apos;s accomplishments live in disconnected silos. LinkedIn
            only lists them — it doesn&apos;t celebrate them, or help you grow.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.problem}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: easing }}
              className="card card-hover p-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-card bg-bg-mid text-accent-cyan">
                {item.icon}
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-text-faint">
                    Problem
                  </span>
                  <p className="mt-1 text-[15px] font-medium leading-snug text-text-primary">
                    {item.problem}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-accent-cyan">→</span>
                  <span className="h-px flex-1 bg-border-subtle" />
                </div>

                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-accent-cyan">
                    Solution
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {item.solution}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
