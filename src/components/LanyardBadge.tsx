"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { RotateCw } from "lucide-react";
import { portfolioData, uiStrings } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

const Lanyard3DScene = dynamic(() => import("./Lanyard3DScene"), {
  ssr: false,
});

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function StaticLanyardFallback() {
  const { profile } = portfolioData;
  return (
    <div className="flex h-full w-full flex-col items-center justify-start pt-0">
      <div className="h-14 w-6 border-x border-zinc-400/35 bg-zinc-800 shadow-xs" />
      <div className="h-3.5 w-8 rounded-xs border border-zinc-400/60 bg-zinc-300 dark:border-zinc-500 dark:bg-zinc-400" />

      <figure className="glass-panel w-[264px] overflow-hidden rounded-xl p-3">
        <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
          <span>ID // KF-01</span>
          <span className="h-2 w-11 rounded-full bg-zinc-900/15 dark:bg-white/15" />
          <span>3.80</span>
        </div>
        <div className="aspect-[4/4.4] overflow-hidden rounded-lg bg-zinc-200/70 dark:bg-zinc-900">
          <img
            src={profile.photo}
            alt={profile.fullName}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <figcaption className="mt-2.5 px-1 pb-0.5">
          <p className="text-sm font-bold tracking-tight text-zinc-950 dark:text-white">
            {profile.shortName.toUpperCase()}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            IT BA / DATA / FULL-STACK
          </p>
        </figcaption>
      </figure>
    </div>
  );
}

export function LanyardBadge() {
  const { lang, theme, mounted } = usePortfolio();
  const [canRender3D, setCanRender3D] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && checkWebGLSupport()) {
      setCanRender3D(true);
    }
  }, []);

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <div className="relative mx-auto flex w-full max-w-[460px] flex-col items-center border-t border-zinc-900/10 lg:max-w-none lg:border-t-0 dark:border-white/10">
      {/* On desktop (lg), extends straight up behind the translucent floating Navbar so the strap emerges naturally from the top edge */}
      <div className="relative h-[470px] w-[calc(100%+1.5rem)] sm:h-[500px] sm:w-[calc(100%+2.5rem)] lg:-mt-16 lg:h-[515px] lg:w-[calc(100%+3rem)]">
        {mounted && canRender3D ? (
          <Lanyard3DScene
            theme={theme}
            lang={lang}
            photoSrc={portfolioData.profile.photo}
            flipped={flipped}
            onToggleFlip={toggleFlip}
          />
        ) : (
          <StaticLanyardFallback />
        )}
      </div>

      {/* Caption Sits Cleanly OUTSIDE the Canvas (Zero Negative Margin Overlap) */}
      <div className="mt-1 flex items-center justify-center gap-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        <span>{uiStrings.hero.lanyardHint[lang]}</span>
        {canRender3D ? (
          <>
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
            <button
              type="button"
              onClick={toggleFlip}
              className="inline-flex items-center gap-1 font-medium text-zinc-800 underline decoration-zinc-400/60 underline-offset-4 transition-colors hover:text-zinc-950 dark:text-zinc-200 dark:decoration-zinc-500/60 dark:hover:text-white"
            >
              <RotateCw className="h-3 w-3" />
              <span>{uiStrings.hero.flipCard[lang]}</span>
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
