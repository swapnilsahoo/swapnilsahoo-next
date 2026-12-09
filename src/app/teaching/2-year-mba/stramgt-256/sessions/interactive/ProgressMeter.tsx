"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { useSessionProgress } from "./SessionProgressProvider";

/** Experience points, the three challenges and the session badge. Stored on this device only. */
export function ProgressMeter({ compact = false }: { compact?: boolean }) {
  const {
    pack,
    progress,
    xp,
    maxXp,
    quizCorrect,
    quizTarget,
    simulationComplete,
    badgeEarned,
    resetAll,
  } = useSessionProgress();
  const [confirming, setConfirming] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const percent = maxXp ? Math.round((xp / maxXp) * 100) : 0;
  const steps = pack.socratic.length;
  const hasProgress =
    xp > 0 ||
    progress.socratic > 0 ||
    progress.simulation.length > 0 ||
    Object.keys(progress.quiz).length > 0;

  const checks = [
    {
      label: "Socratic ladder",
      done: progress.socratic >= steps,
      detail: `${Math.min(progress.socratic, steps)} of ${steps} steps`,
    },
    {
      label: "Decision simulation",
      done: simulationComplete,
      detail: simulationComplete
        ? "All rounds played"
        : `${progress.simulation.length} of ${pack.simulation.rounds.length} rounds`,
    },
    {
      label: "Practice quiz",
      done: quizCorrect >= quizTarget,
      detail: `${quizCorrect} correct · ${quizTarget} needed`,
    },
  ];

  function askToReset() {
    flushSync(() => setConfirming(true));
    confirmRef.current?.focus();
  }

  function confirmReset() {
    flushSync(() => {
      resetAll();
      setConfirming(false);
    });
    cardRef.current?.focus();
  }

  function keepProgress() {
    flushSync(() => setConfirming(false));
    resetRef.current?.focus();
  }

  return (
    <div ref={cardRef} tabIndex={-1} className="glass-card p-6 focus:outline-none sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Session challenge</p>
          <p className="mt-2 font-serif text-2xl leading-snug font-semibold">
            {badgeEarned
              ? `Badge earned: ${pack.badge.name}`
              : `Earn the “${pack.badge.name}” badge`}
          </p>
          <p className="text-ink-600 dark:text-ink-300 mt-1 text-sm leading-6">
            {pack.badge.description}
          </p>
        </div>
        {/* Only the main meter announces changes, so screen readers hear each total once. */}
        <p
          className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300"
          aria-live={compact ? undefined : "polite"}
        >
          {xp} / {maxXp} XP
        </p>
      </div>

      <div
        className="bg-ink-100 dark:bg-ink-800 mt-5 h-2 overflow-hidden rounded-full"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${xp} of ${maxXp} XP`}
        aria-label={compact ? "Session experience points (summary)" : "Session experience points"}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      {!compact ? (
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {checks.map((check) => (
            <li
              key={check.label}
              className="rounded-2xl border border-slate-900/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.035]"
            >
              <p className="text-sm font-semibold">
                <span aria-hidden="true">{check.done ? "✓ " : "○ "}</span>
                {check.label}
                <span className="sr-only">{check.done ? " (done)" : " (not done yet)"}</span>
              </p>
              <p className="text-ink-500 dark:text-ink-400 mt-1 text-xs">{check.detail}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
        <p className="text-ink-500 dark:text-ink-400">Progress is saved in this browser only.</p>
        {hasProgress ? (
          confirming ? (
            <>
              <button
                ref={confirmRef}
                type="button"
                onClick={confirmReset}
                className="font-semibold text-rose-700 underline underline-offset-2 dark:text-rose-300"
              >
                Confirm reset
              </button>
              <button
                type="button"
                onClick={keepProgress}
                className="text-ink-600 dark:text-ink-300 font-semibold underline underline-offset-2"
              >
                Keep progress
              </button>
            </>
          ) : (
            <button
              ref={resetRef}
              type="button"
              onClick={askToReset}
              className="text-ink-600 dark:text-ink-300 font-semibold underline underline-offset-2"
            >
              Reset this session
            </button>
          )
        ) : null}
      </div>
    </div>
  );
}
