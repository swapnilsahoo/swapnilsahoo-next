import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowRightIcon } from "@/components/icons/LineIcons";
import { Container } from "@/components/ui/Container";
import type { Publication } from "@/features/profile/types";
import {
  beingRevised,
  conferences,
  forthcomingWork,
  inDevelopment,
  publishedCases,
  publishedWork,
  revisionInvited,
  statusLastUpdated,
  withJournals,
  type PipelineStage,
} from "@/features/research/data/publicationStatus";
import { cn } from "@/lib/cn";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.swapnilsahoo.com";
const path = "/research/publications-status";
const title = "My Real-Time Publications Status";
const description =
  "Where Dr. Swapnil Sahoo's research papers stand today: with a journal, being revised, in development, accepted at a conference or published.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", title, description, url: path },
  twitter: { card: "summary", title, description },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url: new URL(path, siteUrl).href,
  dateModified: statusLastUpdated,
  author: { "@type": "Person", name: "Dr. Swapnil Sahoo" },
};

function formatDate(date: string, month: "short" | "long" = "short") {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month,
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

const acceptedConferencePapers = conferences
  .filter((conference) => conference.status !== "submitted")
  .reduce((total, conference) => total + conference.papers, 0);

const summary = [
  ...[withJournals, revisionInvited, beingRevised, inDevelopment].map((stage) => ({
    href: `#${stage.id}`,
    count: stage.items.length,
    label: stage.title,
  })),
  { href: "#conferences", count: acceptedConferencePapers, label: "Accepted at conferences" },
  {
    href: "#published",
    count: publishedWork.length + publishedCases.length,
    label: "Published",
  },
];

function Panel({
  id,
  title,
  description,
  wide = false,
  children,
}: {
  id: string;
  title: string;
  description: ReactNode;
  /** Full-width panel: rows run in two columns on large screens. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="glass-card p-5 sm:p-7">
      <h2 id={`${id}-title`} className="display text-3xl font-semibold">
        {title}
      </h2>
      <p className="text-ink-600 dark:text-ink-300 mt-2 text-sm leading-relaxed">{description}</p>
      <ul
        role="list"
        className={cn(
          "mt-5 divide-y divide-(--line) border-t border-(--line)",
          wide && "xl:grid xl:grid-cols-2 xl:gap-x-12"
        )}
      >
        {children}
      </ul>
    </section>
  );
}

function Row({
  heading,
  detail,
  status,
  statusDetail,
}: {
  heading: ReactNode;
  detail: ReactNode;
  status: string;
  statusDetail?: ReactNode;
}) {
  return (
    <li className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,13rem)]">
      <div>
        <h3 className="font-serif text-lg leading-snug font-semibold">{heading}</h3>
        <p className="text-ink-600 dark:text-ink-300 mt-1 text-sm">{detail}</p>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm sm:block sm:text-right">
        <p className="font-semibold">{status}</p>
        {statusDetail ? (
          <p className="text-ink-600 dark:text-ink-300 sm:mt-1">{statusDetail}</p>
        ) : null}
      </div>
    </li>
  );
}

function StagePanel({ stage }: { stage: PipelineStage }) {
  return (
    <Panel id={stage.id} title={stage.title} description={stage.description}>
      {stage.items.map(({ topic, theme, step, date, ledByCoAuthor }) => (
        <Row
          key={topic}
          heading={topic}
          detail={
            <>
              {theme.href ? (
                <Link
                  href={theme.href}
                  className="text-brand-700 dark:text-brand-300 underline-offset-4 hover:underline"
                >
                  {theme.label}
                </Link>
              ) : (
                theme.label
              )}
              {ledByCoAuthor ? " · Led by a co-author" : null}
            </>
          }
          status={step}
          statusDetail={date ? <time dateTime={date}>{formatDate(date)}</time> : undefined}
        />
      ))}
    </Panel>
  );
}

function PublicationRow({ publication }: { publication: Publication }) {
  const { title: publicationTitle, meta, href, badge, year } = publication;

  return (
    <Row
      heading={
        href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-700 dark:hover:text-brand-300 underline-offset-4 hover:underline"
          >
            {publicationTitle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          publicationTitle
        )
      }
      detail={meta}
      status={badge ?? "Published"}
      statusDetail={year}
    />
  );
}

export default function PublicationsStatusPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className="relative overflow-hidden pt-10 pb-8 sm:pt-16">
        <div className="aurora" aria-hidden="true" />
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="text-ink-500 dark:text-ink-400 mb-5 flex flex-wrap gap-2 text-xs"
          >
            <Link href="/" className="hover:text-brand-700 dark:hover:text-brand-300 transition">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/research"
              className="hover:text-brand-700 dark:hover:text-brand-300 transition"
            >
              Research
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink-800 dark:text-ink-100">
              Publications status
            </span>
          </nav>

          <div className="rounded-[18px] border border-white/15 bg-[#111827] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.38fr] lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-blue-200 uppercase">
                  Research · publication pipeline
                </p>
                <h1 className="display mt-5 text-4xl font-semibold sm:text-6xl 2xl:text-7xl">
                  {title}
                </h1>
                <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Where each paper stands today, from first idea to print. Unpublished work is
                  listed by topic, without titles or journal names, to protect blind review.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#published"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
                  >
                    See published work
                    <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/research"
                    className="inline-flex min-h-11 items-center rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
                  >
                    Explore the research behind it
                  </Link>
                </div>
              </div>

              <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15">
                <div className="bg-slate-950/50 p-5">
                  <dt className="text-sm text-slate-300">Last updated</dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-blue-200">
                    <time dateTime={statusLastUpdated}>
                      {formatDate(statusLastUpdated, "long")}
                    </time>
                  </dd>
                </div>
                <div className="bg-slate-950/50 p-5">
                  <dt className="text-sm text-slate-300">Checked against</dt>
                  <dd className="mt-1 text-sm font-semibold">
                    Journal, conference and <span className="whitespace-nowrap">co-author</span>{" "}
                    emails
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </header>

      <Container className="pb-16 sm:pb-20">
        <nav aria-label="Publication stages">
          <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            {summary.map(({ href, count, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="glass-card hover:border-brand-300 dark:hover:border-brand-600 flex h-full flex-col gap-2 p-5"
                >
                  <span className="stat-num">{count}</span>
                  <span className="text-sm font-medium">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-ink-600 dark:text-ink-300 mt-5 max-w-4xl text-sm leading-relaxed">
          I update this page by hand; it is not a live feed from journal systems. Some co-authored
          papers led by colleagues are missing because I have not confirmed where they stand this
          month.
        </p>

        <div className="mt-10 grid gap-5 xl:grid-cols-2">
          <StagePanel stage={withJournals} />
          <div className="grid gap-5 xl:grid-rows-[auto_1fr]">
            <StagePanel stage={revisionInvited} />
            <Panel
              id="conferences"
              title="Conferences"
              description="Most are earlier versions of papers on this page, so the counts overlap."
            >
              {conferences.map(({ name, where, detail, papers, status }) => (
                <Row
                  key={name}
                  heading={name}
                  detail={where}
                  status={`${papers} ${papers === 1 ? "paper" : "papers"} ${status}`}
                  statusDetail={detail}
                />
              ))}
            </Panel>
          </div>
          <StagePanel stage={beingRevised} />
          <StagePanel stage={inDevelopment} />
        </div>

        <div className="mt-5">
          <Panel
            id="published"
            title="Published and forthcoming"
            description={
              <>
                Essays and press coverage are on the{" "}
                <Link
                  href="/press"
                  className="text-brand-700 dark:text-brand-300 underline underline-offset-4"
                >
                  Press &amp; Media page
                </Link>
                .
              </>
            }
            wide
          >
            {publishedWork.map((publication) => (
              <PublicationRow key={publication.title} publication={publication} />
            ))}
            {publishedCases.map(({ title: caseTitle, publication, year }) => (
              <Row
                key={caseTitle}
                heading={caseTitle}
                detail={publication}
                status="Teaching case"
                statusDetail={year}
              />
            ))}
            {forthcomingWork.map((publication) => (
              <PublicationRow key={publication.title} publication={publication} />
            ))}
          </Panel>
        </div>
      </Container>
    </main>
  );
}
