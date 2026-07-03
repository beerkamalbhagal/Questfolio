"use client";

import { Component, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** What to render when the boundary has tripped. */
  fallback: ReactNode;
  /** Optional callback fired once per caught error. */
  onError?: (error: Error, info: { componentStack: string }) => void;
};

type State = {
  hasError: boolean;
};

/**
 * A minimal but production-quality React error boundary.
 *
 * Why we have one at all:
 * The dashboard pulls in `three` + `@react-three/fiber` + `@react-three/drei`
 * via a lazy `dynamic(() => import(...), { ssr: false })`. Under Next.js 16
 * + Turbopack, those mixed ESM/CJS chunks occasionally fail to load
 * (network error, parse error, or a runtime exception during hydration).
 * Without a boundary, any thrown error from that subtree bubbles up and
 * blanks the entire route — making the "Launch Demo" button look broken.
 *
 * This boundary catches those errors and renders a static fallback so the
 * rest of the dashboard (XPBar, Quests, Certificates, Skill Graph) keeps
 * working. The 3D Trophy Cabinet is decorative; the data is not.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    // Surface to console so we never hide failures silently during dev.
    // (In production this would forward to Sentry / your error tracker.)
    // eslint-disable-next-line no-console
    console.error("[ErrorBoundary]", error, info.componentStack);
    this.props.onError?.(error, info);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
