"use client";

import { Suspense, useEffect, useRef, useMemo, useState, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Text,
  Float,
  Environment,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

// ─── Sample Trophy Data ───
const trophies = [
  { id: 1, name: "Hackathon Champion", rarity: "legendary", color: "#ffd24a", tier: 0 },
  { id: 2, name: "AI Engineer Certification", rarity: "epic", color: "#b873ff", tier: 0 },
  { id: 3, name: "100-Day Coding Streak", rarity: "rare", color: "#4dc4ff", tier: 0 },
  { id: 4, name: "Open Source Contributor", rarity: "epic", color: "#b873ff", tier: 1 },
  { id: 5, name: "Cloud Architect Badge", rarity: "rare", color: "#4dc4ff", tier: 1 },
  { id: 6, name: "First Pull Request", rarity: "common", color: "#98a3b3", tier: 1 },
  { id: 7, name: "Design Sprint Winner", rarity: "legendary", color: "#ffd24a", tier: 2 },
  { id: 8, name: "Python Mastery", rarity: "epic", color: "#b873ff", tier: 2 },
  { id: 9, name: "Database Fundamentals", rarity: "common", color: "#98a3b3", tier: 2 },
  { id: 10, name: "DevOps Pipeline", rarity: "rare", color: "#4dc4ff", tier: 3 },
  { id: 11, name: "UI/UX Certificate", rarity: "common", color: "#98a3b3", tier: 3 },
  { id: 12, name: "Tech Talk Speaker", rarity: "epic", color: "#b873ff", tier: 3 },
];

const rarityGlow = {
  common: 0.3,
  rare: 0.6,
  epic: 1.0,
  legendary: 1.5,
};

const rarityScale = {
  common: 0.55,
  rare: 0.7,
  epic: 0.85,
  legendary: 1.05,
};

const rarityBadgeText = {
  common: "COMMON",
  rare: "RARE",
  epic: "EPIC",
  legendary: "LEGENDARY",
};

// ─── Pedestal under each trophy ───
function Pedestal({ color, selected }: { color: string; selected: boolean }) {
  return (
    <group>
      {/* Base disc */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.08, 16]} />
        <meshStandardMaterial
          color={selected ? color : "#2a2a4a"}
          metalness={0.9}
          roughness={0.2}
          transparent
          opacity={0.8}
        />
      </mesh>
      {/* Stem */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.2, 12]} />
        <meshStandardMaterial
          color={selected ? color : "#3a3a5a"}
          metalness={0.7}
          roughness={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}

// ─── Trophy Body Shapes ───
function TrophyShape({
  shapeIndex,
  color,
  selected,
}: {
  shapeIndex: number;
  color: string;
  selected: boolean;
}) {
  // Use different trophy-inspired shapes
  switch (shapeIndex % 5) {
    case 0:
      // Cup / chalice
      return (
        <group>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.3, 0.2, 0.25, 16]} />
            <meshStandardMaterial
              color={color}
              metalness={0.8}
              roughness={0.15}
              envMapIntensity={1.5}
            />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <torusGeometry args={[0.28, 0.04, 8, 20]} />
            <meshStandardMaterial
              color={color}
              metalness={0.9}
              roughness={0.1}
              envMapIntensity={2}
            />
          </mesh>
        </group>
      );
    case 1:
      // Gem / crystal
      return (
        <mesh position={[0, 0.2, 0]} rotation={[0, selected ? 0.3 : 0, 0]}>
          <octahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial
            color={color}
            metalness={0.3}
            roughness={0.1}
            transparent
            opacity={0.85}
            envMapIntensity={2}
          />
        </mesh>
      );
    case 2:
      // Shield
      return (
        <group>
          <mesh position={[0, 0.2, 0]}>
            <boxGeometry args={[0.28, 0.35, 0.08]} />
            <meshStandardMaterial
              color={color}
              metalness={0.7}
              roughness={0.2}
              envMapIntensity={1.5}
            />
          </mesh>
          <mesh position={[0, 0.38, 0]}>
            <torusGeometry args={[0.12, 0.03, 8, 12]} />
            <meshStandardMaterial
              color={color}
              metalness={0.9}
              roughness={0.1}
              envMapIntensity={2}
            />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.22, 0.04, 0.06]} />
            <meshStandardMaterial
              color={color}
              metalness={0.6}
              roughness={0.3}
              envMapIntensity={1}
            />
          </mesh>
        </group>
      );
    case 3:
      // Star / spike
      return (
        <group>
          <mesh position={[0, 0.15, 0]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial
              color={color}
              metalness={0.5}
              roughness={0.15}
              envMapIntensity={2}
            />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh
              key={i}
              position={[
                Math.sin((i * Math.PI * 2) / 5) * 0.2,
                0.05,
                Math.cos((i * Math.PI * 2) / 5) * 0.2,
              ]}
              rotation={[0, (i * Math.PI * 2) / 5, Math.PI / 4]}
            >
              <coneGeometry args={[0.06, 0.15, 8]} />
              <meshStandardMaterial
                color={color}
                metalness={0.6}
                roughness={0.2}
                envMapIntensity={1.5}
              />
            </mesh>
          ))}
        </group>
      );
    case 4:
      // Ring / wreath
      return (
        <group>
          <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.2, 0.06, 12, 24]} />
            <meshStandardMaterial
              color={color}
              metalness={0.9}
              roughness={0.1}
              envMapIntensity={2}
            />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <sphereGeometry args={[0.1, 12, 12]} />
            <meshStandardMaterial
              color={color}
              metalness={0.7}
              roughness={0.2}
              envMapIntensity={1.5}
            />
          </mesh>
        </group>
      );
  }
}

// ─── Individual Trophy ───
function Trophy({
  position,
  color,
  rarity,
  name,
  index,
  selected,
  onSelect,
}: {
  position: [number, number, number];
  color: string;
  rarity: string;
  name: string;
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const glowIntensity = rarityGlow[rarity as keyof typeof rarityGlow] || 0.3;
  const scaleFactor = rarityScale[rarity as keyof typeof rarityScale] || 0.55;

  useFrame((state) => {
    if (groupRef.current && !selected) {
      groupRef.current.rotation.y += 0.003;
    }
  });

  const shapeIndex = useMemo(() => index % 5, [index]);

  const displayScale = selected ? scaleFactor * 1.2 : hovered ? scaleFactor * 1.1 : scaleFactor;

  const handleClick = useCallback(
    (e: any) => {
      e.stopPropagation();
      onSelect();
    },
    [onSelect]
  );

  return (
    <group position={position}>
      <Float
        speed={selected ? 2 : 1}
        rotationIntensity={selected ? 0.3 : 0.08}
        floatIntensity={selected ? 0.5 : 0.2}
      >
        {/* Outer glow halo */}
        <mesh scale={[displayScale * 2.2, displayScale * 2.2, displayScale * 2.2]}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={
              selected ? 0.15 : hovered ? glowIntensity * 0.08 : glowIntensity * 0.04
            }
          />
        </mesh>

        <group ref={groupRef} scale={displayScale}>
          {/* 3D Label floating above in the scene when selected */}
          {selected && (
            <Text
              position={[0, 0.75, 0]}
              fontSize={0.18}
              color="#ffffff"
              anchorX="center"
              anchorY="bottom"
              outlineWidth={0.04}
              outlineColor="#000000"
              fontWeight="bold"
            >
              {name}
            </Text>
          )}

          {/* Trophy shape */}
          <group
            onClick={handleClick}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHovered(false);
              document.body.style.cursor = "default";
            }}
          >
            <TrophyShape shapeIndex={shapeIndex} color={color} selected={selected} />
          </group>

          {/* Pedestal */}
          <Pedestal color={color} selected={selected} />
        </group>
      </Float>
    </group>
  );
}

// ─── Glass Shelf ───
function GlassShelf({ y, width = 4.5 }: { y: number; width?: number }) {
  return (
    <group position={[0, y, 0]}>
      {/* Glass surface */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[width, 0.04, 1.0]} />
        <meshPhysicalMaterial
          color="#8aa4d6"
          metalness={0.1}
          roughness={0.05}
          transparent
          opacity={0.15}
          envMapIntensity={0.5}
          clearcoat={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Glow edge on front */}
      <mesh position={[0, 0.02, 0.48]}>
        <boxGeometry args={[width - 0.4, 0.01, 0.02]} />
        <meshBasicMaterial
          color="#00d9ff"
          transparent
          opacity={0.08}
        />
      </mesh>
      {/* Glow edge on back */}
      <mesh position={[0, 0.02, -0.48]}>
        <boxGeometry args={[width - 0.4, 0.01, 0.02]} />
        <meshBasicMaterial
          color="#b873ff"
          transparent
          opacity={0.08}
        />
      </mesh>
    </group>
  );
}

// ─── Back Glow Panel per shelf ───
function ShelfBacklight({ y, width = 4.0 }: { y: number; width?: number }) {
  return (
    <mesh position={[0, y + 0.15, -0.95]}>
      <planeGeometry args={[width, 0.6]} />
      <meshBasicMaterial
        color="#16163a"
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}

// ─── Cabinet Frame ───
function CabinetFrame() {
  return (
    <group>
      {/* Left pillar */}
      <mesh position={[-3.2, 1.2, 0]}>
        <boxGeometry args={[0.15, 3.2, 0.12]} />
        <meshStandardMaterial
          color="#1a1a35"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      {/* Left pillar accent */}
      <mesh position={[-3.2, 1.2, 0]}>
        <boxGeometry args={[0.08, 3.2, 0.02]} />
        <meshBasicMaterial
          color="#00d9ff"
          transparent
          opacity={0.05}
        />
      </mesh>
      {/* Right pillar */}
      <mesh position={[3.2, 1.2, 0]}>
        <boxGeometry args={[0.15, 3.2, 0.12]} />
        <meshStandardMaterial
          color="#1a1a35"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      {/* Right pillar accent */}
      <mesh position={[3.2, 1.2, 0]}>
        <boxGeometry args={[0.08, 3.2, 0.02]} />
        <meshBasicMaterial
          color="#b873ff"
          transparent
          opacity={0.05}
        />
      </mesh>
      {/* Top bar */}
      <mesh position={[0, 2.6, 0]}>
        <boxGeometry args={[6.5, 0.1, 0.15]} />
        <meshStandardMaterial
          color="#1a1a35"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      {/* Bottom bar */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[6.5, 0.1, 0.15]} />
        <meshStandardMaterial
          color="#1a1a35"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

// ─── Scene Content ───
function CabinetScene({
  selectedId,
  onSelectTrophy,
}: {
  selectedId: number | null;
  onSelectTrophy: (id: number | null) => void;
}) {
  const shelfY = [-0.3, 0.7, 1.7, 2.7];

  // Click background to deselect
  const handlePlaneClick = useCallback(() => {
    onSelectTrophy(null);
  }, [onSelectTrophy]);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={0.6} castShadow />
      <directionalLight position={[-3, 2, 6]} intensity={0.2} />
      <pointLight position={[0, 3.5, 1]} intensity={1.0} color="#00d9ff" />
      <pointLight position={[0, -1, 1.5]} intensity={0.5} color="#b873ff" />
      <pointLight position={[0, 1.5, -2]} intensity={0.6} color="#ffd24a" />

      {/* Sparkles */}
      <Sparkles count={80} scale={[6, 3.5, 1.5]} size={0.025} speed={0.2} opacity={0.3} />

      {/* Cabinet frame */}
      <CabinetFrame />

      {/* Backlight panels per shelf */}
      {shelfY.map((y, i) => (
        <ShelfBacklight key={i} y={y} width={5.0 - i * 0.3} />
      ))}

      {/* Click plane to deselect */}
      <mesh
        position={[0, 1.2, -2]}
        onClick={handlePlaneClick}
      >
        <planeGeometry args={[8, 5]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Glass shelves */}
      {shelfY.map((y, i) => (
        <GlassShelf key={i} y={y} width={5.5 - i * 0.3} />
      ))}

      {/* Trophies */}
      {trophies.map((trophy, i) => {
        const shelfIndex = trophy.tier;
        const trophiesOnShelf = trophies.filter((t) => t.tier === shelfIndex);
        const posOnShelf = trophiesOnShelf.indexOf(trophy);
        const shelfCount = trophiesOnShelf.length;
        const spacing = 1.15;
        const startX = -((shelfCount - 1) * spacing) / 2;

        return (
          <Trophy
            key={trophy.id}
            position={[
              startX + posOnShelf * spacing,
              shelfY[shelfIndex] + 0.35,
              0.05,
            ]}
            color={trophy.color}
            rarity={trophy.rarity}
            name={trophy.name}
            index={i}
            selected={selectedId === trophy.id}
            onSelect={() => onSelectTrophy(trophy.id)}
          />
        );
      })}

      {/* Floating ambient particles */}
      {Array.from({ length: 40 }).map((_, i) => (
        <Float key={i} speed={0.3 + Math.random() * 0.4} floatIntensity={0.4}>
          <mesh
            position={[
              (Math.random() - 0.5) * 7,
              (Math.random() - 0.5) * 4 + 1.5,
              (Math.random() - 0.5) * 2 - 0.5,
            ]}
            scale={0.015}
          >
            <sphereGeometry args={[1, 6, 6]} />
            <meshBasicMaterial
              color={["#00d9ff", "#b873ff", "#ffd24a", "#6dffb8"][i % 4]}
              transparent
              opacity={0.15 + Math.random() * 0.2}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

// ─── Trophy Detail Card Overlay ───
function TrophyDetailCard({
  trophy,
  onClose,
}: {
  trophy: (typeof trophies)[0];
  onClose: () => void;
}) {
  const rarityColors: Record<string, string> = {
    common: "#98a3b3",
    rare: "#4dc4ff",
    epic: "#b873ff",
    legendary: "#ffd24a",
  };
  const rarityBgColors: Record<string, string> = {
    common: "rgba(152, 163, 179, 0.10)",
    rare: "rgba(77, 196, 255, 0.10)",
    epic: "rgba(184, 115, 255, 0.10)",
    legendary: "rgba(255, 210, 74, 0.10)",
  };

  const color = rarityColors[trophy.rarity] || "#98a3b3";
  const bg = rarityBgColors[trophy.rarity] || "rgba(152,163,179,0.10)";
  const label =
    rarityBadgeText[trophy.rarity as keyof typeof rarityBadgeText] || "COMMON";

  const xpBonus =
    trophy.rarity === "legendary"
      ? "+500"
      : trophy.rarity === "epic"
        ? "+250"
        : trophy.rarity === "rare"
          ? "+100"
          : "+50";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 6 }}
      transition={{ duration: 0.35 }}
      className="absolute left-1/2 top-1/2 z-20 w-72 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-border-card bg-bg-deep/95 shadow-2xl backdrop-blur-xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Accent strip on top */}
      <div
        className="h-1 w-full"
        style={{ background: color, opacity: 0.85 }}
      />

      <div className="p-5">
        {/* Top row */}
        <div className="mb-4 flex items-center justify-between">
          <span
            className="rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
            style={{
              borderColor: `${color}55`,
              color,
              backgroundColor: bg,
            }}
          >
            {label}
          </span>
          <button
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-white/5 hover:text-text-primary"
            aria-label="Close trophy detail"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-3.5 w-3.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        </div>

        {/* Trophy glyph */}
        <div
          className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full"
          style={{ backgroundColor: bg }}
        >
          <span
            className="font-mono text-2xl font-semibold"
            style={{ color }}
          >
            {String(trophy.id).padStart(2, "0")}
          </span>
        </div>

        {/* Name */}
        <h3
          className="text-center text-base font-semibold"
          style={{ color }}
        >
          {trophy.name}
        </h3>

        <p className="mt-1.5 text-center text-[11px] text-text-muted">
          Tamper-proof · AI-extracted.
        </p>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border-subtle pt-3">
          <div className="rounded-lg bg-bg-mid/50 px-3 py-2 text-center">
            <div className="text-[10px] uppercase tracking-wider text-text-faint">
              XP
            </div>
            <div className="font-mono text-sm font-semibold" style={{ color }}>
              {xpBonus}
            </div>
          </div>
          <div className="rounded-lg bg-bg-mid/50 px-3 py-2 text-center">
            <div className="text-[10px] uppercase tracking-wider text-text-faint">
              Shelf
            </div>
            <div className="font-mono text-sm font-semibold text-text-primary">
              Tier {(trophy.tier ?? 0) + 1}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── WebGL feature detection ───
// Guarded at the boundary so we bail out before R3F mounts anything
// if the browser can't render WebGL. Servers without a GPU, headless
// environments, hardware-blocklisted tabs, etc. all stop here.
// `useEffect` ensures this only runs after hydration.
function useWebGLAvailable(): boolean | null {
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      setAvailable(false);
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      const ctx =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setAvailable(Boolean(ctx));
    } catch {
      setAvailable(false);
    }
  }, []);

  return available;
}

// ─── Fallback when WebGL is unavailable ───
function WebGLUnavailableFallback() {
  return (
    <div
      role="img"
      aria-label="Trophy cabinet (3D view unavailable)"
      className="flex h-[560px] w-full flex-col items-center justify-center rounded-2xl border border-border-card bg-bg-mid sm:h-[640px]"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
        Trophy Cabinet
      </div>
      <div className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary">
        12 achievements · 4 tiers
      </div>
      <p className="mt-2 max-w-xs px-6 text-center text-[12px] leading-relaxed text-text-muted">
        The interactive 3D view needs WebGL, which isn&apos;t available on
        this device right now. The summary is shown instead.
      </p>
    </div>
  );
}

// ─── Loading state while Suspense resolves (HDR fetch) ───
function CabinetLoadingFallback() {
  return (
    <div
      aria-label="Loading 3D Trophy Cabinet"
      className="relative h-[560px] w-full overflow-hidden rounded-2xl border border-border-card bg-bg-mid sm:h-[640px]"
    >
      <div className="absolute inset-0 animate-pulse opacity-60">
        <div className="absolute left-4 top-4 h-6 w-32 rounded-full bg-bg-deep/40" />
        <div className="absolute right-4 top-4 h-6 w-24 rounded-full bg-bg-deep/40" />
        <div className="absolute bottom-4 left-1/2 h-5 w-48 -translate-x-1/2 rounded-full bg-bg-deep/40" />
      </div>
    </div>
  );
}

// ─── Main Component ───
export default function TrophyCabinet() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedTrophy =
    selectedId !== null
      ? trophies.find((t) => t.id === selectedId) || null
      : null;

  const handleSelect = useCallback((id: number | null) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const handleClose = useCallback(() => {
    setSelectedId(null);
  }, []);

  const webglAvailable = useWebGLAvailable();

  // Bail to a static fallback BEFORE R3F mounts anything if the
  // browser can't render WebGL. Prevents R3F from throwing on init.
  if (webglAvailable === false) {
    return <WebGLUnavailableFallback />;
  }

  // While WebGL detection is in flight (first client render), show
  // the same static fallback so we don't flicker between two layouts.
  if (webglAvailable === null) {
    return <WebGLUnavailableFallback />;
  }

  return (
    <div className="relative h-[560px] w-full overflow-hidden rounded-2xl border border-border-card bg-bg-mid sm:h-[640px]">
      <Canvas
        camera={{ position: [0, 1.1, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
        shadows
        onCreated={({ gl }) => {
          // Belt-and-suspenders: if the GL context fails to initialize
          // after Canvas mounts, dim the canvas instead of leaving a
          // blank box. This is the rare browser case where createElement
          // claims WebGL is available but the live context throws.
          try {
            gl.setClearColor("#0a0a17", 1);
          } catch {
            // ignore — Canvas already handled it
          }
        }}
      >
        <color attach="background" args={["#0a0a17"]} />
        {/* R3F v9 removed the implicit <Suspense> inside <Canvas>;
            <Environment>, <Text>, <useGLTF>, etc. all suspend on load
            and would otherwise throw an unhandled promise that blanks
            the page. Wrap everything async in an explicit boundary. */}
        <Suspense fallback={<CabinetLoadingFallback />}>
          <Environment preset="night" />
          <CabinetScene selectedId={selectedId} onSelectTrophy={handleSelect} />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minPolarAngle={0.3}
          maxPolarAngle={1.5}
          minDistance={3}
          maxDistance={10}
          autoRotate={selectedId === null}
          autoRotateSpeed={0.4}
        />
      </Canvas>

      {/* Top-left: count chip */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-border-card bg-bg-deep/70 px-3 py-1.5 backdrop-blur-md">
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-cyan">
          Trophy Cabinet
        </span>
        <span className="h-3 w-px bg-border-card" />
        <span className="font-mono text-[11px] text-text-secondary">
          {trophies.length}
        </span>
      </div>

      {/* Top-right: legend */}
      <div className="pointer-events-none absolute right-4 top-4 z-10 flex items-center gap-3 rounded-full border border-border-card bg-bg-deep/70 px-3 py-1.5 backdrop-blur-md">
        {[
          { label: "C", color: "#98a3b3" },
          { label: "R", color: "#4dc4ff" },
          { label: "E", color: "#b873ff" },
          { label: "L", color: "#ffd24a" },
        ].map((r) => (
          <div key={r.label} className="flex items-center gap-1.5">
            <div
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: r.color }}
            />
            <span className="font-mono text-[10px] text-text-muted">
              {r.label}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom: click hint */}
      {selectedId === null && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border-card bg-bg-deep/70 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-muted">
            Click a trophy to inspect
          </span>
        </div>
      )}

      {/* Trophy detail card overlay */}
      <AnimatePresence>
        {selectedTrophy && (
          <TrophyDetailCard
            key={selectedTrophy.id}
            trophy={selectedTrophy}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
