/** First-principles prompts, a decision simulation and a practice quiz for one session. */
export type InteractivePack = {
  number: string;
  /** What must be true before any framework applies: a premise and what follows from it. */
  firstPrinciples: readonly { premise: string; implication: string }[];
  /** A Socratic sequence that builds the session's main idea from those premises. */
  socratic: readonly { question: string; hint: string; reasoning: string }[];
  simulation: {
    title: string;
    role: string;
    brief: string;
    rounds: readonly {
      situation: string;
      options: readonly {
        choice: string;
        outcome: string;
        /** 0–3: how well the choice applies the session's ideas. */
        points: number;
        principle: string;
      }[];
    }[];
    debrief: string;
  };
  quiz: readonly {
    stem: string;
    options: readonly string[];
    /** Index of the correct option. */
    answer: number;
    explanation: string;
  }[];
  badge: { name: string; description: string };
};

export const XP = { socraticStep: 10, simulationPoint: 10, quizCorrect: 20 } as const;

export function maxXp(pack: InteractivePack) {
  const simulationMax = pack.simulation.rounds.reduce(
    (sum, round) => sum + Math.max(...round.options.map((option) => option.points)),
    0
  );
  return (
    pack.socratic.length * XP.socraticStep +
    simulationMax * XP.simulationPoint +
    pack.quiz.length * XP.quizCorrect
  );
}
