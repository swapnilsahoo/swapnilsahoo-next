import Image from "next/image";
import Link from "next/link";

import {
  ArrowRightIcon,
  BricolageIcon,
  CompassIcon,
  NetworkIcon,
  SparkIcon,
} from "@/components/icons/LineIcons";
import { Container } from "@/components/ui/Container";
import { InquiryPrelude } from "@/components/ui/InquiryPrelude";

import { twoYearMba } from "../../mbaData";
import { interviewQuestionThemes } from "../interviewQuestionBank";
import { TwoYearCourseSwitcher } from "../TwoYearCourseSwitcher";
import { afiBadge } from "./afiStyles";
import { sessionGuides } from "./sessions/guides";
import { CourseBadgeTally, SessionProgressChip } from "./sessions/interactive/CourseProgress";
import { ExternalLink, ReadingCitation } from "./ReadingCitation";
import styles from "./Stramgt256Experience.module.css";
import {
  afiPhaseSummary,
  assessments,
  courseGuides,
  courseOutcomes,
  coursePhases,
  deliverables,
  housekeeping,
  learningObjectives,
  methodology,
  outcomeTotals,
  performanceDescriptors,
  programmeOutcomes,
  projectDeliverables,
  projectRubric,
  projectSteps,
  publisherLinks,
  referenceBooks,
  reflectionRubric,
  sessions,
  textbook,
} from "./stramgt256CourseData";

const inquiryQuestions = [
  "If Amazon were assembled from scratch today, which of its businesses would still belong under one roof—and who should decide?",
  "When an advantage rests on one country’s customers, suppliers and rules, what exactly does the firm carry abroad?",
] as const;

const assessmentColours = [
  "bg-emerald-600",
  "bg-emerald-400",
  "bg-blue-600",
  "bg-blue-900",
  "bg-amber-600",
] as const;

const afiIcons = {
  Analysis: CompassIcon,
  Formulation: BricolageIcon,
  Implementation: NetworkIcon,
} as const;

const afiCounts = (["Analysis", "Formulation", "Implementation"] as const).map((phase) => ({
  phase,
  count: sessions.filter((session) => session.afi === phase).length,
}));

const SESSION_GUIDE_BASE = "/teaching/2-year-mba/stramgt-256/sessions";

const interviewQuestionCount = interviewQuestionThemes.reduce(
  (sum, theme) => sum + theme.questions.length,
  0
);

function Citations({ ids }: { ids: readonly number[] }) {
  return (
    <span className="ml-1 whitespace-nowrap">
      {ids.map((id) => (
        <a
          key={id}
          href={`#reference-${id}`}
          aria-label={`See reference ${id}`}
          className="ml-0.5 align-super text-[10px] font-bold text-emerald-700 hover:underline dark:text-emerald-300"
        >
          [{id}]
        </a>
      ))}
    </span>
  );
}

export function Stramgt256Experience() {
  return (
    <main id="main-content" tabIndex={-1} className="overflow-clip">
      <header className="px-4 pt-10 pb-8 sm:px-6 sm:pt-16 lg:px-8">
        <TwoYearCourseSwitcher current="STRAMGT 256" />

        <div
          data-page-hero="course"
          className={`${styles.heroShell} mx-auto max-w-[92rem] overflow-hidden rounded-[2rem] text-white shadow-[0_40px_120px_-48px_rgba(3,7,18,0.95)] sm:rounded-[2.5rem]`}
        >
          <div className="grid min-h-[700px] lg:grid-cols-[0.84fr_1.16fr]">
            <div className="relative z-10 flex flex-col justify-between px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-emerald-100 uppercase">
                    PGDM · STRAMGT 256
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                    2025–27 · Term 3 · 3 credits ·{" "}
                    <span className="whitespace-nowrap">Co-taught</span>
                  </span>
                </div>

                <p className="mt-8 max-w-xl font-mono text-[11px] leading-5 font-semibold tracking-[0.16em] text-amber-100 uppercase">
                  Strategic Management &amp; International Business
                </p>
                <h1 className="mt-4 max-w-3xl font-serif text-[clamp(3.6rem,6.5vw,7.2rem)] leading-[0.88] font-semibold tracking-[-0.055em] text-balance">
                  Strategy,
                  <span className="mt-2 block bg-gradient-to-r from-emerald-200 via-white to-amber-200 bg-clip-text pb-2 text-transparent">
                    across borders.
                  </span>
                </h1>
                <p className="mt-8 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                  Twenty linked sessions carry one argument from industry analysis and competitive
                  advantage to the boundaries of the firm and the strategy of competing across
                  countries.
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href="#sessions"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-emerald-50 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:outline-none"
                  >
                    Explore all 20 sessions
                    <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#field-lab"
                    className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/30 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:outline-none"
                  >
                    Enter the field lab
                  </a>
                </div>
              </div>

              <div className="mt-14 flex items-center gap-4 border-t border-white/10 pt-6 text-sm text-slate-300">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-300/20 bg-amber-300/10">
                  <SparkIcon className="h-4 w-4 text-amber-200" aria-hidden="true" />
                </span>
                <p className="max-w-lg">
                  Every session is labelled by its place in the core text’s
                  analysis–formulation–implementation framework.
                </p>
              </div>
            </div>

            <div
              className={`${styles.photoFrame} relative min-h-[560px] overflow-hidden border-t border-white/10 lg:min-h-full lg:border-t-0 lg:border-l`}
            >
              <Image
                src="/images/teaching/two-year/team-showcase.webp"
                alt="A student team presenting its work to a live audience and review panel"
                fill
                priority
                className="object-cover"
                style={{ objectPosition: "56% center" }}
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
              <div className="absolute right-5 bottom-5 left-5 z-10 rounded-2xl border border-white/15 bg-slate-950/68 p-5 backdrop-blur-xl sm:right-8 sm:bottom-8 sm:left-auto sm:max-w-sm">
                <p className="font-mono text-[10px] tracking-[0.18em] text-emerald-200 uppercase">
                  Course design
                </p>
                <p className="mt-3 font-serif text-xl leading-snug font-semibold">
                  Four anchor cases: Tesla, Patagonia, Nvidia and Amazon in 2026.
                </p>
              </div>
            </div>
          </div>

          <dl className="grid border-t border-white/10 bg-black/25 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["20", "90-minute sessions"],
              ["30", "contact hours"],
              ["4", "anchor cases"],
              ["100", "marks across five signals"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="border-white/10 px-6 py-5 sm:border-r last:sm:border-r-0 lg:px-8"
              >
                <dt className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  {label}
                </dt>
                <dd className="mt-1 font-serif text-3xl font-semibold text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <Container className="max-w-[min(100%,120rem)]">
        <nav
          aria-label="On this course page"
          className="nav-glass my-6 flex items-center gap-4 overflow-x-auto rounded-xl px-4 py-2 lg:my-8 lg:justify-between"
        >
          <p className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
            Course map
          </p>
          <div className="flex shrink-0 items-center gap-1 text-xs font-semibold">
            {[
              ["Profile", "#course-profile"],
              ["Pathway", "#pathway"],
              ["20 sessions", "#sessions"],
              ["Guides", "#course-guides"],
              ["Field lab", "#field-lab"],
              ["Assessment", "#assessment"],
              ["References", "#references"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-2 whitespace-nowrap transition hover:bg-emerald-600/8 hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </Container>

      <InquiryPrelude
        id="stramgt-256-inquiry"
        title="Every boundary a firm draws is a strategic choice."
        questions={inquiryQuestions}
      />

      <section
        id="course-profile"
        aria-labelledby="course-profile-title"
        className="scroll-mt-24 py-16 sm:py-24"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="eyebrow">01 / Course profile</p>
              <h2
                id="course-profile-title"
                className="mt-4 max-w-xl font-serif text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
              >
                From competitive position to global reach.
              </h2>
              <p className="text-ink-600 dark:text-ink-300 mt-6 max-w-xl text-sm leading-7">
                The course examines how organisations gain and sustain competitive advantage through
                strategic decisions. Students analyse resources, industry conditions and market
                trends, then use that analysis to formulate and implement strategy in dynamic
                markets, at home and across borders.
              </p>
            </div>

            <dl className="grid gap-px overflow-hidden rounded-3xl border border-slate-900/10 bg-slate-900/10 sm:grid-cols-2 dark:border-white/10 dark:bg-white/10">
              {[
                ["Course code", "PGDM-2025-27-T3-SM1"],
                ["Programme / term", "PGDM 2025–27 · Term 3"],
                ["Credit value", "3 credits"],
                ["Contact design", "20 × 1.5 hours"],
                ["Teaching model", "Co-taught, case-led"],
                [
                  "Prerequisite",
                  "Core coursework in operations management, managerial accounting, marketing management, organisational behaviour and leadership, and communication strategy",
                ],
              ].map(([label, value]) => (
                <div key={label} className="bg-white/75 p-5 dark:bg-[#0a1629]/90">
                  <dt className="text-ink-500 dark:text-ink-400 font-mono text-[10px] tracking-[0.14em] uppercase">
                    {label}
                  </dt>
                  <dd className="mt-2 font-serif text-lg leading-snug font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {afiPhaseSummary.map(({ phase, sessions: sessionRange, title, description }, index) => {
              const Icon = afiIcons[phase];
              return (
                <article
                  key={phase}
                  className="glass-card group relative overflow-hidden p-6 sm:min-h-64"
                >
                  <span
                    className="absolute -top-4 right-4 font-serif text-8xl font-semibold text-emerald-600/10 dark:text-emerald-300/10"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <Icon className="relative h-6 w-6 text-emerald-700 dark:text-emerald-300" />
                  <p className="relative mt-8 font-mono text-[10px] font-bold tracking-[0.18em] text-emerald-700 uppercase dark:text-emerald-300">
                    {phase} · {sessionRange}
                  </p>
                  <h3 className="relative mt-2 font-serif text-2xl font-semibold">{title}</h3>
                  <p className="text-ink-600 dark:text-ink-300 relative mt-4 text-sm leading-6">
                    {description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        id="pathway"
        aria-labelledby="pathway-title"
        className="scroll-mt-24 bg-slate-950 py-20 text-white sm:py-28"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-emerald-300 uppercase">
                02 / The strategic pathway
              </p>
              <h2
                id="pathway-title"
                className="mt-4 max-w-3xl font-serif text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
              >
                Five stages across twenty sessions.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-300">
              The lens widens in stages: from the industry and the firm to the multi-business
              corporation, its execution choices and competition across countries.
            </p>
          </div>

          <div className={`${styles.phaseRail} mt-14 grid gap-4 md:grid-cols-5`}>
            {coursePhases.map((phase) => (
              <article
                key={phase.number}
                className="relative ml-12 rounded-3xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm md:ml-0 md:pt-10"
              >
                <span className="absolute top-5 -left-[3.35rem] z-10 flex h-8 w-8 items-center justify-center rounded-full border border-emerald-300/30 bg-slate-950 font-mono text-[10px] font-bold text-emerald-200 md:top-0 md:left-5 md:-translate-y-1/2">
                  {phase.number}
                </span>
                <p className="font-mono text-[10px] tracking-[0.14em] text-emerald-300 uppercase">
                  Sessions {phase.sessions}
                </p>
                <h3 className="mt-3 font-serif text-xl font-semibold">{phase.title}</h3>
                <p className="mt-3 text-xs leading-5 text-slate-300">{phase.question}</p>
                <div className="my-4 h-px bg-white/10" />
                <p className="font-mono text-[9px] tracking-[0.14em] text-amber-200 uppercase">
                  Cases · {phase.cases}
                </p>
                <ul className="mt-4 space-y-2">
                  {phase.focus.map((focus) => (
                    <li key={focus} className="flex gap-2 text-[11px] leading-4 text-slate-400">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-300" />
                      {focus}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="sessions"
        aria-labelledby="sessions-title"
        className="scroll-mt-24 py-20 sm:py-28"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow">03 / Complete session plan</p>
              <h2
                id="sessions-title"
                className="mt-4 max-w-3xl font-serif text-4xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
              >
                The entire course, session by session.
              </h2>
            </div>
            <p className="text-ink-600 dark:text-ink-300 max-w-md text-sm leading-6">
              Every 90-minute session follows the course outline: topics, phase, the assigned case
              and readings. Each session also has its own guide, with first-principles questions, a
              decision simulation and a practice quiz. Complete the case and readings before class.
            </p>
          </div>

          <ul
            aria-label="Sessions in each phase of the analysis–formulation–implementation framework"
            className="mt-10 flex flex-wrap gap-2"
          >
            {afiCounts.map(({ phase, count }) => (
              <li
                key={phase}
                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase ${afiBadge[phase]}`}
              >
                {phase} · {count} sessions
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <CourseBadgeTally sessions={sessions.map((session) => session.number)} />
          </div>

          <div className="mt-8 grid items-start gap-4 lg:grid-cols-2">
            {sessions.map((session, index) => (
              <details
                key={session.number}
                id={`session-${session.number}`}
                open={index === 0}
                className="glass-card group scroll-mt-28 overflow-hidden"
              >
                <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-4 p-5 marker:hidden sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 font-mono text-[11px] font-bold text-white dark:bg-emerald-600">
                    {session.number}
                  </span>
                  <div>
                    <p className="text-ink-500 dark:text-ink-400 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] tracking-[0.14em] uppercase">
                      <span>Session {session.number} · 1.5 hours</span>
                      <span className="sr-only"> · </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] ${afiBadge[session.afi]}`}
                      >
                        {session.afi}
                      </span>
                      <SessionProgressChip session={session.number} />
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl leading-snug font-semibold">
                      {session.title}
                    </h3>
                  </div>
                  <span
                    className="text-ink-500 dark:text-ink-300 flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/10 text-xl transition-transform group-open:rotate-45 dark:border-white/10"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t border-slate-900/10 px-5 pt-5 pb-6 sm:px-6 dark:border-white/10">
                  {sessionGuides[session.number] ? (
                    <p className="text-ink-800 dark:text-ink-100 mb-5 border-l-2 border-emerald-600 pl-4 font-serif text-lg leading-snug italic dark:border-emerald-400">
                      {sessionGuides[session.number].question}
                    </p>
                  ) : null}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                        Topics & coverage
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {session.topics.map((topic, topicIndex) => (
                          <li
                            key={topic}
                            className="text-ink-700 dark:text-ink-200 grid grid-cols-[2.25rem_1fr] gap-2 text-sm leading-6"
                          >
                            <span className="pt-px font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                              {Number(session.number)}.{topicIndex + 1}
                            </span>
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                        Case & readings
                      </p>
                      <ol className="mt-3 space-y-3">
                        {session.readings.map((reading, readingIndex) => (
                          <li
                            key={reading.text}
                            className="text-ink-600 dark:text-ink-300 grid grid-cols-[auto_1fr] gap-3 text-xs leading-5"
                          >
                            <span className="text-ink-400 font-mono">
                              {String(readingIndex + 1).padStart(2, "0")}
                            </span>
                            <p>
                              <span className="text-ink-500 dark:text-ink-400 mr-1.5 font-mono text-[9px] font-bold tracking-[0.14em] uppercase">
                                {reading.kind}
                              </span>
                              <span className="sr-only">: </span>
                              <ReadingCitation reading={reading} />
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    {sessionGuides[session.number] ? (
                      <Link
                        href={`${SESSION_GUIDE_BASE}/${session.number}`}
                        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-slate-950 px-4 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none dark:bg-emerald-600 dark:hover:bg-emerald-500"
                      >
                        Read the session guide
                        <ArrowRightIcon className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : null}
                    {session.decks?.map((deckLink) => (
                      <a
                        key={deckLink.href}
                        href={deckLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-700 dark:text-brand-300 link-underline inline-flex items-center gap-1 text-xs font-semibold"
                      >
                        {deckLink.label
                          ? `Interactive session: ${deckLink.label}`
                          : "Open the interactive session"}
                        <ArrowRightIcon className="h-3 w-3" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                    {session.quizIds?.map((quizId, quizIndex, quizIds) => (
                      <Link
                        key={quizId}
                        href={`/teaching/quiz/${quizId}`}
                        className="text-brand-700 dark:text-brand-300 link-underline inline-flex items-center gap-1 text-xs font-semibold"
                      >
                        {quizIds.length > 1
                          ? `Practice set ${quizIndex + 1}`
                          : "Practise this session"}
                        <ArrowRightIcon className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>

          <p className="text-ink-500 dark:text-ink-400 mt-6 max-w-3xl text-[11px] leading-5">
            The instructor may adjust the sequence, coverage and supplementary material in response
            to class progress and the mid-course review. Cases and readings refer to the editions
            issued in the course pack.
          </p>
        </Container>
      </section>

      <section aria-labelledby="practice-title" className="pb-20 sm:pb-28">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <article className="glass-card p-7 sm:p-9">
              <p className="eyebrow">04 / Learning methodology</p>
              <h2
                id="practice-title"
                className="mt-4 font-serif text-4xl leading-[1.03] font-semibold tracking-[-0.035em] sm:text-5xl"
              >
                Argue from the reading. Test it on the case.
              </h2>
              <p className="text-ink-600 dark:text-ink-300 mt-5 text-sm leading-7">
                Students are expected to explain their reasoning, test assumptions and respond to
                competing interpretations.
                <Citations ids={[2, 7]} />
              </p>
              <ul className="text-ink-600 dark:text-ink-300 mt-7 space-y-4 text-sm leading-6">
                {methodology.map(([label, description]) => (
                  <li key={label} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <p>
                      <strong className="text-ink-900 dark:text-ink-50 font-semibold">
                        {label}.
                      </strong>{" "}
                      {description}
                    </p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="glass-card p-7 sm:p-9">
              <p className="eyebrow">Tentative deliverable timeline</p>
              <h3 className="mt-4 font-serif text-3xl font-semibold">
                Five milestones, each building on the evidence before it.
              </h3>
              <ol className="mt-7 grid gap-3 sm:grid-cols-2">
                {deliverables.map(([when, title, description], index) => (
                  <li
                    key={title}
                    className="rounded-2xl border border-slate-900/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.035]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-emerald-700 uppercase dark:text-emerald-300">
                        {when}
                      </span>
                      <span className="text-ink-400 font-mono text-[10px]">0{index + 1}</span>
                    </div>
                    <h4 className="mt-3 font-serif text-lg font-semibold">{title}</h4>
                    <p className="text-ink-600 dark:text-ink-300 mt-1 text-xs leading-5">
                      {description}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="text-ink-500 dark:text-ink-400 mt-4 text-[11px] leading-5">
                The schedule is tentative. These PGDM deadlines and assessment weights govern the
                course; where a supporting guide gives generic or PGPM-specific dates or weights,
                this schedule takes precedence.
              </p>
            </article>
          </div>

          <article
            id="course-guides"
            aria-labelledby="course-guides-title"
            className="glass-card mt-5 scroll-mt-24 overflow-hidden"
          >
            <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[0.36fr_0.64fr]">
              <div>
                <p className="eyebrow">Course guides</p>
                <h3
                  id="course-guides-title"
                  className="mt-4 font-serif text-3xl leading-tight font-semibold"
                >
                  Six guides set the common format.
                </h3>
                <p className="text-ink-600 dark:text-ink-300 mt-4 text-sm leading-6">
                  These appendices set the common format for case analysis, article analysis,
                  participation, the group project, reflection papers and housekeeping. Optional
                  one-page case notes may follow Appendix A.
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {courseGuides.map(([appendix, title, href]) => (
                  <li key={appendix}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-900/10 bg-white/45 p-4 transition hover:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-emerald-400"
                    >
                      <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                        {appendix}
                      </span>
                      <span className="mt-2 font-serif text-lg leading-snug font-semibold">
                        {title}
                      </span>
                      <span className="text-ink-500 dark:text-ink-400 mt-3 inline-flex items-center gap-1 text-xs font-semibold">
                        Open the guide
                        <ArrowRightIcon
                          className="h-3 w-3 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <details className="group border-t border-slate-900/10 dark:border-white/10">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-5 px-7 py-6 marker:hidden sm:px-9">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                    Housekeeping
                  </p>
                  <p className="text-ink-600 dark:text-ink-300 mt-2 text-sm">
                    What the classroom expects: preparation, case discussion, quizzes, conduct,
                    integrity and attendance.
                  </p>
                </div>
                <span
                  className="text-ink-500 dark:text-ink-300 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 text-xl transition-transform group-open:rotate-45 dark:border-white/10"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <dl className="grid gap-x-8 gap-y-5 border-t border-slate-900/10 px-7 py-7 sm:px-9 md:grid-cols-2 xl:grid-cols-3 dark:border-white/10">
                {housekeeping.map(([label, description]) => (
                  <div key={label}>
                    <dt className="font-serif text-lg font-semibold">{label}</dt>
                    <dd className="text-ink-600 dark:text-ink-300 mt-1 text-xs leading-5">
                      {description}
                    </dd>
                  </div>
                ))}
              </dl>
            </details>
          </article>
        </Container>
      </section>

      <section aria-labelledby="cohort-story-title" className="pb-20 sm:pb-28">
        <Container className="max-w-[min(100%,120rem)]">
          <figure className="grid overflow-hidden rounded-[2rem] border border-slate-900/10 bg-white shadow-xl shadow-slate-950/5 lg:grid-cols-[1.18fr_0.82fr] dark:border-white/10 dark:bg-slate-950">
            <div className="relative min-h-[360px] lg:min-h-[470px]">
              <Image
                src="/images/gallery/2-year-mba-strategic-management-closure-1.jpg"
                alt="A 2-Year MBA Strategic Management cohort gathered in the classroom at the close of the course"
                fill
                className="object-cover"
                style={{ objectPosition: "center 58%" }}
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
            <figcaption className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="eyebrow">Learning in public</p>
              <h2
                id="cohort-story-title"
                className="mt-4 font-serif text-4xl leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-5xl"
              >
                Every case is argued in the open.
              </h2>
              <p className="text-ink-600 dark:text-ink-300 mt-6 text-sm leading-7">
                Recommendations are tested in front of the class, from the first case discussion to
                the field project’s presentation and defence.
              </p>
            </figcaption>
          </figure>
        </Container>
      </section>

      <section id="field-lab" aria-labelledby="field-title" className="scroll-mt-24 pb-20 sm:pb-28">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
            <div
              className="absolute -top-36 -right-24 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-emerald-200 uppercase">
                  05 / Signature field lab
                </p>
                <h2
                  id="field-title"
                  className="mt-4 font-serif text-4xl leading-[1.03] font-semibold tracking-[-0.035em] sm:text-5xl"
                >
                  Primary evidence drives the diagnosis.
                </h2>
              </div>
              <div>
                <p className="max-w-2xl text-sm leading-6 text-emerald-50">
                  Groups of up to six, subject to Programme Office arrangements, study a startup or
                  an established company through a substantive live interview with its founder, CEO
                  or a senior manager. Company websites, published reports and other credible
                  sources may supply cited background; the interview evidence carries the analysis.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-amber-200/20 bg-amber-200/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-amber-100 uppercase">
                    30 marks
                  </span>
                  <span className="rounded-full border border-emerald-200/20 bg-emerald-200/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-emerald-100 uppercase">
                    No email-only interviews
                  </span>
                  <span className="rounded-full border border-emerald-200/20 bg-emerald-200/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-emerald-100 uppercase">
                    Record only with permission
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mt-12 grid gap-6 md:grid-cols-4">
              <span className={`${styles.projectLine} hidden md:block`} aria-hidden="true" />
              {projectSteps.map(([number, title, description]) => (
                <article key={number} className="relative">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200/25 bg-slate-950 font-mono text-xs font-bold text-emerald-100">
                    {number}
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-emerald-50">{description}</p>
                </article>
              ))}
            </div>

            <div className="relative mt-12 grid gap-3 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {projectDeliverables.map(([label, description]) => (
                <article key={label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-amber-200 uppercase">
                    {label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-emerald-50">{description}</p>
                </article>
              ))}
            </div>

            <p className="relative mt-6 max-w-3xl text-xs leading-5 text-emerald-100">
              Distinguish the interviewee’s statements from independently supported findings and
              your own inferences. Include alternatives, risks, milestones and measures of progress.
              Organisational feedback is welcome but is not a condition for receiving a grade.
            </p>

            <div className="relative mt-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-black/15 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-lg font-semibold">
                  Appendix D · Complete project guide
                </p>
                <p className="mt-1 text-xs leading-5 text-emerald-100">
                  Report structure, interview protocol, email template and submission rules.
                </p>
              </div>
              <a
                href={courseGuides[3][2]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-emerald-200 hover:text-white"
              >
                Open the field guide
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="question-bank-title" className="pb-20 sm:pb-28">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="glass-card overflow-hidden border-emerald-900/10 dark:border-emerald-200/10">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.38fr_0.62fr]">
              <div>
                <p className="eyebrow">06 / Interview question bank</p>
                <h2
                  id="question-bank-title"
                  className="mt-4 font-serif text-4xl leading-[1.03] font-semibold tracking-[-0.035em] sm:text-5xl"
                >
                  A bank of {interviewQuestionCount} field-interview questions.
                </h2>
              </div>
              <p className="text-ink-600 dark:text-ink-300 max-w-2xl text-sm leading-7">
                The interview bank spans resourcefulness, effectuation, dynamic capabilities, frugal
                innovation, entrepreneurial orientation, stakeholders and performance. Use it as a
                diagnostic menu—not a mechanical questionnaire.
              </p>
            </div>

            <div className="grid gap-px border-t border-slate-900/10 bg-slate-900/10 md:grid-cols-2 dark:border-white/10 dark:bg-white/10">
              {interviewQuestionThemes.map((theme, themeIndex) => {
                const offset = interviewQuestionThemes
                  .slice(0, themeIndex)
                  .reduce((sum, item) => sum + item.questions.length, 0);
                const isLastOdd =
                  interviewQuestionThemes.length % 2 !== 0 &&
                  themeIndex === interviewQuestionThemes.length - 1;

                return (
                  <details
                    key={theme.title}
                    className={`group bg-white/90 dark:bg-[#081426]/95 ${isLastOdd ? "md:col-span-2" : ""}`}
                  >
                    <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-4 p-5 marker:hidden sm:p-6">
                      <div>
                        <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
                          {theme.range}
                        </p>
                        <h3 className="mt-2 font-serif text-xl font-semibold">{theme.title}</h3>
                      </div>
                      <span
                        className="text-ink-500 dark:text-ink-300 flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/10 text-xl transition-transform group-open:rotate-45 dark:border-white/10"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <ol className="space-y-4 border-t border-slate-900/10 px-5 py-6 sm:px-6 dark:border-white/10">
                      {theme.questions.map((question, questionIndex) => (
                        <li
                          key={question}
                          className="text-ink-600 dark:text-ink-300 grid grid-cols-[auto_1fr] gap-3 text-xs leading-5"
                        >
                          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                            {String(offset + questionIndex + 1).padStart(2, "0")}
                          </span>
                          {question}
                        </li>
                      ))}
                    </ol>
                  </details>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section
        id="assessment"
        aria-labelledby="assessment-title"
        className="scroll-mt-24 border-y border-slate-900/8 bg-white/35 py-20 backdrop-blur-sm sm:py-28 dark:border-white/8 dark:bg-slate-950/20"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="flex flex-col items-center lg:items-start">
              <p className="eyebrow self-start">07 / Evidence of learning</p>
              <h2
                id="assessment-title"
                className="mt-4 self-start font-serif text-4xl leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
              >
                Five signals. One hundred marks.
              </h2>
              <div
                className={`${styles.assessmentRing} mt-10`}
                role="img"
                aria-label="Assessment allocation totalling 100 marks: class participation, assignments and quiz 20; two reflection papers 5; mid-term 15; end-term 30; field analysis 30"
              >
                <div className={`${styles.assessmentValue} text-center`}>
                  <strong className="block font-serif text-6xl leading-none font-semibold">
                    100
                  </strong>
                  <span className="text-ink-500 dark:text-ink-300 mt-2 block font-mono text-[10px] tracking-[0.16em] uppercase">
                    total marks
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              {assessments.map((item, index) => (
                <article
                  key={item.title}
                  className="glass-card grid grid-cols-[auto_1fr] items-center gap-4 p-5 sm:grid-cols-[auto_1fr_auto]"
                >
                  <span
                    className={`${assessmentColours[index]} h-3 w-3 rounded-full`}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
                    <p className="text-ink-600 dark:text-ink-300 mt-1 text-xs leading-5">
                      {item.instrument}
                      <span className="text-ink-400 mx-2" aria-hidden="true">
                        ·
                      </span>
                      {item.alignment}
                    </p>
                  </div>
                  <span className="col-start-2 font-mono text-xs font-bold text-emerald-700 sm:col-start-auto dark:text-emerald-300">
                    {item.marks} marks
                  </span>
                </article>
              ))}
              <p className="text-ink-500 dark:text-ink-400 px-1 text-[11px] leading-5">
                Course-outcome totals: CO1 / PO1 · {outcomeTotals.co1} marks · CO2 / PO2 ·{" "}
                {outcomeTotals.co2} marks. Component 1 combines class participation, assessed
                against Appendix C, with class assignments and objective quizzes. Component 2 is two
                handwritten reflection papers of 2.5 marks each.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <article className="glass-card p-7">
              <p className="eyebrow">Individual project rubric · reflection papers</p>
              <h3 className="mt-4 font-serif text-3xl font-semibold">
                Two papers, each marked out of ten.
              </h3>
              <p className="text-ink-600 dark:text-ink-300 mt-3 text-sm leading-6">
                Submit two handwritten reflection papers to the teaching assistant at Sessions 10
                and 18. There is no word limit. Each paper should identify two or three significant
                insights, examine an assumption or difficulty, explain how readings, case evidence
                or class discussion affected your reasoning, and identify a practical application or
                unresolved question. The second paper should show how your thinking has developed
                since the first. An AI-generated personal reflection does not fulfil the task.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {reflectionRubric.map((criterion) => (
                  <div
                    key={criterion.code}
                    className="rounded-2xl border border-slate-900/8 bg-white/45 p-5 dark:border-white/10 dark:bg-white/[0.035]"
                  >
                    <p className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      {criterion.code} · 5 marks per paper
                    </p>
                    <h4 className="mt-2 font-serif text-lg font-semibold">{criterion.title}</h4>
                    <dl className="mt-3 grid gap-2 text-xs leading-5">
                      {[
                        ["Good (4–5)", criterion.good],
                        ["Average (2–3)", criterion.average],
                        ["Needs improvement (0–1)", criterion.needsImprovement],
                      ].map(([band, text]) => (
                        <div key={band}>
                          <dt className="font-mono text-[10px] font-bold tracking-[0.1em] text-emerald-700 uppercase dark:text-emerald-300">
                            {band}
                          </dt>
                          <dd className="text-ink-600 dark:text-ink-300">{text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <p className="text-ink-500 dark:text-ink-400 mt-4 text-[11px] leading-5">
                Both papers together (maximum 20) × 0.25 = 5 course marks; each course outcome
                contributes 2.5.
              </p>
            </article>

            <article className="glass-card p-7">
              <p className="eyebrow">Field-project rubric</p>
              <h3 className="mt-4 font-serif text-3xl font-semibold">
                One hundred raw marks, scaled to thirty.
              </h3>
              <ul className="mt-6 divide-y divide-slate-900/8 dark:divide-white/10">
                {projectRubric.map(([parameter, marks, evidence]) => (
                  <li
                    key={parameter}
                    className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3 first:pt-0"
                  >
                    <h4 className="font-serif text-lg leading-snug font-semibold">{parameter}</h4>
                    <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                      {marks}
                    </span>
                    <p className="text-ink-600 dark:text-ink-300 col-span-2 text-xs leading-5">
                      {evidence}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-ink-500 dark:text-ink-400 mt-4 text-[11px] leading-5">
                Raw score × 0.30 = project marks out of 30. The shared group component is 90 raw
                marks; the individual statement contributes 10. Each parameter is assessed equally
                for CO1 / PO1 and CO2 / PO2: two raw subtotals out of 50, each × 0.30, give 15
                course marks per outcome.
              </p>
            </article>
          </div>

          <details className="glass-card group mt-5 overflow-hidden">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-5 px-7 py-6 marker:hidden">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                  Performance descriptors
                </p>
                <p className="text-ink-600 dark:text-ink-300 mt-2 text-sm">
                  The 0–5 scale applied to each project parameter, in proportion to its
                  course-outcome allocation.
                </p>
              </div>
              <span
                className="text-ink-500 dark:text-ink-300 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 text-xl transition-transform group-open:rotate-45 dark:border-white/10"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <div className="grid gap-5 border-t border-slate-900/10 px-7 py-7 lg:grid-cols-2 dark:border-white/10">
              {performanceDescriptors.map((descriptor) => (
                <article key={descriptor.criterion}>
                  <h4 className="font-serif text-lg font-semibold">
                    {descriptor.criterion}
                    <span className="text-ink-500 dark:text-ink-400 ml-2 font-mono text-[10px] font-bold">
                      {descriptor.weight}
                    </span>
                  </h4>
                  <dl className="mt-3 grid gap-2 text-xs leading-5">
                    {[
                      ["Good (4–5)", descriptor.good],
                      ["Average (2–3)", descriptor.average],
                      ["Needs improvement (0–1)", descriptor.needsImprovement],
                    ].map(([band, text]) => (
                      <div
                        key={band}
                        className="grid gap-1 rounded-xl border border-slate-900/8 bg-white/45 p-3 sm:grid-cols-[10rem_1fr] sm:gap-3 dark:border-white/10 dark:bg-white/[0.035]"
                      >
                        <dt className="font-mono text-[10px] font-bold tracking-[0.1em] text-emerald-700 uppercase dark:text-emerald-300">
                          {band}
                        </dt>
                        <dd className="text-ink-600 dark:text-ink-300">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
              <p className="text-ink-500 dark:text-ink-400 text-[11px] leading-5 lg:col-span-2">
                For example, a 20-mark parameter has 10 raw marks for CO1 and 10 for CO2; each 0–5
                rating is multiplied by 2.
              </p>
            </div>
          </details>
        </Container>
      </section>

      <section aria-labelledby="outcomes-title" className="py-20 sm:py-28">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="grid gap-12 lg:grid-cols-[0.68fr_1.32fr]">
            <div>
              <p className="eyebrow">08 / Capability outcomes</p>
              <h2
                id="outcomes-title"
                className="mt-4 font-serif text-4xl leading-[1.03] font-semibold tracking-[-0.035em] sm:text-5xl"
              >
                Ten capabilities, from diagnosis to persuasion.
              </h2>
              <dl className="mt-6 space-y-4">
                {courseOutcomes.map(([code, outcome, programmeOutcome]) => (
                  <div key={code} className="grid grid-cols-[auto_1fr] gap-3">
                    <dt className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      {code}
                    </dt>
                    <dd className="text-ink-600 dark:text-ink-300 text-sm leading-6">
                      {outcome}{" "}
                      <span className="text-ink-500 dark:text-ink-400 font-mono text-[10px]">
                        ({programmeOutcome})
                      </span>
                      .
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <ol className="grid gap-px overflow-hidden rounded-3xl border border-slate-900/10 bg-slate-900/10 sm:grid-cols-2 dark:border-white/10 dark:bg-white/10">
              {learningObjectives.map((objective, index) => (
                <li
                  key={objective}
                  className="grid grid-cols-[auto_1fr] gap-4 bg-white/80 p-5 dark:bg-[#081426]/92"
                >
                  <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="font-serif text-lg leading-snug font-semibold">{objective}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass-card mt-12 p-7 sm:p-9">
            <p className="eyebrow">PGDM programme outcomes</p>
            <div className="mt-6 grid gap-x-7 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {programmeOutcomes.map(([code, description]) => (
                <article key={code} className="grid grid-cols-[auto_1fr] gap-3">
                  <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                    {code}
                  </span>
                  <p className="text-ink-600 dark:text-ink-300 text-xs leading-5">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <aside aria-labelledby="connected-practice-title" className="pb-20 sm:pb-28">
        <Container className="max-w-[min(100%,120rem)]">
          <div className="glass-card grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
            <div>
              <p className="eyebrow">Connected practice</p>
              <h2
                id="connected-practice-title"
                className="mt-4 font-serif text-3xl leading-tight font-semibold tracking-[-0.03em] sm:text-4xl"
              >
                Move from AI opportunity to responsible adoption.
              </h2>
              <p className="text-ink-600 dark:text-ink-300 mt-4 text-sm leading-6">
                The build record and the student guide extend the course’s work on technology,
                evidence and implementation, from the Nvidia sessions onward.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href="/ai-initiatives/ai-hackathon"
                className="border-ink-200/80 dark:border-ink-700 group rounded-2xl border p-5 transition hover:border-emerald-400 dark:hover:border-emerald-500"
              >
                <p className="eyebrow">PGDM learning lab</p>
                <h3 className="mt-2 font-serif text-xl font-semibold">AI Mini Hackathon</h3>
                <p className="text-ink-600 dark:text-ink-300 mt-2 text-xs leading-5">
                  See how an incoming PGDM cohort turned student problems into testable GenAI
                  prototypes.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  Explore the programme
                  <ArrowRightIcon
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
              <Link
                href="/ai-initiatives/ai-for-students"
                className="border-ink-200/80 dark:border-ink-700 group rounded-2xl border p-5 transition hover:border-emerald-400 dark:hover:border-emerald-500"
              >
                <p className="eyebrow">Student guide</p>
                <h3 className="mt-2 font-serif text-xl font-semibold">AI for Students</h3>
                <p className="text-ink-600 dark:text-ink-300 mt-2 text-xs leading-5">
                  Practical guidance on using AI for case preparation, placements, research and
                  assignments, while the judgement stays yours.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  Read the guide
                  <ArrowRightIcon
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </aside>

      <section
        id="references"
        aria-labelledby="references-title"
        className="scroll-mt-24 pb-20 sm:pb-28"
      >
        <Container className="max-w-[min(100%,120rem)]">
          <div className="glass-card overflow-hidden">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.36fr_0.64fr]">
              <div>
                <p className="eyebrow">09 / References</p>
                <h2
                  id="references-title"
                  className="mt-4 font-serif text-4xl leading-tight font-semibold tracking-[-0.03em]"
                >
                  Research behind the course design.
                </h2>
                <p className="text-ink-600 dark:text-ink-300 mt-4 text-sm leading-6">
                  Inline citations connect the learning design to established work on strategy, the
                  case method and assurance of learning.
                </p>
              </div>
              <ol className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {/* [8] names a specific textbook edition; this outline leaves the edition to the cohort. */}
                {twoYearMba.references
                  .filter((reference) => reference.id !== 8)
                  .map((reference) => (
                    <li
                      id={`reference-${reference.id}`}
                      key={reference.id}
                      className="text-ink-600 dark:text-ink-300 scroll-mt-28 text-xs leading-5"
                    >
                      <span className="text-ink-900 dark:text-ink-50 mr-2 font-mono font-bold">
                        [{reference.id}]
                      </span>
                      {reference.author} ({reference.year}).{" "}
                      <a
                        href={reference.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                      >
                        {reference.title}
                      </a>
                      . {reference.publisher}.
                    </li>
                  ))}
              </ol>
            </div>

            <details className="group border-t border-slate-900/10 dark:border-white/10">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-5 px-7 py-6 marker:hidden sm:px-10">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                    Complete course reading list
                  </p>
                  <p className="text-ink-600 dark:text-ink-300 mt-2 text-sm">
                    The core textbook, {referenceBooks.length} reference books and{" "}
                    {publisherLinks.length} selected publisher and institutional links from the
                    course outline.
                  </p>
                </div>
                <span
                  className="text-ink-500 dark:text-ink-300 flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 text-xl transition-transform group-open:rotate-45 dark:border-white/10"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div className="grid gap-8 border-t border-slate-900/10 px-7 py-7 sm:px-10 lg:grid-cols-2 dark:border-white/10">
                <div>
                  <h3 className="font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                    Textbook
                  </h3>
                  <p className="text-ink-600 dark:text-ink-300 mt-3 text-xs leading-5">
                    {textbook.text}
                  </p>
                  <h3 className="mt-7 font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                    Reference books
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {referenceBooks.map((book, index) => (
                      <li
                        key={book}
                        className="text-ink-600 dark:text-ink-300 grid grid-cols-[auto_1fr] gap-3 text-xs leading-5"
                      >
                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {book}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] font-bold tracking-[0.15em] text-emerald-700 uppercase dark:text-emerald-300">
                    Selected publisher and institutional links
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {publisherLinks.map(([title, href], index) => (
                      <li
                        key={href}
                        className="text-ink-600 dark:text-ink-300 grid grid-cols-[auto_1fr] gap-3 text-xs leading-5"
                      >
                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <ExternalLink href={href}>{title}</ExternalLink>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </details>

            <div className="flex flex-col gap-4 border-t border-slate-900/10 bg-slate-950/[0.025] px-7 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-10 dark:border-white/10 dark:bg-white/[0.025]">
              <p className="text-ink-600 dark:text-ink-300 text-sm">
                Looking for another strategy course?
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  href="/teaching/2-year-mba"
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300"
                >
                  STRAMGT 206: Strategic Management
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/teaching/1-year-mba"
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300"
                >
                  STRAMGT 221: Strategy and Disruption
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
