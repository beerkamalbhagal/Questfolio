"use client";

import { motion } from "framer-motion";

const quickStats = [
  { label: "Total XP", value: "2,840", color: "text-accent-gold" },
  { label: "Level", value: "14", color: "text-accent-cyan" },
  { label: "Streak", value: "12 days", color: "text-accent-glow" },
  { label: "Rank", value: "Silver II", color: "text-accent-purple" },
];

const navItems = [
  { label: "Dashboard", active: true },
  { label: "Trophy Cabinet" },
  { label: "Skill Graph" },
  { label: "Quests" },
  { label: "Certificates" },
  { label: "Settings" },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function Sidebar() {
  return (
    <div className="flex flex-col gap-4">
      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easing }}
        className="card p-5"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple text-base font-semibold text-bg-deep">
            A
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] font-semibold leading-tight text-text-primary">
              Alex Rivera
            </h3>
            <p className="text-[12px] text-text-muted">Full-stack developer</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {["GitHub", "LinkedIn", "Portfolio"].map((link) => (
            <span
              key={link}
              className="rounded-full border border-border-subtle bg-bg-mid/40 px-2 py-0.5 text-[10px] text-text-muted"
            >
              {link}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Quick stats */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.06, ease: easing }}
        className="card p-4"
      >
        <h4 className="mb-3 text-[11px] font-medium uppercase tracking-[0.1em] text-text-faint">
          Quick Stats
        </h4>
        <div className="space-y-2">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between py-1"
            >
              <span className="text-[12px] text-text-secondary">
                {stat.label}
              </span>
              <span className={`font-mono text-[13px] font-medium ${stat.color}`}>
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: easing }}
        className="card p-2"
      >
        <nav className="space-y-0.5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              aria-current={item.active ? "page" : undefined}
              className={`block rounded-lg px-3 py-2 text-[13px] transition-colors ${
                item.active
                  ? "bg-accent-cyan/[0.08] font-medium text-accent-cyan"
                  : "text-text-secondary hover:bg-white/[0.04] hover:text-text-primary"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </motion.div>

      {/* Highlight */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18, ease: easing }}
        className="card border-accent-gold/20 p-4"
      >
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-[12px] font-medium text-accent-gold">
              Top 5% this month
            </p>
            <p className="mt-0.5 text-[10px] text-text-muted">
              Keep going to maintain your rank
            </p>
          </div>
          <span className="font-mono text-[10px] text-text-faint">RANK</span>
        </div>
      </motion.div>
    </div>
  );
}
