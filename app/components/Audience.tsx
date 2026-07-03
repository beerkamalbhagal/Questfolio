"use client";

import { motion } from "framer-motion";

const audiences = [
  {
    title: "University students",
    description:
      "Build a living portfolio that grows with every project, internship, and course — way beyond a transcript.",
    initial: "U",
  },
  {
    title: "Professionals",
    description:
      "Show your career trajectory, certifications, and side projects in a way that actually tells your story.",
    initial: "P",
  },
  {
    title: "Job seekers",
    description:
      "Stand out with an interactive profile that proves your skills instead of just listing them on a résumé.",
    initial: "J",
  },
  {
    title: "Lifelong learners",
    description:
      "Track every course, workshop, and skill you pick up. Your learning journey deserves to be seen.",
    initial: "L",
  },
  {
    title: "Hackathon participants",
    description:
      "Every hackathon win, every API built at 3am — turned into a trophy. Because those weekends matter.",
    initial: "H",
  },
  {
    title: "Bootcamp graduates",
    description:
      "From zero to job-ready — document your transformation with verified skill milestones.",
    initial: "B",
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function Audience() {
  return (
    <section id="audience" className="relative py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easing }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="chip chip-glow">Who It&apos;s For</span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.02em] text-text-primary sm:text-4xl md:text-5xl">
            Built for{" "}
            <span className="gradient-text-cyan">everyone</span> who achieves.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Whether you&apos;re a student, professional, or lifelong learner —
            Questfolio works for you.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: easing }}
              className="card card-hover p-6"
            >
              <span
                aria-hidden
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border-card bg-bg-mid font-mono text-[15px] font-medium text-accent-glow"
              >
                {item.initial}
              </span>
              <h3 className="mt-5 text-[17px] font-semibold leading-snug text-text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
