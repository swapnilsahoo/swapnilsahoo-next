import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/LineIcons";
import { Container } from "@/components/ui/Container";
import { InquiryPrelude } from "@/components/ui/InquiryPrelude";

import { afiBadgeOnDark } from "../afiStyles";
import { ReadingCitation } from "../ReadingCitation";
import type { Stramgt256Session } from "../stramgt256CourseData";
import { DecisionSimulation } from "./interactive/DecisionSimulation";
import type { InteractivePack } from "./interactive/interactiveTypes";
import { PracticeQuiz } from "./interactive/PracticeQuiz";
import { ProgressMeter } from "./interactive/ProgressMeter";
import { SessionProgressProvider } from "./interactive/SessionProgressProvider";
import { SocraticLadder } from "./interactive/SocraticLadder";
import type { SessionGuide } from "./sessionGuideTypes";

export const COURSE_HREF = "/teaching/2-year-mba/stramgt-256";
export const sessionGuideHref = (number: string) => `${COURSE_HREF}/sessions/${number}`;

type Neighbour = Pick<Stramgt256Session, "number" | "title"> | undefined;

type Stage = { number: string; sessions: string; title: string; question: string } | undefined;

const sectionEyebrow = "font-mono text-[10px] tracking-[0.18em] uppercase";

function SessionLink({
  session,
  direction,
}: {
  session: Neighbour;
  direction: "previous" | "next";
}) {
  if (!session) return <span aria-hidden="true" />;
  return (
    <Link
      href={sessionGuideHref(session.number)}
      className={`glass-card group flex min-h-24 flex-col justify-center p-5 transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
        direction === "next" ? "sm:items-end sm:text-right" : ""
      }`}
    >
      <span className="text-ink-500 dark:text-ink-400 font-mono text-[10px] tracking-[0.16em] uppercase">
        {direction === "next" ? "Next" : "Previous"} · Session {session.number}
      </span>
      <span className="mt-1 font-serif text-lg leading-snug font-semibold">{session.title}</span>
    </Link>
  );
}

export function SessionGuideView({
  session,
  guide,
  pack,
  gradedQuiz,
  stage,
  previous,
  next,
  total,
}: {
  session: Stramgt256Session;
  guide: SessionGuide;
  pack?: InteractivePack;
  /** Number of the graded objective quiz held in this session's final 15 minutes, if any. */
  gradedQuiz?: number;
  stage: Stage;
  previous: Neighbour;
  next: Neighbour;
  total: number;
}) {
  const sessionNumber = Number(session.number);
  const caseReading = session.readings.find((reading) => reading.kind === "Case");
  const guideByReading = new Map(guide.readingGuide.map((entry) => [entry.reading, entry]));
  const otherReadings = session.readings.filter((reading) => reading.kind !== "Case").length;
  // Sections are numbered in render order, so a session without an interactive pack still reads 01, 02, 03…
  let sectionCount = 0;
  const sectionNo = () => String(++sectionCount).padStart(2, "0");

  const page = (
    <main id="main-content" tabIndex={-1} className="overflow-clip">
      <header className="px-4 pt-8 pb-6 sm:px-6 sm:pt-12 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="text-ink-500 dark:text-ink-400 mx-auto mb-5 max-w-[72rem] text-xs"
        >
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link
                href="/teaching"
                className="transition hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                Teaching
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/teaching/2-year-mba"
                className="transition hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                2-Year MBA
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`${COURSE_HREF}#session-${session.number}`}
                className="transition hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                STRAMGT 256
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink-800 dark:text-ink-100">
              Session {session.number}
            </li>
          </ol>
        </nav>

        <div className="mx-auto max-w-[72rem] overflow-hidden rounded-[18px] border border-white/10 bg-[#0e1726] text-white [-webkit-print-color-adjust:exact] [print-color-adjust:exact]">
          <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-emerald-100 uppercase">
                STRAMGT 256 · Session {session.number} of {total}
              </span>
              <span
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${afiBadgeOnDark[session.afi]}`}
              >
                {session.afi}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                90 minutes
              </span>
              {gradedQuiz ? (
                <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-amber-100 uppercase">
                  Graded quiz {gradedQuiz} · final 15 minutes
                </span>
              ) : null}
            </div>
            <h1 className="mt-7 max-w-4xl font-serif text-[clamp(2.1rem,5vw,4.2rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance wrap-break-word hyphens-auto">
              {session.title}
            </h1>
            <p className="mt-6 max-w-3xl font-serif text-xl leading-snug text-emerald-100 italic sm:text-2xl">
              {guide.question}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              {guide.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#prepare"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-50 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:outline-none"
              >
                Prepare for class
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              {session.decks?.map((deck) => (
                <a
                  key={deck.href}
                  href={deck.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:outline-none"
                >
                  {deck.label
                    ? `Interactive session: ${deck.label}`
                    : "Open the interactive session"}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
          <dl className="grid border-t border-white/10 bg-black/25 sm:grid-cols-3">
            {[
              ["Course stage", stage ? `${stage.title} · Sessions ${stage.sessions}` : "—"],
              ["Case", guide.caseLens.title],
              [
                "Preparation",
                `The case and ${otherReadings} ${otherReadings === 1 ? "reading" : "readings"}`,
              ],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border-white/10 px-6 py-5 sm:border-r last:sm:border-r-0 lg:px-8"
              >
                <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  {label}
                </dt>
                <dd className="mt-1 font-serif text-lg leading-snug font-semibold text-white">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <InquiryPrelude
        id="session-inquiry"
        eyebrow="Before you read on"
        title={guide.hook}
        questions={guide.provocations}
      />

      {pack ? (
        <section
          id="think"
          aria-labelledby="think-title"
          className="scroll-mt-24 pt-6 pb-14 sm:pb-20"
        >
          <Container className="max-w-[min(100%,120rem)]">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <p className="eyebrow">{sectionNo()} / First principles</p>
                <h2
                  id="think-title"
                  className="mt-4 max-w-xl font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
                >
                  Start from what must be true.
                </h2>
                <p className="text-ink-600 dark:text-ink-300 mt-5 max-w-xl text-sm leading-7">
                  Before any framework, reason from the economics and the behaviour underneath it.
                  Then work through the questions on the right: commit to an answer before you
                  reveal the reasoning.
                </p>
                <ol className="mt-7 space-y-4">
                  {pack.firstPrinciples.map((principle, index) => (
                    <li
                      key={principle.premise}
                      className="grid grid-cols-[2rem_1fr] gap-3 rounded-2xl border border-slate-900/8 bg-white/45 p-5 dark:border-white/10 dark:bg-white/[0.035]"
                    >
                      <span className="font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                        P{index + 1}
                      </span>
                      <div>
                        <p className="font-serif text-lg leading-snug font-semibold">
                          {principle.premise}
                        </p>
                        <p className="text-ink-600 dark:text-ink-300 mt-2 text-sm leading-6">
                          <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                            So:
                          </span>{" "}
                          {principle.implication}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="space-y-6 print:hidden">
                <ProgressMeter />
                <div>
                  <h3 className="font-serif text-2xl font-semibold">Socratic questions</h3>
                  <p className="text-ink-600 dark:text-ink-300 mt-2 text-sm leading-6">
                    Each question builds on the last, from intuition to a boundary condition.
                  </p>
                  <div className="mt-5">
                    <SocraticLadder />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <section id="why" aria-labelledby="why-title" className="scroll-mt-24 py-14 sm:py-20">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div>
              <p className="eyebrow">{sectionNo()} / Why this session matters</p>
              <h2
                id="why-title"
                className="mt-4 max-w-2xl font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
              >
                The problem this session solves.
              </h2>
              <div className="text-ink-700 dark:text-ink-200 mt-6 max-w-2xl space-y-4 text-base leading-8">
                {guide.whyItMatters.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <aside
              aria-label="Objectives and outline coverage"
              className="glass-card self-start p-7 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-semibold">By the end of the session</h3>
              <ol className="mt-5 space-y-3">
                {guide.objectives.map((objective, index) => (
                  <li
                    key={objective}
                    className="text-ink-700 dark:text-ink-200 grid grid-cols-[1.75rem_1fr] gap-2 text-sm leading-6"
                  >
                    <span className="pt-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {objective}
                  </li>
                ))}
              </ol>
              <h3 className="mt-8 font-serif text-xl font-semibold">Outline coverage</h3>
              <ul className="mt-4 space-y-2.5">
                {session.topics.map((topic, index) => (
                  <li
                    key={topic}
                    className="text-ink-600 dark:text-ink-300 grid grid-cols-[2.4rem_1fr] gap-2 text-sm leading-6"
                  >
                    <span className="pt-px font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                      {sessionNumber}.{index + 1}
                    </span>
                    {topic}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      <section
        id="ideas"
        aria-labelledby="ideas-title"
        className="scroll-mt-24 bg-slate-950 py-16 text-white [-webkit-print-color-adjust:exact] [print-color-adjust:exact] sm:py-24"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <p className={`${sectionEyebrow} text-emerald-300`}>{sectionNo()} / Core ideas</p>
          <h2
            id="ideas-title"
            className="mt-4 max-w-3xl font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
          >
            The ideas that do the work.
          </h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {guide.coreIdeas.map((idea, index) => (
              <article
                key={idea.title}
                className={`rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-8 ${
                  guide.coreIdeas.length % 2 !== 0 && index === guide.coreIdeas.length - 1
                    ? "lg:col-span-2"
                    : ""
                }`}
              >
                <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-emerald-300">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-snug font-semibold">
                  {idea.title}
                </h3>
                <div className="mt-4 space-y-4 text-sm leading-7 text-slate-300 sm:text-[15px]">
                  {idea.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border-l-2 border-amber-300/70 bg-amber-300/[0.06] px-5 py-4">
                  <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-amber-200 uppercase">
                    In practice
                  </p>
                  <p className="mt-2 text-sm leading-6 text-amber-50">{idea.inPractice}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="framework"
        aria-labelledby="framework-title"
        className="scroll-mt-24 py-16 sm:py-24"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">{sectionNo()} / Framework</p>
              <h2
                id="framework-title"
                className="mt-4 font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
              >
                {guide.framework.title}
              </h2>
            </div>
            <p className="text-ink-600 dark:text-ink-300 max-w-2xl text-sm leading-7">
              {guide.framework.intro}
            </p>
          </div>

          <div className="glass-card mt-10 hidden overflow-hidden md:block">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">{guide.framework.title}</caption>
              <thead>
                <tr className="border-b border-slate-900/10 dark:border-white/10">
                  {guide.framework.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-5 py-4 font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {guide.framework.rows.map((row) => (
                  <tr
                    key={row.join("|")}
                    className="border-b border-slate-900/8 align-top last:border-b-0 dark:border-white/8"
                  >
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th
                          key={`${cellIndex}-${cell}`}
                          scope="row"
                          className="px-5 py-4 font-serif text-base leading-snug font-semibold"
                        >
                          {cell}
                        </th>
                      ) : (
                        <td
                          key={`${cellIndex}-${cell}`}
                          className="text-ink-600 dark:text-ink-300 px-5 py-4 leading-6"
                        >
                          {cell}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ol className="mt-8 grid gap-3 md:hidden">
            {guide.framework.rows.map((row) => (
              <li key={row.join("|")} className="glass-card p-5">
                <p className="font-serif text-lg leading-snug font-semibold">{row[0]}</p>
                <dl className="mt-3 space-y-2">
                  {row.slice(1).map((cell, cellIndex) => (
                    <div key={`${cellIndex}-${cell}`}>
                      <dt className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                        {guide.framework.columns[cellIndex + 1]}
                      </dt>
                      <dd className="text-ink-600 dark:text-ink-300 text-sm leading-6">{cell}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {pack ? (
        <section
          id="simulation"
          aria-labelledby="simulation-title"
          className="scroll-mt-24 bg-slate-950 py-16 text-white sm:py-24 print:hidden"
        >
          <Container className="max-w-[min(100%,120rem)]">
            <p className={`${sectionEyebrow} text-amber-200`}>
              {sectionNo()} / Decision simulation
            </p>
            <h2
              id="simulation-title"
              className="mt-4 max-w-3xl font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
            >
              {pack.simulation.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              A fictional firm, three decisions and no undo within a round. Each choice is scored by
              how well it applies this session’s ideas, and the reasoning appears straight away.
            </p>
            <div className="mt-10">
              <DecisionSimulation />
            </div>
          </Container>
        </section>
      ) : null}

      <section
        id="case"
        aria-labelledby="case-title"
        className="scroll-mt-24 border-y border-slate-900/8 bg-white/35 py-16 sm:py-24 dark:border-white/8 dark:bg-slate-950/20"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="eyebrow">{sectionNo()} / The case</p>
              <h2
                id="case-title"
                className="mt-4 font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
              >
                {guide.caseLens.title}
              </h2>
              {caseReading ? (
                <p className="text-ink-500 dark:text-ink-400 mt-4 text-xs leading-5">
                  <ReadingCitation reading={caseReading} />
                </p>
              ) : null}
              <div className="text-ink-700 dark:text-ink-200 mt-6 space-y-4 text-base leading-8">
                {guide.caseLens.context.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="glass-card self-start p-7 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold">Prepare the case</h3>
              <ol className="mt-5 space-y-4">
                {guide.caseLens.prepare.map((prompt, index) => (
                  <li
                    key={prompt}
                    className="text-ink-700 dark:text-ink-200 grid grid-cols-[1.75rem_1fr] gap-2 text-sm leading-6"
                  >
                    <span className="pt-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {prompt}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section id="prepare" aria-labelledby="prepare-title" className="scroll-mt-24 py-16 sm:py-24">
        <Container className="max-w-[min(100%,120rem)]">
          <p className="eyebrow">{sectionNo()} / Prepare for class</p>
          <h2
            id="prepare-title"
            className="mt-4 max-w-3xl font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
          >
            What to read, and what to read it for.
          </h2>
          <ol className="mt-10 grid gap-4 lg:grid-cols-2">
            {session.readings.map((reading, index) => {
              const entry = guideByReading.get(index + 1);
              return (
                <li key={reading.text} className="glass-card flex flex-col p-6 sm:p-7">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="text-ink-400 font-mono text-[11px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-full border border-slate-900/10 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-emerald-800 uppercase dark:border-white/15 dark:text-emerald-200">
                      {reading.kind}
                    </span>
                  </p>
                  <p className="text-ink-700 dark:text-ink-200 mt-3 text-sm leading-6">
                    <ReadingCitation reading={reading} />
                  </p>
                  {reading.kind === "Case" ? (
                    <p className="text-ink-500 dark:text-ink-400 mt-4 text-xs leading-5">
                      How to prepare it:{" "}
                      <a
                        href="#case"
                        className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-300"
                      >
                        see the case section
                      </a>
                      .
                    </p>
                  ) : entry ? (
                    <dl className="mt-5 grid gap-4 border-t border-slate-900/8 pt-5 dark:border-white/10">
                      <div>
                        <dt className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                          Key idea
                        </dt>
                        <dd className="text-ink-700 dark:text-ink-200 mt-1 text-sm leading-6">
                          {entry.keyIdea}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] font-bold tracking-[0.14em] text-amber-700 uppercase dark:text-amber-300">
                          Read it for
                        </dt>
                        <dd className="text-ink-600 dark:text-ink-300 mt-1 text-sm leading-6">
                          {entry.readFor}
                        </dd>
                      </div>
                    </dl>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <p className="text-ink-500 dark:text-ink-400 mt-5 max-w-3xl text-[11px] leading-5">
            Cases and readings refer to the editions issued in the course pack.
          </p>
        </Container>
      </section>

      {pack ? (
        <section
          id="quiz"
          aria-labelledby="quiz-title"
          className="scroll-mt-24 pb-16 sm:pb-24 print:hidden"
        >
          <Container className="max-w-[min(100%,120rem)]">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
              <div>
                <p className="eyebrow">{sectionNo()} / Check your understanding</p>
                <h2
                  id="quiz-title"
                  className="mt-4 font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
                >
                  Five questions, reasoning shown.
                </h2>
                <p className="text-ink-600 dark:text-ink-300 mt-5 text-sm leading-7">
                  These test whether you can use the session’s ideas, not recall them. Each answer
                  is explained as soon as you choose, including why the tempting alternative fails.
                </p>
              </div>
              <PracticeQuiz />
            </div>
          </Container>
        </section>
      ) : null}

      <section
        id="discussion"
        aria-labelledby="discussion-title"
        className="scroll-mt-24 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 py-16 text-white [-webkit-print-color-adjust:exact] [print-color-adjust:exact] sm:py-24"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <p className={`${sectionEyebrow} text-emerald-200`}>{sectionNo()} / In the room</p>
          <h2
            id="discussion-title"
            className="mt-4 max-w-3xl font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
          >
            Questions the class will test.
          </h2>
          <ol className="mt-10 grid gap-x-10 gap-y-7 lg:grid-cols-2">
            {guide.discussion.map((question, index) => (
              <li key={question} className="grid grid-cols-[2.25rem_1fr] gap-3">
                <span className="pt-1 font-mono text-xs font-bold text-emerald-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="font-serif text-xl leading-snug text-emerald-50">{question}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="traps-title" className="py-16 sm:py-24">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
            <div>
              <p className="eyebrow">{sectionNo()} / Common traps</p>
              <h2
                id="traps-title"
                className="mt-4 font-serif text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-5xl"
              >
                Where good analysis goes wrong.
              </h2>
              <ul className="mt-8 grid gap-4">
                {guide.pitfalls.map((pitfall) => (
                  <li key={pitfall.trap} className="glass-card grid gap-4 p-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-amber-700 uppercase dark:text-amber-300">
                        The trap
                      </p>
                      <p className="text-ink-700 dark:text-ink-200 mt-2 text-sm leading-6">
                        {pitfall.trap}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                        Better practice
                      </p>
                      <p className="text-ink-700 dark:text-ink-200 mt-2 text-sm leading-6">
                        {pitfall.better}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <aside aria-labelledby="takeaways-title" className="glass-card self-start p-7 sm:p-8">
              <p className="eyebrow">{sectionNo()} / Takeaways</p>
              <h2
                id="takeaways-title"
                className="mt-4 font-serif text-3xl leading-tight font-semibold"
              >
                What to carry forward.
              </h2>
              <ul className="mt-6 space-y-4">
                {guide.takeaways.map((takeaway) => (
                  <li
                    key={takeaway}
                    className="text-ink-700 dark:text-ink-200 flex gap-3 text-sm leading-6"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                      aria-hidden="true"
                    />
                    {takeaway}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      <section aria-labelledby="fits-title" className="pb-16 sm:pb-24">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="glass-card overflow-hidden">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.36fr_0.64fr]">
              <div>
                <p className="eyebrow">{sectionNo()} / Where this fits</p>
                <h2
                  id="fits-title"
                  className="mt-4 font-serif text-3xl leading-tight font-semibold sm:text-4xl"
                >
                  One step in a twenty-session argument.
                </h2>
                {stage ? (
                  <p className="text-ink-600 dark:text-ink-300 mt-4 text-sm leading-6">
                    Stage {stage.number}, “{stage.title}” (Sessions {stage.sessions}):{" "}
                    {stage.question}
                  </p>
                ) : null}
              </div>
              <dl className="grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                    Builds on
                  </dt>
                  <dd className="text-ink-700 dark:text-ink-200 mt-2 text-sm leading-6">
                    {guide.bridge.from}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                    Sets up
                  </dt>
                  <dd className="text-ink-700 dark:text-ink-200 mt-2 text-sm leading-6">
                    {guide.bridge.to}
                  </dd>
                </div>
              </dl>
            </div>

            {session.decks?.length || session.quizIds?.length ? (
              <div className="flex flex-col gap-4 border-t border-slate-900/10 bg-slate-950/[0.025] px-7 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-10 dark:border-white/10 dark:bg-white/[0.025]">
                <p className="text-ink-600 dark:text-ink-300 text-sm">
                  Go further with this session.
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {session.decks?.map((deck) => (
                    <a
                      key={deck.href}
                      href={deck.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      {deck.label ? `Interactive session: ${deck.label}` : "Interactive session"}
                      <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                  {session.quizIds?.map((quizId, quizIndex, quizIds) => (
                    <Link
                      key={quizId}
                      href={`/teaching/quiz/${quizId}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      {quizIds.length > 1
                        ? `Practice set ${quizIndex + 1}`
                        : "Practise this session"}
                      <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {pack ? (
            <div className="mt-6 print:hidden">
              <ProgressMeter compact />
            </div>
          ) : null}

          <nav
            aria-label="Session navigation"
            className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch"
          >
            <SessionLink session={previous} direction="previous" />
            <Link
              href={`${COURSE_HREF}#sessions`}
              className="glass-card flex min-h-24 items-center justify-center px-6 py-4 text-center text-sm font-bold text-emerald-700 transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none dark:text-emerald-300"
            >
              All {total} sessions
            </Link>
            <SessionLink session={next} direction="next" />
          </nav>
        </Container>
      </section>
    </main>
  );

  return pack ? <SessionProgressProvider pack={pack}>{page}</SessionProgressProvider> : page;
}
