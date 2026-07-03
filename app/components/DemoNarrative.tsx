"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Upload",
    body: "Drop in your résumé and credentials. PDFs, images, and links all work.",
  },
  {
    n: "02",
    title: "AI transforms",
    body: "AI extracts every skill, achievement, and award — building your profile in real time.",
  },
  {
    n: "03",
    title: "Trophies appear",
    body: "Animated trophies land on a virtual shelf. Each one carries its rarity — Common to Legendary.",
  },
  {
    n: "04",
    title: "XP surges",
    body: "Your counter ticks up. A level-up animation fires. The dopamine hits — because it should.",
  },
  {
    n: "05",
    title: "Quest revealed",
    body: "AI analyzes your skill graph and surfaces the next challenge, tuned to your goals.",
  },
  {
    n: "06",
    title: "Complete & earn",
    body: "Finish a sample quest. A new badge unlocks instantly. The loop continues — forever.",
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function DemoNarrative() {
  return (
    <section id="demo" className="relative py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easing }}
          className="text-center"
        >
          <span className="chip chip-gold">The Experience</span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] text-text-primary sm:text-4xl md:text-5xl">
            A demo that tells a{" "}
            <span className="gradient-text">story</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Not just AI-generated text on a page — a progression that creates an
            emotional payoff in minutes.
          </p>
        </motion.div>

        {/* Story rows */}
        <div className="relative mt-16">
          {/* Vertical center rule (desktop) */}
          <div className="pointer-events-none absolute left-[64px] top-0 hidden h-full w-px bg-border-subtle lg:block" />

          <div className="space-y-2">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: easing }}
                className="relative flex items-start gap-6 py-5 lg:gap-10"
              >
                {/* Number mark */}
                <div className="relative z-10 flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-border-card bg-bg-card lg:h-[80px] lg:w-[80px]">
                  <span className="font-mono text-[10px] tracking-widest text-text-faint">
                    STEP
                  </span>
                  <span className="font-mono text-base font-medium text-accent-gold lg:text-lg">
                    {step.n}
                  </span>
                </div>

                {/* Content */}
                <div className="pt-2 lg:pt-3">
                  <h3 className="text-[17px] font-semibold leading-snug text-text-primary lg:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary lg:text-[15px]">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
