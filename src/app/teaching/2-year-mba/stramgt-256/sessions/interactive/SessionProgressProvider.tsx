"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { maxXp as computeMaxXp, XP, type InteractivePack } from "./interactiveTypes";
import {
  clearProgress,
  emptyProgress,
  loadProgress,
  saveProgress,
  type StoredProgress,
} from "./progressStore";

type ProgressValue = {
  pack: InteractivePack;
  progress: StoredProgress;
  xp: number;
  maxXp: number;
  quizCorrect: number;
  quizTarget: number;
  simulationComplete: boolean;
  badgeEarned: boolean;
  /** Increments on a full reset so components holding local state remount fresh. */
  epoch: number;
  revealStep: (index: number) => void;
  chooseOption: (round: number, option: number) => void;
  restartSimulation: () => void;
  answerQuestion: (question: number, option: number) => void;
  restartQuiz: () => void;
  resetAll: () => void;
};

const ProgressContext = createContext<ProgressValue | null>(null);

export function useSessionProgress() {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useSessionProgress must be used inside SessionProgressProvider");
  return value;
}

function totals(pack: InteractivePack, progress: StoredProgress) {
  const socraticXp = Math.min(progress.socratic, pack.socratic.length) * XP.socraticStep;
  const simulationPoints = progress.simulation.reduce(
    (sum, choice, round) => sum + (pack.simulation.rounds[round]?.options[choice]?.points ?? 0),
    0
  );
  const quizCorrect = pack.quiz.filter(
    (question, index) => progress.quiz[String(index)] === question.answer
  ).length;
  const xp = socraticXp + simulationPoints * XP.simulationPoint + quizCorrect * XP.quizCorrect;
  const simulationComplete = progress.simulation.length >= pack.simulation.rounds.length;
  const quizTarget = Math.ceil(pack.quiz.length * 0.8);
  const badgeEarned =
    progress.socratic >= pack.socratic.length && simulationComplete && quizCorrect >= quizTarget;
  return { xp, quizCorrect, quizTarget, simulationComplete, badgeEarned };
}

/** Shares one session's practice progress between the Socratic ladder, simulation and quiz. */
export function SessionProgressProvider({
  pack,
  children,
}: {
  pack: InteractivePack;
  children: ReactNode;
}) {
  const [progress, setProgress] = useState<StoredProgress>(emptyProgress);
  const [epoch, setEpoch] = useState(0);
  const maxXp = useMemo(() => computeMaxXp(pack), [pack]);

  useEffect(() => {
    const saved = loadProgress(pack.number);
    if (!saved) return;
    const timer = window.setTimeout(() => setProgress(saved), 0);
    return () => window.clearTimeout(timer);
  }, [pack.number]);

  const derived = totals(pack, progress);

  function commit(next: StoredProgress) {
    const summary = totals(pack, next);
    const withSummary: StoredProgress = {
      ...next,
      summary: {
        xp: summary.xp,
        maxXp,
        badge: summary.badgeEarned,
        badgeName: pack.badge.name,
      },
    };
    setProgress(withSummary);
    saveProgress(pack.number, withSummary);
  }

  const value: ProgressValue = {
    pack,
    progress,
    maxXp,
    ...derived,
    epoch,
    revealStep(index) {
      if (index !== progress.socratic) return;
      commit({ ...progress, socratic: progress.socratic + 1 });
    },
    chooseOption(round, option) {
      if (round !== progress.simulation.length) return;
      commit({ ...progress, simulation: [...progress.simulation, option] });
    },
    restartSimulation() {
      commit({ ...progress, simulation: [] });
    },
    answerQuestion(question, option) {
      const key = String(question);
      if (progress.quiz[key] !== undefined) return;
      commit({ ...progress, quiz: { ...progress.quiz, [key]: option } });
    },
    restartQuiz() {
      commit({ ...progress, quiz: {} });
    },
    resetAll() {
      clearProgress(pack.number);
      setProgress(emptyProgress());
      setEpoch((current) => current + 1);
    },
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}
