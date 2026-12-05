"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const SESSION_KEY = "equitia_intro_seen_v2";
const INTRO_EVENT = "equitia-intro-change";
const DURATION_MS = 2800;
const EXIT_MS = 750;

function subscribeIntro(cb) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(INTRO_EVENT, cb);
  return () => window.removeEventListener(INTRO_EVENT, cb);
}

function getIntroSnapshot() {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function getIntroServerSnapshot() {
  return false;
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
    window.dispatchEvent(new Event(INTRO_EVENT));
  } catch {
    // Ignore storage errors
  }
}

export default function IntroPreloader() {
  const seen = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );

  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const shouldShow = !seen;

  useEffect(() => {
    if (!shouldShow) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    let rafId = 0;
    let exitTimer = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const next = Math.min(100, Math.round(eased * 100));
      setProgress(next);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setExiting(true);
        exitTimer = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          markIntroSeen();
        }, EXIT_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldShow]);

  if (!shouldShow) return null;

  return (
    <div
      role="status"
      aria-label="Loading Equitia experience"
      className="fixed inset-0 z-[100] pointer-events-auto select-none overflow-hidden"
    >
      {/* Top Split Curtain Panel */}
      <motion.div
        initial={false}
        animate={{ y: exiting ? "-100%" : "0%" }}
        transition={{ duration: EXIT_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-white"
      />

      {/* Bottom Split Curtain Panel */}
      <motion.div
        initial={false}
        animate={{ y: exiting ? "100%" : "0%" }}
        transition={{ duration: EXIT_MS / 1000, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-white"
      />

      {/* Ambient Concentric Pulse Rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{
          opacity: exiting ? 0 : [0.25, 0.55, 0.25],
          scale: exiting ? 1.25 : [0.92, 1.08, 0.92],
        }}
        transition={{
          duration: 2.6,
          repeat: exiting ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full border border-[#00A8A8]/20 bg-radial from-[#00A8A8]/[0.04] via-transparent to-transparent z-10"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: exiting ? 0 : [0.15, 0.4, 0.15],
          scale: exiting ? 1.35 : [0.85, 1.15, 0.85],
        }}
        transition={{
          duration: 3.1,
          repeat: exiting ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full border border-olive/10 z-10"
      />

      {/* Full-Width Center Horizon Split Beam */}
      <motion.div
        initial={false}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 h-[2px] bg-hairline/70"
      >
        <div
          className="mx-auto h-full bg-gradient-to-r from-olive via-[#00A8A8] to-olive shadow-[0_0_20px_rgba(0,168,168,0.55)] transition-all duration-75 ease-out"
          style={{ width: `${Math.max(4, progress)}%` }}
        />
      </motion.div>

      {/* Center Logo Above Line & Counter Below Line */}
      <motion.div
        initial={false}
        animate={{
          opacity: exiting ? 0 : 1,
          y: exiting ? -14 : 0,
          scale: exiting ? 0.97 : 1,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 h-full w-full flex flex-col items-center justify-center px-6"
      >
        {/* Top Half: Animated Original Equitia Logo */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="h-24 flex items-end justify-center pb-6"
        >
          <div className="relative w-[190px] sm:w-[240px] h-14 sm:h-16">
            <Image
              src="/images/brand/equitia-wordmark.webp"
              alt="Equitia — Clinical Equation"
              fill
              priority
              loading="eager"
              sizes="240px"
              className="object-contain object-center"
            />
          </div>
        </motion.div>

        {/* Bottom Half: Live Percentage Counter & Tagline */}
        <div className="h-28 flex flex-col items-center justify-start pt-6 gap-2 text-center">
          <div className="flex items-baseline gap-1">
            <span className="font-sans text-3xl sm:text-4xl font-semibold text-ink tabular-nums tracking-tight">
              {progress}
            </span>
            <span className="text-base sm:text-lg text-[#00A8A8] font-semibold">
              %
            </span>
          </div>
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.34em" }}
            animate={{ opacity: 1, letterSpacing: "0.24em" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10px] sm:text-[11px] uppercase text-ink-secondary font-medium"
          >
            Balanced Care for Everyday Skin
          </motion.p>
        </div>

        {/* Subtle Skip Trigger */}
        <button
          type="button"
          onClick={markIntroSeen}
          className="mt-4 text-[10px] uppercase tracking-[0.2em] text-ink-muted hover:text-olive transition-colors py-1.5 px-3"
        >
          Skip Intro →
        </button>
      </motion.div>
    </div>
  );
}
