"use client";

import { flushSync } from "react-dom";

import { XP } from "./interactiveTypes";
import { useSessionProgress } from "./SessionProgressProvider";
import { stableOrder } from "./stableOrder";

function band(ratio: number) {
  if (ratio >= 0.8) return "A strategist’s call";
  if (ratio >= 0.5) return "Defensible, with gaps";
  return "Back to first principles";
}

/** Three rounds of decisions; each choice is scored by how well it applies the session's ideas. */
export function DecisionSimulation() {
  const { pack, progress, chooseOption, restartSimulation } = useSessionProgress();
  const simulation = pack.simulation;
  const choices = progress.simulation;
  const current = choices.length;
  const complete = current >= simulation.rounds.length;
  const points = choices.reduce(
    (sum, choice, round) => sum + (simulation.rounds[round]?.options[choice]?.points ?? 0),
    0
  );
  const maxPoints = simulation.rounds.reduce(
    (sum, round) => sum + Math.max(...round.options.map((option) => option.points)),
    0
  );

  // Focus the outcome of the choice just made, so it is read before the next round.
  function choose(optionIndex: number) {
    const round = current;
    flushSync(() => chooseOption(round, optionIndex));
    document.getElementById(`sim-outcome-${round}`)?.focus();
  }

  function playAgain() {
    flushSync(restartSimulation);
    document.querySelector<HTMLButtonElement>("#simulation fieldset button")?.focus();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
      <div>
        <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-amber-200 uppercase">
          Your role
        </p>
        <p className="mt-2 font-serif text-xl leading-snug font-semibold text-white">
          {simulation.role}
        </p>
        <p className="mt-4 text-sm leading-7 text-slate-300">{simulation.brief}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
              Round
            </dt>
            <dd className="mt-1 font-serif text-2xl font-semibold text-white">
              {Math.min(current + 1, simulation.rounds.length)} / {simulation.rounds.length}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
              Score
            </dt>
            <dd className="mt-1 font-serif text-2xl font-semibold text-white">
              {points} / {maxPoints}
            </dd>
          </div>
        </dl>
      </div>

      <div className="space-y-4">
        {choices.map((choice, round) => {
          const option = simulation.rounds[round]?.options[choice];
          if (!option) return null;
          return (
            <article
              key={round}
              id={`sim-outcome-${round}`}
              tabIndex={-1}
              className="rounded-2xl border border-white/10 bg-black/20 p-5 focus:outline-none"
            >
              <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-300 uppercase">
                Round {round + 1} · you chose
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{option.choice}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{option.outcome}</p>
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="font-mono font-bold text-amber-200">
                  {option.points} / 3 points · +{option.points * XP.simulationPoint} XP
                </span>
                <span className="text-emerald-100">Principle: {option.principle}</span>
              </p>
            </article>
          );
        })}

        {complete ? (
          <div className="rounded-2xl border border-emerald-300/30 bg-emerald-300/[0.08] p-6">
            <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-emerald-200 uppercase">
              Debrief · {points} of {maxPoints} points
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold text-white">
              {band(maxPoints ? points / maxPoints : 0)}
            </p>
            <p className="mt-3 text-sm leading-7 text-emerald-50">{simulation.debrief}</p>
            <button
              type="button"
              onClick={playAgain}
              className="mt-5 inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:outline-none"
            >
              Play again
            </button>
          </div>
        ) : (
          // Keyed by round so each round's options are fresh elements, not reused buttons.
          <fieldset
            key={current}
            className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-6"
          >
            <legend className="px-1 font-mono text-[10px] font-bold tracking-[0.16em] text-amber-200 uppercase">
              Round {current + 1} decision
            </legend>
            <p className="text-sm leading-7 text-slate-200">
              {simulation.rounds[current].situation}
            </p>
            <ul className="mt-4 grid gap-2">
              {stableOrder(
                `${pack.number}-${current}`,
                simulation.rounds[current].options.length
              ).map((optionIndex, position) => (
                <li key={optionIndex}>
                  <button
                    type="button"
                    onClick={() => choose(optionIndex)}
                    className="flex w-full gap-3 rounded-xl border border-white/15 bg-white/5 p-3.5 text-left text-sm text-white transition hover:border-emerald-300/60 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:outline-none"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/25 font-mono text-[11px]">
                      {String.fromCharCode(65 + position)}
                    </span>
                    <span className="min-w-0 leading-relaxed">
                      {simulation.rounds[current].options[optionIndex].choice}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </fieldset>
        )}
      </div>
    </div>
  );
}
