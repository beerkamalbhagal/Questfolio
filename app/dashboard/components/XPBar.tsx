"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const sampleData = {
  level: 14,
  xp: 2840,
  xpToNext: 3200,
  streak: 12,
  achievements: 12,
  rank: "Silver II",
};

const easing = [0.16, 1, 0.3, 1] as const;

export default function XPBar() {
  const [animXp, setAnimXp] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const progress = sampleData.xp / sampleData.xpToNext;

  useEffect(() => {
    const t1 = setTimeout(() => setAnimXp(sampleData.xp), 400);
    const t2 = setTimeout(() => setShowLevelUp(true), 1600);
    const t3 = setTimeout(() => setShowLevelUp(false), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="card relative overflow-hidden p-6">
      {/* Level-up overlay — deliberate reward moment */}
      <AnimatePresence>
        {showLevelUp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-bg-deep/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{ duration: 0.45, ease: easing }}
              className="text-center"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-gold">
                Level Up
              </div>
              <div className="mt-3 gradient-text text-5xl font-semibold tracking-tight sm:text-6xl">
                {sampleData.level}
              </div>
              <div className="mt-2 text-sm text-text-secondary">
                You reached {sampleData.rank}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-gold/30 bg-accent-gold/[0.08]">
            <span className="font-mono text-2xl font-semibold text-accent-gold">
              {sampleData.level}
            </span>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-text-faint">
              Level
            </div>
            <div className="font-mono text-lg font-semibold text-text-primary">
              {sampleData.rank}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-text-faint">
              Streak
            </div>
            <div className="font-mono text-[15px] font-medium text-accent-glow">
              {sampleData.streak}d
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-text-faint">
              Achievements
            </div>
            <div className="font-mono text-[15px] font-medium text-accent-cyan">
              {sampleData.achievements}
            </div>
          </div>
        </div>
      </div>

      {/* XP bar */}
      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-text-faint">
            Experience
          </span>
          <span className="font-mono text-[12px] text-text-muted">
            {Math.floor(animXp).toLocaleString()} /{" "}
            {sampleData.xpToNext.toLocaleString()}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-bg-mid">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 1.4, ease: easing, delay: 0.5 }}
            className="relative h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-gold"
          >
            <div className="absolute inset-0 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-white/15 to-transparent bg-[length:200%_100%]" />
          </motion.div>
        </div>
      </div>

      {/* Total XP counter */}
      <div className="mt-5 flex items-baseline justify-between border-t border-border-subtle pt-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-text-faint">
          Total XP
        </span>
        <motion.span
          key={Math.floor(animXp / 100)}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="font-mono text-3xl font-semibold tracking-tight gradient-text"
        >
          {Math.floor(animXp).toLocaleString()}
        </motion.span>
      </div>
    </div>
  );
}
