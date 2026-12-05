"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const SESSION_KEY = "equitia_intro_seen_v1";
const INTRO_EVENT = "equitia-intro-change";
const DURATION_MS = 2100;
const EXIT_MS = 650;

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
  const prefersReducedMotion = useReducedMotion();
  const seen = useSyncExternalStore(
    subscribeIntro,
    getIntroSnapshot,
    getIntroServerSnapshot
  );

  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  const shouldShow = !prefersReducedMotion && !seen;

  useEffect(() => {
    if (!shouldShow) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let rafId = 0;
    let exitTimer = 0;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setExiting(true);
        exitTimer = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          markIntroSeen();
        }, EXIT_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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
      {/* Top Split Curtain Panel (Pure White so original logo blends seamlessly) */}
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

      {/* Full-Width Center Horizon Split Line */}
      <motion.div
        initial={false}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 h-[2px] bg-hairline/60"
      >
        <div
          className="mx-auto h-full bg-gradient-to-r from-olive via-[#00A8A8] to-olive shadow-[0_0_16px_rgba(0,168,168,0.45)]"
          style={{ width: `${Math.max(4, progress)}%` }}
        />
      </motion.div>

      {/* Center Logo Above Line & Counter Below Line */}
      <motion.div
        initial={false}
        animate={{
          opacity: exiting ? 0 : 1,
          scale: exiting ? 0.97 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 h-full w-full flex flex-col items-center justify-center px-6"
      >
        {/* Top Half: Original Equitia Logo */}
        <div className="h-24 flex items-end justify-center pb-6">
          <div className="relative w-[190px] sm:w-[235px] h-14 sm:h-16">
            <Image
              src="/images/brand/equitia-wordmark.webp"
              alt="Equitia — Clinical Equation"
              fill
              priority
              loading="eager"
              sizes="235px"
              className="object-contain object-center"
            />
          </div>
        </div>

        {/* Bottom Half: Percentage Counter & Tagline */}
        <div className="h-28 flex flex-col items-center justify-start pt-6 gap-2 text-center">
          <span className="font-sans text-2xl sm:text-3xl font-medium text-ink tabular-nums tracking-tight">
            {progress}
            <span className="text-sm sm:text-base text-[#00A8A8] ml-0.5 font-sans font-semibold">
              %
            </span>
          </span>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-ink-secondary font-medium">
            Balanced Care for Everyday Skin
          </p>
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
