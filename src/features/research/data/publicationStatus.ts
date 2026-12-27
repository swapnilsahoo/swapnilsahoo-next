import { bookChapters, journalArticles, teachingCases } from "@/features/profile/data/publications";
import type { Publication } from "@/features/profile/types";

/**
 * Data for /research/publications-status.
 *
 * The owner asked for paper numbers, working titles and journals here on 27 December 2026. This
 * repository is public, so leave out manuscript numbers, co-author names and anything from an
 * editor's letter.
 *
 * Paper numbers follow the owner's publications folder. A journal beside a paper that has not been
 * submitted must read "Planned for", so that nobody takes it for a submission or a revision.
 */

/** The day every status below was last checked. Change it with each update. */
export const statusLastUpdated = "2026-12-27";

export interface PipelineItem {
  /** A paper number, or "Topic" or "Book" when there is no numbered title to show. */
  label: `Paper ${number}` | `Paper ${number}${"A" | "B" | "C"}` | "Topic" | "Book";
  title: string;
  /** Where the paper is or is going, worded as the page shows it. */
  journal?: string;
}

export interface PipelineStage {
  id: string;
  title: string;
  description: string;
  items: PipelineItem[];
}

const toBeChosen = "Journal to be chosen";
const toBeDecided = "Title to be decided";

export const withJournals: PipelineStage = {
  id: "with-journals",
  title: "With a journal",
  description: "Submitted and waiting for a decision.",
  items: [
    {
      label: "Paper 3",
      title:
        "When Family Resources Become Usable: Resourcefulness and Frugal Innovation in Family Firms",
      journal: "Journal of Family Business Strategy",
    },
    {
      label: "Paper 4",
      title:
        "Coping Before Shaping: How Resource Continuity Orders Bricolage and Effectuation Under Dual Uncertainty",
      journal: "International Journal of Entrepreneurial Behavior & Research",
    },
    {
      label: "Paper 6",
      title:
        "Where, How, and When Entrepreneurial Interventions Work: A Developmental Theory of Intervention–Actor Fit",
      journal: "Journal of Business Research",
    },
    {
      label: "Paper 7",
      title: "Entrepreneurship from Fracture: How Venture Dependence Shapes Local Recovery",
      journal: "Entrepreneurship & Regional Development",
    },
    {
      label: "Paper 133",
      title: "When Venture Performance Conceals Founder Strain",
      journal: "Journal of Business Venturing Insights",
    },
    {
      label: "Paper 140",
      title:
        "Coopetitive Energy in Platform Marketplaces: A Systems Model of Marketing Resource Allocation under Institutional Influence",
      journal: "Marketing Intelligence & Planning",
    },
    {
      label: "Topic",
      title: "How people and organisations relate to resources",
    },
  ],
};

export const revisionInvited: PipelineStage = {
  id: "revision-invited",
  title: "Revision invited",
  description: "The journal has asked for a revised version.",
  items: [
    {
      label: "Topic",
      title: "Modern slavery and labour trafficking",
    },
  ],
};

export const beingRevised: PipelineStage = {
  id: "being-revised",
  title: "Being reworked",
  description: "Not with a journal now. I am revising the draft or deciding where it goes next.",
  items: [
    {
      label: "Paper 1A",
      title:
        "The Shape of Capability: Spiky Profiles, Trough Bufferability, and Entrepreneurial Agency",
      journal: "Planned for Journal of Business Venturing",
    },
    {
      label: "Paper 1B",
      title: "Beyond Balanced Skills? Childhood Achievement Profiles and Adult Self-Employment",
      journal: "Planned for Entrepreneurship Theory and Practice",
    },
    {
      label: "Paper 1C",
      title:
        "Organising Around Unevenness: How Entrepreneurs Reconfigure Work When Personal Capability Does Not Fit Venture Demands",
      journal: "Planned for Journal of Business Venturing",
    },
    {
      label: "Paper 2",
      title:
        "Reconstructing Entrepreneurship Under Constraint: How Bricolage Transitions into Effectuation in Family Businesses",
      journal: toBeChosen,
    },
    {
      label: "Paper 5",
      title: "Gandhian Innovation and the Ethics of Enough",
      journal: "Planned for Journal of Business Ethics",
    },
    {
      label: "Paper 8",
      title:
        "Arriving Without Assimilating: A Configurational Process Theory of Distinctiveness and Legitimacy in Organizations and Fields",
      journal: toBeChosen,
    },
    {
      label: "Paper 9",
      title:
        "Entrepreneurial Agency from the Margins: How Gate Histories Shape Capability and Recognition",
      journal: "Planned for Journal of Business Venturing",
    },
    {
      label: "Paper 10",
      title: "Recognition and Entrepreneurial Control at the Margins",
      journal: toBeChosen,
    },
    {
      label: "Paper 11",
      title: "Asymmetric Dependence: A Relational Groundwork for Entrepreneurship Ethics",
      journal: toBeChosen,
    },
    {
      label: "Topic",
      title: "AI, politics and multinational firms",
    },
  ],
};

export const inDevelopment: PipelineStage = {
  id: "in-development",
  title: "In development",
  description: "Ideas, data and early drafts that have not gone to a journal.",
  items: [
    {
      label: "Paper 12",
      title:
        "Who Gets to Shape the Venture? Effectual Commitments and Entrepreneurial Freedom at the Margins",
      journal: "Planned for Journal of Business Venturing",
    },
    {
      label: "Paper 13",
      title:
        "Growth Compounds Only Where Ecosystems Are Thick: Returns to Growth in India's District Entrepreneurial Ecosystems",
      journal: "Planned for Strategic Entrepreneurship Journal",
    },
    {
      label: "Paper 14",
      title:
        "Dormant Founders: Latent Capability, Cheap Founding, and the Late Certification of Organizational Emergence",
      journal: "Planned for Administrative Science Quarterly",
    },
    {
      label: "Paper 15",
      title: "When Local Capability Outruns Company Formation in India",
      journal: "Planned for Academy of Management 2027 (conference)",
    },
    {
      label: "Paper 16",
      title:
        "Growth Compounds Only Where Ecosystems Are Thick: Returns to Growth in India's District Entrepreneurial Ecosystems",
      journal: "Submitted to Academy of Management 2027 (conference version of Paper 13)",
    },
    {
      label: "Paper 132",
      title: "The Burden of Receiving Support Among Neurodivergent Entrepreneurs",
      journal: "Planned for Journal of Business Venturing Insights",
    },
    {
      label: "Paper 134",
      title:
        "Before the Intervention: Belief and the Changing Unit of Entrepreneurial Well-Being Support",
      journal: "Planned for Journal of Business Venturing",
    },
    {
      label: "Paper 135",
      title: "Teaching Case: One Entrepreneur's Journey Across Diverse Industries",
      journal: toBeChosen,
    },
    {
      label: "Paper 136",
      title: toBeDecided,
      journal:
        "Planned for Journal of Product Innovation Management or Strategic Entrepreneurship Journal",
    },
    {
      label: "Paper 137",
      title: toBeDecided,
      journal: "Planned for Strategic Entrepreneurship Journal",
    },
    {
      label: "Paper 138",
      title:
        "Connecting the Unconnectable: A Two-Component Benign Violation Theory of Radical Creative Innovation",
      journal: "Planned for Journal of Product Innovation Management",
    },
    {
      label: "Paper 139",
      title: toBeDecided,
      journal: "Planned for Research Policy",
    },
    {
      label: "Paper 202",
      title:
        "Entrepreneurial Ecosystems in Indian Districts: Emergence, Formalisation and Multi-Level Dynamics",
      journal: "Planned for Strategic Entrepreneurship Journal",
    },
    {
      label: "Topic",
      title: "Politics and firm strategy, four linked papers",
    },
    {
      label: "Topic",
      title: "Intuition in entrepreneurial decisions",
    },
    {
      label: "Book",
      title: "Strategic management textbook",
      journal: "Revised manuscript with the publisher",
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
