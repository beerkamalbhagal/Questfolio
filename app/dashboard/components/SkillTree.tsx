"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const skillCategories = [
  {
    name: "Frontend",
    accent: "cyan",
    skills: [
      { name: "React", level: 85, glyph: "R" },
      { name: "TypeScript", level: 75, glyph: "TS" },
      { name: "Tailwind CSS", level: 80, glyph: "TW" },
      { name: "Next.js", level: 70, glyph: "NJ" },
    ],
  },
  {
    name: "Backend",
    accent: "purple",
    skills: [
      { name: "Node.js", level: 65, glyph: "N" },
      { name: "Python", level: 70, glyph: "PY" },
      { name: "PostgreSQL", level: 55, glyph: "PG" },
      { name: "APIs", level: 75, glyph: "API" },
    ],
  },
  {
    name: "AI / ML",
    accent: "gold",
    skills: [
      { name: "OpenAI API", level: 80, glyph: "AI" },
      { name: "Prompt Eng.", level: 85, glyph: "PR" },
      { name: "Embeddings", level: 60, glyph: "EM" },
      { name: "RAG", level: 50, glyph: "RG" },
    ],
  },
  {
    name: "DevOps",
    accent: "glow",
    skills: [
      { name: "Docker", level: 60, glyph: "DK" },
      { name: "Git", level: 80, glyph: "G" },
      { name: "CI/CD", level: 55, glyph: "CI" },
      { name: "Cloud", level: 65, glyph: "CL" },
    ],
  },
];

const accentMap: Record<string, { text: string; border: string; fill: string }> = {
  cyan: {
    text: "text-accent-cyan",
    border: "border-accent-cyan/25",
    fill: "bg-accent-cyan",
  },
  purple: {
    text: "text-accent-purple",
    border: "border-accent-purple/25",
    fill: "bg-accent-purple",
  },
  gold: {
    text: "text-accent-gold",
    border: "border-accent-gold/25",
    fill: "bg-accent-gold",
  },
  glow: {
    text: "text-accent-glow",
    border: "border-accent-glow/25",
    fill: "bg-accent-glow",
  },
};

const easing = [0.16, 1, 0.3, 1] as const;

function SkillNode({
  name,
  level,
  glyph,
  accent,
  index,
}: {
  name: string;
  level: number;
  glyph: string;
  accent: string;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const accentStyle = accentMap[accent] ?? accentMap.cyan;

  const tier =
    level >= 80 ? "Expert" : level >= 65 ? "Advanced" : level >= 50 ? "Intermediate" : "Beginner";

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, ease: easing }}
      onClick={() => setExpanded((v) => !v)}
      className={`relative block w-full rounded-xl border ${accentStyle.border} bg-bg-mid/40 p-3.5 text-left transition-colors hover:bg-bg-card ${
        expanded ? "ring-1 ring-current" : ""
      } ${accentStyle.text}`}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-card bg-bg-deep font-mono text-[11px] tracking-tight">
          {glyph}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-[13px] font-medium text-text-primary">
              {name}
            </span>
            <span className="font-mono text-[11px]">{level}%</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + index * 0.04, ease: easing }}
              className={`h-full rounded-full ${accentStyle.fill}`}
            />
          </div>
        </div>
      </div>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          transition={{ duration: 0.25, ease: easing }}
          className="mt-3 overflow-hidden border-t border-border-subtle pt-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-text-faint">
            {tier} Level
          </span>
          <div className="mt-1.5 flex items-center gap-2 text-[11px] text-text-secondary">
            <span>
              {level >= 80
                ? "Mastered — keep teaching others"
                : level >= 50
                  ? "Growing — consistent next-level unlocks"
                  : "Building — focus here for biggest gain"}
            </span>
          </div>
        </motion.div>
      )}
    </motion.button>
  );
}

export default function SkillTree() {
  const [active, setActive] = useState<string | null>(null);

  const filtered = active
    ? skillCategories.filter((c) => c.name === active)
    : skillCategories;

  const totalSkills = skillCategories.reduce((a, c) => a + c.skills.length, 0);
  const avg =
    Math.round(
      skillCategories.reduce(
        (a, c) => a + c.skills.reduce((b, s) => b + s.level, 0),
        0
      ) / totalSkills
    ) || 0;

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-text-primary">
            Skill Graph
          </h3>
          <p className="mt-0.5 text-[12px] text-text-muted">
            Click a skill to inspect its tier and next-best action.
          </p>
        </div>
        <div className="text-right">
          <div className="font-mono text-[11px] text-text-faint">
            {totalSkills} skills · avg {avg}%
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        <button
          onClick={() => setActive(null)}
          className={`rounded-full px-3 py-1.5 text-[12px] transition-colors ${
            active === null
              ? "bg-bg-mid text-text-primary"
              : "text-text-muted hover:bg-bg-mid/60 hover:text-text-secondary"
          }`}
        >
          All
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActive(active === cat.name ? null : cat.name)}
            className={`rounded-full px-3 py-1.5 text-[12px] transition-colors ${
              active === cat.name
                ? "bg-bg-mid text-text-primary"
                : "text-text-muted hover:bg-bg-mid/60 hover:text-text-secondary"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Skills grid */}
      <div className="mt-5 space-y-5">
        {filtered.map((cat) => (
          <div key={cat.name}>
            {active === null && (
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={`font-mono text-[10px] uppercase tracking-widest ${
                    accentMap[cat.accent]?.text ?? ""
                  }`}
                >
                  {cat.name}
                </span>
                <span className="h-px flex-1 bg-border-subtle" />
              </div>
            )}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {cat.skills.map((skill, i) => (
                <SkillNode
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  glyph={skill.glyph}
                  accent={cat.accent}
                  index={i}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
