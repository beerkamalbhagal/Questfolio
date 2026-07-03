"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Quest = {
  id: number;
  title: string;
  description: string;
  xp: number;
  difficulty: string;
  tag: string;
  initial: string;
  completed: boolean;
};

const initialQuests: Quest[] = [
  {
    id: 1,
    title: "Build a REST API with authentication",
    description:
      "Create a secure API with JWT, rate limiting, and proper error handling to level up your backend skills.",
    xp: 500,
    difficulty: "Hard",
    tag: "Backend",
    initial: "API",
    completed: false,
  },
  {
    id: 2,
    title: "Contribute to an open-source project",
    description:
      "Find a repo that matches your skills, submit a PR, and get it merged. Every contribution counts.",
    xp: 350,
    difficulty: "Medium",
    tag: "Community",
    initial: "OSS",
    completed: false,
  },
  {
    id: 3,
    title: "Complete a TypeScript tutorial",
    description:
      "Master advanced TypeScript patterns — generics, utility types, and inference. Your graph will thank you.",
    xp: 200,
    difficulty: "Easy",
    tag: "Frontend",
    initial: "TS",
    completed: false,
  },
  {
    id: 4,
    title: "Deploy a project to production",
    description:
      "Take a side project from localhost to prod. CI/CD, monitoring, custom domain. Ship it.",
    xp: 600,
    difficulty: "Epic",
    tag: "DevOps",
    initial: "DEP",
    completed: false,
  },
];

const difficultyChip: Record<string, string> = {
  Easy: "border-accent-glow/30 bg-accent-glow/[0.08] text-accent-glow",
  Medium: "border-accent-cyan/30 bg-accent-cyan/[0.08] text-accent-cyan",
  Hard: "border-accent-purple/30 bg-accent-purple/[0.08] text-accent-purple",
  Epic: "border-accent-gold/30 bg-accent-gold/[0.08] text-accent-gold",
};

const easing = [0.16, 1, 0.3, 1] as const;

export default function Quests() {
  const [quests, setQuests] = useState(initialQuests);
  const [justCompleted, setJustCompleted] = useState<number | null>(null);

  const completeQuest = (id: number) => {
    setJustCompleted(id);
    setTimeout(() => {
      setQuests((prev) =>
        prev.map((q) => (q.id === id ? { ...q, completed: true } : q))
      );
      setJustCompleted(null);
    }, 1100);
  };

  const completedCount = quests.filter((q) => q.completed).length;
  const totalXp = quests.reduce((sum, q) => (q.completed ? sum + q.xp : sum), 0);

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-text-primary">
            Recommended quests
          </h3>
          <p className="mt-0.5 text-[12px] text-text-muted">
            AI-tuned to your skill gaps and goals.
          </p>
        </div>
        <div className="text-right">
          <div className="text-[11px] uppercase tracking-[0.1em] text-text-faint">
            Completed
          </div>
          <div className="font-mono text-[15px] font-medium text-accent-cyan">
            {completedCount}
            <span className="text-text-muted">/{quests.length}</span>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="mt-5 space-y-2">
        {quests.map((quest, i) => (
          <motion.div
            key={quest.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, ease: easing }}
            className={`relative overflow-hidden rounded-xl border p-4 transition-colors ${
              quest.completed
                ? "border-accent-glow/20 bg-accent-glow/[0.04]"
                : "border-border-card bg-bg-mid/40 hover:border-accent-cyan/30 hover:bg-bg-card"
            }`}
          >
            {/* Completion overlay */}
            {justCompleted === quest.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-bg-deep/85 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4, ease: easing }}
                  className="text-center"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint">
                    Completed
                  </div>
                  <div className="mt-2 gradient-text font-mono text-3xl font-semibold">
                    +{quest.xp} XP
                  </div>
                </motion.div>
              </motion.div>
            )}

            <div className="flex items-start gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border-card font-mono text-[10px] tracking-tight ${
                  quest.completed
                    ? "text-accent-glow"
                    : "text-text-primary"
                }`}
              >
                {quest.completed ? "✓" : quest.initial}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h4
                    className={`text-[14px] font-medium leading-snug ${
                      quest.completed
                        ? "text-text-muted line-through decoration-text-faint"
                        : "text-text-primary"
                    }`}
                  >
                    {quest.title}
                  </h4>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      difficultyChip[quest.difficulty] ?? ""
                    }`}
                  >
                    {quest.difficulty}
                  </span>
                </div>
                <p
                  className={`mt-1.5 text-[12px] leading-relaxed ${
                    quest.completed ? "text-text-faint" : "text-text-secondary"
                  }`}
                >
                  {quest.description}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] text-text-muted">
                    <span className="rounded border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                      {quest.tag}
                    </span>
                    <span className="font-mono text-accent-gold">
                      +{quest.xp} XP
                    </span>
                  </div>
                  {!quest.completed && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        completeQuest(quest.id);
                      }}
                      className="rounded-md border border-accent-cyan/40 bg-accent-cyan/[0.08] px-3 py-1 text-[11px] font-medium text-accent-cyan transition-colors hover:bg-accent-cyan/[0.16]"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Total XP */}
      {totalXp > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex items-baseline justify-between rounded-lg border border-border-card bg-bg-mid/40 px-4 py-3"
        >
          <span className="text-[12px] text-text-muted">Total XP earned</span>
          <span className="font-mono text-xl font-semibold gradient-text">
            {totalXp.toLocaleString()}
          </span>
        </motion.div>
      )}
    </div>
  );
}
