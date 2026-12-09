"use client";

import { useState } from "react";
import { flushSync } from "react-dom";

import { XP } from "./interactiveTypes";
import { useSessionProgress } from "./SessionProgressProvider";

/**
 * Socratic questioning, one step at a time: commit to an answer, take a hint if needed,
 * then reveal the reasoning. The next question appears only once the current one is answered.
 * What a student types stays on the page and is never stored.
 */
export function SocraticLadder() {
  const { epoch } = useSessionProgress();
  // A full reset remounts the ladder, clearing drafts and hints.
  return <LadderBody key={epoch} />;
}

function LadderBody() {
  const { pack, progress, revealStep } = useSessionProgress();
  const [hints, setHints] = useState<Record<number, boolean>>({});
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const steps = pack.socratic;
  const revealed = Math.min(progress.socratic, steps.length);
  const visible = Math.min(revealed + 1, steps.length);

  // Move focus to what just appeared, so keyboard and screen-reader users land on it.
  function reveal(index: number) {
    flushSync(() => revealStep(index));
    document.getElementById(`socratic-reasoning-${index}`)?.focus();
  }

  function showHint(index: number) {
    if (hints[index]) return;
    flushSync(() => setHints((current) => ({ ...current, [index]: true })));
    document.getElementById(`socratic-hint-${index}`)?.focus();
  }

  return (
    <div>
      <div
        className="bg-ink-100 dark:bg-ink-800 h-1.5 overflow-hidden rounded-full"
        role="progressbar"
        aria-valuenow={revealed}
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuetext={`${revealed} of ${steps.length} steps revealed`}
        aria-label="Socratic steps completed"
      >
        <div
          className="h-full rounded-full bg-emerald-600 transition-[width] duration-300 dark:bg-emerald-400"
          style={{ width: `${(revealed / steps.length) * 100}%` }}
        />
      </div>

      <ol className="mt-6 space-y-4">
        {steps.slice(0, visible).map((step, index) => {
          const isRevealed = index < revealed;
          const fieldId = `socratic-answer-${index}`;
          return (
            <li key={step.question} className="glass-card p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-emerald-700 uppercase dark:text-emerald-300">
                  Step {index + 1} of {steps.length}
                </p>
                {isRevealed ? (
                  <span className="font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
                    +{XP.socraticStep} XP
                  </span>
                ) : null}
              </div>
              <p className="mt-3 font-serif text-xl leading-snug font-semibold">{step.question}</p>

              {isRevealed ? (
                <div
                  id={`socratic-reasoning-${index}`}
                  tabIndex={-1}
                  className="mt-4 rounded-xl border-l-2 border-emerald-600 bg-emerald-50/70 px-4 py-3 focus:outline-none dark:border-emerald-400 dark:bg-emerald-500/[0.07]"
                >
                  {drafts[index]?.trim() ? (
                    <p className="text-ink-500 dark:text-ink-400 mb-2 text-xs leading-5">
                      <span className="font-semibold">Your answer:</span> {drafts[index]}
                    </p>
                  ) : null}
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                    The reasoning
                  </p>
                  <p className="text-ink-800 dark:text-ink-100 mt-1 text-sm leading-6">
                    {step.reasoning}
                  </p>
                </div>
              ) : (
                <>
                  <label
                    htmlFor={fieldId}
                    className="text-ink-600 dark:text-ink-300 mt-4 block text-xs font-semibold"
                  >
                    Commit to an answer first
                  </label>
                  <textarea
                    id={fieldId}
                    rows={3}
                    value={drafts[index] ?? ""}
                    onChange={(event) =>
                      setDrafts((current) => ({ ...current, [index]: event.target.value }))
                    }
                    placeholder="Write a sentence or two. Being wrong here is useful."
                    className="border-ink-200 dark:border-ink-700 mt-2 w-full rounded-xl border bg-white/70 p-3 text-sm leading-6 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none dark:bg-white/[0.04]"
                  />
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => reveal(index)}
                      className="inline-flex min-h-11 items-center rounded-full bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    >
                      Reveal the reasoning
                    </button>
                    <button
                      type="button"
                      onClick={() => showHint(index)}
                      aria-disabled={hints[index] || undefined}
                      aria-controls={hints[index] ? `socratic-hint-${index}` : undefined}
                      className="border-ink-200 dark:border-ink-700 inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold transition hover:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none aria-disabled:opacity-60"
                    >
                      {hints[index] ? "Hint shown" : "Show a hint"}
                    </button>
                  </div>
                  {hints[index] ? (
                    <p
                      id={`socratic-hint-${index}`}
                      tabIndex={-1}
                      className="mt-3 rounded-xl border border-amber-600/25 bg-amber-50/70 px-4 py-3 text-sm leading-6 focus:outline-none dark:bg-amber-400/[0.06]"
                    >
                      <span className="font-semibold">Hint:</span> {step.hint}
                    </p>
                  ) : null}
                </>
              )}
            </li>
          );
        })}
      </ol>

      {revealed >= steps.length ? (
        <p className="mt-5 text-sm font-semibold text-emerald-800 dark:text-emerald-200">
          You have rebuilt the idea from first principles: +{steps.length * XP.socraticStep} XP.
        </p>
      ) : null}
    </div>
  );
}
