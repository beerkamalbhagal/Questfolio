"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import Sidebar from "@/app/dashboard/components/Sidebar";
import XPBar from "@/app/dashboard/components/XPBar";
import SkillTree from "@/app/dashboard/components/SkillTree";
import Quests from "@/app/dashboard/components/Quests";
import CertificateGallery from "@/app/dashboard/components/CertificateGallery";
import ErrorBoundary from "@/app/components/ErrorBoundary";

/**
 * TrophyCabinet mounts a WebGL canvas via @react-three/fiber. Even inside a
 * `"use client"` component, Next.js still pre-renders the JSX during the
 * initial server pass — and r3f's `<Canvas>` reads browser-only APIs on
 * import, which silently crashes the route and makes the Launch Demo
 * navigation appear to fail (the page never paints).
 *
 * We skip SSR for this component so it only ever renders in the browser,
 * after hydration. A small skeleton stand-in keeps the layout stable.
 *
 * NOTE — chunk-loading failure mode:
 * Under Next.js 16 + Turbopack, the mixed ESM/CJS chunks for
 * `three` / `@react-three/fiber` / `@react-three/drei` occasionally fail
 * to load. When that happens, `dynamic()`'s import() throws and there is
 * NO boundary above it — the entire dashboard blanks. We wrap the cabinet
 * in an ErrorBoundary so a chunk failure gracefully degrades to a static
 * visual instead of taking the page down with it. The cabinet is
 * decorative; the rest of the dashboard still works without it.
 */
const TrophyCabinet = dynamic(
  () => import("@/app/dashboard/components/TrophyCabinet"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-label="Loading 3D Trophy Cabinet"
        className="relative h-[560px] w-full overflow-hidden rounded-2xl border border-border-card bg-bg-mid sm:h-[640px]"
      >
        <div className="absolute inset-0 animate-pulse opacity-60">
          <div className="absolute left-4 top-4 h-6 w-32 rounded-full bg-bg-deep/40" />
          <div className="absolute right-4 top-4 h-6 w-24 rounded-full bg-bg-deep/40" />
        </div>
      </div>
    ),
  }
);

/**
 * Rendered by ErrorBoundary when the 3D cabinet fails to load (chunk
 * error, WebGL unavailable, suspended forever, etc.). Visually matches
 * the cabinet's footprint so the rest of the layout stays stable.
 */
function TrophyCabinetFallback() {
  return (
    <div
      role="img"
      aria-label="Trophy cabinet (3D view unavailable)"
      className="relative flex h-[560px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-border-card bg-bg-mid sm:h-[640px]"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[260px] w-[520px] -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-[100px]" />
      <div className="relative z-10 max-w-sm px-6 text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
          Trophy Cabinet
        </div>
        <div className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary">
          12 achievements · 4 tiers
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-text-muted">
          The 3D view couldn&apos;t load on this device, so we&apos;re showing
          the summary instead. Your XP, quests, certificates and skill graph
          are still live below.
        </p>
      </div>
    </div>
  );
}

const easing = [0.16, 1, 0.3, 1] as const;

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-bg-deep">
      {/* Top nav — same language as marketing but smaller */}
      <nav className="sticky top-0 z-40 border-b border-border-subtle bg-bg-deep/80 backdrop-blur-xl">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-accent-cyan to-accent-purple">
                <span className="text-[10px] font-semibold text-bg-deep">
                  A
                </span>
              </div>
              <span className="text-sm font-medium tracking-tight text-text-primary">
                Questfolio
              </span>
            </Link>
            <div className="hidden h-4 w-px bg-border-card md:block" />
            <span className="hidden text-[11px] uppercase tracking-wider text-text-muted md:block">
              Dashboard
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-[11px] uppercase tracking-wider text-text-faint sm:block">
              Demo mode
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-border-card bg-bg-card text-[11px] font-medium text-text-primary">
              A
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Demo mode note — restrained, not a banner */}
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: easing }}
          className="mb-6 flex items-start gap-3 rounded-xl border border-border-card bg-bg-card/60 px-4 py-3"
        >
          <span className="mt-0.5 inline-flex h-5 items-center rounded-md bg-accent-gold/10 px-1.5 text-[10px] font-medium uppercase tracking-wider text-accent-gold">
            Demo
          </span>
          <p className="text-[13px] leading-relaxed text-text-secondary">
            Pre-loaded with sample data simulating an imported résumé,
            certificates, and GitHub profile. Try completing quests or
            inspecting trophies in the 3D cabinet.
          </p>
        </motion.div>

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easing }}
          className="mb-6 flex items-baseline justify-between"
        >
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
              Welcome back,{" "}
              <span className="gradient-text">Alex</span>
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Here&apos;s everything happening with your achievements today.
            </p>
          </div>
        </motion.div>

        {/* Main grid */}
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside>
            <Sidebar />
          </aside>

          {/* Main column */}
          <main className="space-y-6">
            <XPBar />
            <ErrorBoundary fallback={<TrophyCabinetFallback />}>
              <TrophyCabinet />
            </ErrorBoundary>
            <div className="grid gap-6 lg:grid-cols-2">
              <Quests />
              <CertificateGallery />
            </div>
            <SkillTree />

            <div className="text-center pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-text-muted transition-colors hover:text-text-secondary"
              >
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back to landing
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
