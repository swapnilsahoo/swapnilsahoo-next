"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { XP } from "./interactiveTypes";
import { useSessionProgress } from "./SessionProgressProvider";
import { stableOrder } from "./stableOrder";

const LETTERS = ["A", "B", "C", "D"] as const;

/** Five application questions; the rationale appears the moment a question is answered. */
export function PracticeQuiz() {
  const { epoch } = useSessionProgress();
  // A full reset remounts the quiz at its first question.
  return <QuizBody key={epoch} />;
}

function QuizBody() {
  const { pack, progress, answerQuestion, restartQuiz, quizCorrect, quizTarget } =
    useSessionProgress();
  const stemRef = useRef<HTMLHeadingElement>(null);
  const questions = pack.quiz;
  const answeredCount = questions.filter(
    (_, index) => progress.quiz[String(index)] !== undefined
  ).length;
  const firstUnanswered = questions.findIndex(
    (_, index) => progress.quiz[String(index)] === undefined
  );
  const [viewing, setViewing] = useState<number | null>(null);
  const index = viewing ?? (firstUnanswered === -1 ? questions.length - 1 : firstUnanswered);
  const question = questions[index];
  const chosen = progress.quiz[String(index)];
  const answered = chosen !== undefined;
  const complete = answeredCount === questions.length;
  // Options are shown in a stable shuffled order; answers are stored by their original index.
  const order = stableOrder(`${pack.number}-q${index}`, question.options.length);
  const correctLetter = LETTERS[order.indexOf(question.answer)];

  function answer(optionIndex: number) {
    if (answered) return;
    // Stay on this question and move focus to its explanation.
    flushSync(() => {
      setViewing(index);
      answerQuestion(index, optionIndex);
    });
    document.getElementById("quiz-feedback")?.focus();
  }

  function goTo(next: number) {
    flushSync(() => setViewing(next));
    stemRef.current?.focus();
  }

  function tryAgain() {
    flushSync(() => {
      restartQuiz();
      setViewing(0);
    });
    stemRef.current?.focus();
  }

  return (
    <div className="border-ink-200/80 dark:border-ink-700 dark:bg-ink-950 rounded-2xl border bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-ink-500 dark:text-ink-400 text-xs">
          Question {index + 1} of {questions.length}
        </span>
        <span className="text-ink-500 dark:text-ink-400 font-mono text-xs">
          {quizCorrect} correct · {answeredCount}/{questions.length} answered
        </span>
      </div>
      <div
        className="bg-ink-100 dark:bg-ink-800 mt-3 h-1.5 overflow-hidden rounded-full"
        role="progressbar"
        aria-valuenow={answeredCount}
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuetext={`${answeredCount} of ${questions.length} answered`}
        aria-label="Quiz progress"
      >
        <div
          className="bg-brand-600 h-full rounded-full transition-[width] duration-300"
          style={{ width: `${(answeredCount / questions.length) * 100}%` }}
        />
      </div>

      <h3
        ref={stemRef}
        tabIndex={-1}
        className="mt-6 font-serif text-lg leading-snug font-semibold focus:outline-none sm:text-xl"
      >
        {question.stem}
      </h3>
      <ul className="mt-4 grid gap-2">
        {order.map((optionIndex, position) => {
          const option = question.options[optionIndex];
          const isChosen = chosen === optionIndex;
          const isCorrect = question.answer === optionIndex;
          let tone =
            "border-ink-200 hover:border-brand-400 hover:bg-brand-50/40 dark:border-ink-700 dark:hover:bg-white/5";
          if (answered && isCorrect) {
            tone =
              "border-emerald-500 bg-emerald-50 dark:border-emerald-500/60 dark:bg-emerald-500/10";
          } else if (answered && isChosen) {
            tone = "border-rose-500 bg-rose-50 dark:border-rose-500/60 dark:bg-rose-500/10";
          } else if (answered) {
            tone = "border-ink-200 opacity-60 dark:border-ink-700";
          }
          return (
            <li key={`${index}-${optionIndex}`}>
              <button
                type="button"
                onClick={() => answer(optionIndex)}
                aria-disabled={answered || undefined}
                aria-pressed={isChosen}
                className={`focus-visible:ring-brand-500 flex w-full gap-3 rounded-xl border p-3.5 text-left text-sm transition focus-visible:ring-2 focus-visible:outline-none aria-disabled:cursor-default ${tone}`}
              >
                <span className="border-ink-300 text-ink-500 dark:border-ink-600 dark:text-ink-400 grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[11px]">
                  {LETTERS[position]}
                </span>
                <span className="min-w-0 leading-relaxed">{option}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {answered ? (
        <div
          id="quiz-feedback"
          tabIndex={-1}
          className={`mt-4 rounded-xl border p-4 focus:outline-none ${
            chosen === question.answer
              ? "border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-500/[0.07]"
              : "border-amber-600/30 bg-amber-50/70 dark:bg-amber-400/[0.06]"
          }`}
        >
          <p className="text-sm font-semibold">
            {chosen === question.answer
              ? `Correct: +${XP.quizCorrect} XP.`
              : `Not quite. The answer is ${correctLetter}.`}
          </p>
          <p className="text-ink-700 dark:text-ink-200 mt-2 text-sm leading-relaxed">
            {question.explanation}
          </p>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {index > 0 ? (
          <button type="button" onClick={() => goTo(index - 1)} className="btn-ghost">
            Previous
          </button>
        ) : null}
        {answered && index + 1 < questions.length ? (
          <button type="button" onClick={() => goTo(index + 1)} className="btn-primary">
            Next question
          </button>
        ) : null}
        {complete ? (
          <>
            <p className="text-sm font-semibold">
              {quizCorrect} of {questions.length} correct
              {quizCorrect >= quizTarget
                ? " — quiz target met."
                : ` — ${quizTarget} needed for the badge.`}
            </p>
            <button type="button" onClick={tryAgain} className="btn-ghost">
              Try again
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
