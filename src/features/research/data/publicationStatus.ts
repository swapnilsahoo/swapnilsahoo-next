import { bookChapters, journalArticles, teachingCases } from "@/features/profile/data/publications";
import type { Publication } from "@/features/profile/types";

/**
 * Data for /research/publications-status.
 *
 * This repository is public and most of this work is under blind review. List topics only:
 * no submitted titles, journal names, manuscript numbers, co-author names, rejections or
 * details from decision letters. A paper gets its title here once it is public, through
 * publications.ts.
 */

/** The day every status below was last checked. Change it with each update. */
export const statusLastUpdated = "2026-12-27";

interface ResearchTheme {
  label: string;
  /** Set when the theme has its own page on this site. */
  href?: string;
}

const themes = {
  resourcefulness: { label: "Resourcefulness", href: "/research/bricolage-to-effectuation" },
  familyBusiness: { label: "Family business", href: "/research/family-business-resourcefulness" },
  neurodiversity: {
    label: "Neurodiversity",
    href: "/research/neurodiversity-entrepreneurial-agency",
  },
  frugalInnovation: {
    label: "Frugal innovation",
    href: "/research/frugal-innovation-dynamic-capabilities",
  },
  founderSupport: { label: "Founder support" },
  entrepreneurship: { label: "Entrepreneurship" },
  innovation: { label: "Innovation" },
  responsibleBusiness: { label: "Responsible business" },
  strategy: { label: "Strategy" },
  teaching: { label: "Teaching" },
} satisfies Record<string, ResearchTheme>;

export interface PipelineItem {
  topic: string;
  theme: ResearchTheme;
  /** The latest thing that happened, in plain words. */
  step: string;
  /** ISO date of that step, when there is one. */
  date?: string;
  ledByCoAuthor?: boolean;
}

export interface PipelineStage {
  id: string;
  title: string;
  description: string;
  items: PipelineItem[];
}

export const withJournals: PipelineStage = {
  id: "with-journals",
  title: "With a journal",
  description: "Submitted and waiting for a decision.",
  items: [
    {
      topic: "Frugal innovation in family firms",
      theme: themes.frugalInnovation,
      step: "Editor assigned",
      date: "2026-12-24",
    },
    {
      topic: "How people and organisations relate to resources",
      theme: themes.resourcefulness,
      step: "Submitted",
      date: "2026-12-23",
      ledByCoAuthor: true,
    },
    {
      topic: "Entrepreneurship and local recovery",
      theme: themes.entrepreneurship,
      step: "Submitted",
      date: "2026-12-19",
    },
    {
      topic: "When support programmes help entrepreneurs",
      theme: themes.founderSupport,
      step: "Submitted",
      date: "2026-12-16",
    },
    {
      topic: "Founder wellbeing and venture performance",
      theme: themes.founderSupport,
      step: "Under review",
      date: "2026-12-12",
    },
    {
      topic: "Cooperation and competition on online marketplaces",
      theme: themes.strategy,
      step: "Submitted",
      date: "2026-12-09",
    },
    {
      topic: "Bricolage and effectuation under uncertainty",
      theme: themes.resourcefulness,
      step: "Submitted",
      date: "2026-12-03",
    },
  ],
};

export const revisionInvited: PipelineStage = {
  id: "revision-invited",
  title: "Revision invited",
  description: "The journal has asked for a revised version.",
  items: [
    {
      topic: "Modern slavery and labour trafficking",
      theme: themes.responsibleBusiness,
      step: "Revising now",
      ledByCoAuthor: true,
    },
  ],
};

export const beingRevised: PipelineStage = {
  id: "being-revised",
  title: "Being revised",
  description: "Not with a journal now. The draft is being reworked or its next step is open.",
  items: [
    {
      topic: "Uneven ability profiles and entrepreneurial agency",
      theme: themes.neurodiversity,
      step: "Revised draft out for comments",
      date: "2026-12-27",
    },
    {
      topic: "Responsible innovation and sufficiency",
      theme: themes.responsibleBusiness,
      step: "Revised opening out for comments",
      date: "2026-12-27",
    },
    {
      topic: "Early skills and later self-employment",
      theme: themes.neurodiversity,
      step: "Draft with co-authors",
      date: "2026-12-21",
    },
    {
      topic: "How founders organise work around their strengths",
      theme: themes.neurodiversity,
      step: "Draft with co-authors",
      date: "2026-12-21",
    },
    {
      topic: "Different types of entrepreneur",
      theme: themes.entrepreneurship,
      step: "Revising after feedback",
    },
    {
      topic: "How distinctive newcomers gain legitimacy",
      theme: themes.entrepreneurship,
      step: "New submission being prepared",
    },
    {
      topic: "Bricolage and effectuation in family businesses",
      theme: themes.familyBusiness,
      step: "Needs repositioning",
    },
    {
      topic: "Intermediaries and marginalised entrepreneurs",
      theme: themes.entrepreneurship,
      step: "Next step being decided",
    },
    {
      topic: "AI, politics and multinational firms",
      theme: themes.strategy,
      step: "Next step being decided",
      ledByCoAuthor: true,
    },
  ],
};

export const inDevelopment: PipelineStage = {
  id: "in-development",
  title: "In development",
  description: "Ideas, data and early drafts that have not gone to a journal.",
  items: [
    {
      topic: "Strategic management textbook",
      theme: themes.teaching,
      step: "Revised manuscript with the publisher",
      date: "2026-12-18",
    },
    {
      topic: "Politics and firm strategy, four linked papers",
      theme: themes.strategy,
      step: "Drafts being edited",
    },
    {
      topic: "Entrepreneurial ecosystems and firm growth in India",
      theme: themes.entrepreneurship,
      step: "First full draft written",
    },
    {
      topic: "Where new founders come from",
      theme: themes.entrepreneurship,
      step: "First full draft written",
    },
    {
      topic: "Creativity and radical innovation",
      theme: themes.innovation,
      step: "Manuscript in preparation",
    },
    {
      topic: "Health support for entrepreneurs",
      theme: themes.founderSupport,
      step: "Draft in progress",
    },
    {
      topic: "Belief, wellbeing and founder support",
      theme: themes.founderSupport,
      step: "Draft in progress",
    },
    {
      topic: "Entrepreneurs at the margins",
      theme: themes.entrepreneurship,
      step: "Analysing the data",
    },
    {
      topic: "Teaching case on one entrepreneur's journey",
      theme: themes.teaching,
      step: "Interviews under way",
    },
    {
      topic: "Intuition in entrepreneurial decisions",
      theme: themes.entrepreneurship,
      step: "Concept stage",
    },
  ],
};

export interface ConferenceStatus {
  name: string;
  /** Place and dates, as one line. */
  where: string;
  detail: string;
  papers: number;
  status: "accepted" | "conditionally accepted" | "submitted";
}

/** In date order. */
export const conferences: ConferenceStatus[] = [
  {
    name: "INDAM 2027",
    where: "IIM Sambalpur · 6–9 January 2027",
    detail: "Neurodiversity; bricolage",
    papers: 2,
    status: "accepted",
  },
  {
    name: "INV.ENT 2027",
    where: "IIT Bombay · 30–31 January 2027",
    detail: "Family business resourcefulness",
    papers: 1,
    status: "accepted",
  },
  {
    name: "17th Biennial Conference on Entrepreneurship",
    where: "EDII, Ahmedabad · 24–26 February 2027",
    detail: "Neurodiversity; bricolage and effectuation",
    papers: 2,
    status: "conditionally accepted",
  },
  {
    name: "Space Economy Conference 2027",
    where: "March 2027",
    detail: "Public institutions and space ventures",
    papers: 1,
    status: "accepted",
  },
  {
    name: "BCERC 2027",
    where: "Lausanne · 9–12 June 2027",
    detail: "Family resources in entrepreneurship",
    papers: 1,
    status: "accepted",
  },
  {
    name: "Academy of Management 2027",
    where: "Vienna · July–August 2027",
    detail: "Decisions expected in late March",
    papers: 3,
    status: "submitted",
  },
];

/** Badges in publications.ts that mark work not yet formally published. */
const notYetPublished = new Set(["Working paper", "Proposal accepted · forthcoming"]);

export const publishedWork: Publication[] = [...journalArticles, ...bookChapters].filter(
  (publication) => !notYetPublished.has(publication.badge ?? "")
);

export const forthcomingWork: Publication[] = bookChapters.filter((publication) =>
  notYetPublished.has(publication.badge ?? "")
);

export const publishedCases = teachingCases;
