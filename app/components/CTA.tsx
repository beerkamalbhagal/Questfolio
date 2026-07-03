"use client";

import { motion } from "framer-motion";

const easing = [0.16, 1, 0.3, 1] as const;

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      {/* Calm vignette — single source of color */}
      <div className="pointer-events-none absolute inset-0 mesh-bg-hero" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-accent-purple/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easing }}
          className="text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-text-primary sm:text-5xl md:text-6xl"
        >
          Ready to{" "}
          <span className="gradient-text">level up</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.12, ease: easing }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
        >
          Join thousands of users who&apos;ve turned scattered accomplishments
          into a living, breathing achievement profile. Your next quest is waiting.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.24, ease: easing }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href="#" className="btn btn-primary px-7 py-3.5">
            Get early access
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
          <a href="#demo" className="btn btn-secondary px-7 py-3.5">
            Watch the demo
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-xs text-text-muted"
        >
          No credit card required. Free during our beta.
        </motion.p>
      </div>
    </section>
  );
}
