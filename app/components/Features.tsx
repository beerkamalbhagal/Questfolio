"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Trophy Cabinet",
    description:
      "An interactive 3D virtual shelf where every achievement lives. Each trophy reflects its rarity — Common to Legendary.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8m-4-4v4M5 4h14v4a4 4 0 0 1-4 4h-1l1 5H8l1-5H8a4 4 0 0 1-4-4V4z" />
      </svg>
    ),
  },
  {
    title: "Certificate Gallery",
    description:
      "All your verified credentials in one beautiful gallery. AI extracts dates, issuers, and badges — shareable with one click.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM14 2v6h6M9 13h6M9 17h6" />
      </svg>
    ),
  },
  {
    title: "XP & Level System",
    description:
      "Every verified achievement earns XP. Watch your level rise with satisfying motion, unlock tiers, and track progression over time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
      </svg>
    ),
  },
  {
    title: "AI Skill Tree",
    description:
      "Your skills mapped as a connected graph. See how expertise branches out, identify gaps, and plan your next move.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path strokeLinecap="round" d="M8 7l3 9m5-9-3 9M8.5 6h7" />
      </svg>
    ),
  },
  {
    title: "Streaks & Consistency",
    description:
      "Daily momentum with multipliers. Longer streaks, bigger XP. Consistency is its own reward — and we make it count.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2c0 4 4 6 4 10a4 4 0 1 1-8 0c0-3 3-3 3-7M5 22h14" />
      </svg>
    ),
  },
  {
    title: "AI Quest Generator",
    description:
      "Your personal coach recommends the next challenge, tuned to your goals and skill gaps. Complete quests, earn badges, grow forever.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3 3 8-8M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function Features() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easing }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="chip chip-gold">Features</span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] text-text-primary sm:text-4xl md:text-5xl">
            Everything you need to{" "}
            <span className="gradient-text">grow</span>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            A complete operating system for your achievements — from capture to
            celebration, to what&apos;s next.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: easing }}
              className="card card-hover p-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-card bg-bg-mid text-accent-gold">
                {feature.icon}
              </div>
              <h3 className="mt-5 text-[17px] font-semibold leading-snug text-text-primary">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
