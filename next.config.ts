import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Three.js + React Three Fiber + Drei ship as mixed ESM/CJS packages that
   * Next.js 16 / Turbopack occasionally choke on during chunk loading,
   * which manifests silently as a blank route (the classic "Launch Demo
   * doesn't open" symptom). Forcing these through the Next compiler keeps
   * the chunks deterministic.
   */
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  // NOTE: Turbopack forbids listing a package in BOTH `transpilePackages`
  // and `serverExternalPackages`. Our `three` use is client-only (inside
  // a `dynamic({ ssr: false })` boundary), so transpilePackages is the
  // appropriate lever for it; the server-side chunk we're defending
  // against simply does not include three.
};

export default nextConfig;
