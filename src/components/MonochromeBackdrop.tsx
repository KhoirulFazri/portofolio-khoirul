"use client";

import React, { useEffect, useRef } from "react";

export function MonochromeBackdrop() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    let latestX = window.innerWidth * 0.5;
    let latestY = window.innerHeight * 0.28;

    const commitPointer = () => {
      rafId = 0;
      el.style.setProperty("--mx", `${latestX}px`);
      el.style.setProperty("--my", `${latestY}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitPointer);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Base Monochrome Architectural Glass Artworks (Light & Dark) */}
      <img
        src="/images/bg/mono-light.svg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-100 transition-opacity duration-500 dark:opacity-0"
      />
      <img
        src="/images/bg/mono-dark.svg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 dark:opacity-100"
      />

      {/* Slow GPU-Composited Drifting Monochrome Caustic Orbs */}
      <div className="animate-caustic-drift-a absolute -top-28 -left-24 h-[30rem] w-[30rem] rounded-full bg-white/75 blur-3xl dark:bg-white/[0.085]" />
      <div className="animate-caustic-drift-b absolute top-[28%] -right-28 h-[34rem] w-[34rem] rounded-full bg-zinc-900/[0.075] blur-3xl dark:bg-zinc-200/[0.07]" />
      <div className="animate-caustic-drift-c absolute -bottom-32 left-[22%] h-[28rem] w-[38rem] rounded-full bg-white/70 blur-3xl dark:bg-white/[0.06]" />

      {/* Diagonal Specular Light Sweep */}
      <div className="animate-prism-sweep absolute -inset-y-1/4 left-1/3 w-72 rotate-12 bg-gradient-to-r from-transparent via-white/35 to-transparent blur-2xl dark:via-white/[0.045]" />

      {/* Interactive Pointer Specular Spotlight (Zero React Re-renders) */}
      <div
        ref={spotlightRef}
        className="mono-pointer-spotlight absolute inset-0 transition-opacity duration-300"
      />

      {/* Fine Architectural Grid */}
      <div className="mono-grid-overlay absolute inset-0" />

      {/* Tactile Monochrome Film Grain Overlay */}
      <div className="mono-grain-overlay absolute inset-0 opacity-[0.03] dark:opacity-[0.04]" />
    </div>
  );
}
