"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "AI Extraction",
    description:
      "Resumes, certificates, GitHub, LinkedIn PDFs. AI extracts skills, achievements, and awards automatically.",
  },
  {
    title: "Trophy Cabinet",
    description:
      "Interactive virtual shelf that fills with animated trophies. Each reflects its rarity tier.",
  },
  {
    title: "Certificate Gallery",
    description:
      "Every certificate organized, verified, and displayed in one beautiful gallery.",
  },
  {
    title: "XP & Leveling",
    description:
      "RPG-style experience points accumulate with every verified achievement. Level-up animations feel earned.",
  },
  {
    title: "Skill Tree",
    description:
      "A graph of your skills with connected nodes showing how your expertise has grown.",
  },
  {
    title: "Streaks",
    description:
      "Daily consistency tracking with XP bonuses. Build momentum, watch rewards compound.",
  },
  {
    title: "AI Quest Generator",
    description:
      "Personalized next-step recommendations based on goals and skill gaps. Always know what to do next.",
  },
  {
    title: "Verification Engine",
    description:
      "AI-powered trust checks on every achievement. Automated verification without slowing you down.",
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function CoreMVP() {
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
          <span className="chip chip-cyan">Core MVP</span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] text-text-primary sm:text-4xl md:text-5xl">
            Everything in the{" "}
            <span className="gradient-text">MVP</span>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            A complete suite of features that turns scattered accomplishments
            into a living achievement profile.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.04, ease: easing }}
              className="rounded-xl border border-border-subtle bg-bg-card/40 p-5 transition-all hover:border-border-card hover:bg-bg-card"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-center text-[15px] font-semibold leading-snug text-text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-center text-[13px] leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Coming soon */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 rounded-2xl border border-border-card bg-bg-card/40 p-5 text-center"
        >
          <span className="chip chip-purple">Coming Soon</span>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            Leaderboards, Guilds (friends/teams), Public Achievement Profiles,
            Shareable Digital Certificates, AI Grading, Rare Achievement System,
            Career Roadmap Generation, and a Recruiter Dashboard.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
