/**
 * STRAMGT 256: Strategic Management & International Business — PGDM 2026–28, Term 3.
 *
 * Source: the owner-supplied PGDM 2026–28 Strategic Management teaching plan, outline V0.8
 * (course code PGDM-2026-28-T3-SM1, 3 credits, 20 × 1.5-hour sessions).
 *
 * Session topics, AFI phases, cases, readings and their links follow that outline.
 * Citation wording is kept as the outline gives it. Per the owner's instruction, the
 * page names no instructors, so the outline's per-session instructor allocation is
 * deliberately not carried here.
 *
 * Interactive session pages are the decks the outline links for each session
 * (public/teaching/2-year-mba/session-*.html). Sessions 4, 15, 18 and 19 have no
 * separate deck: the outline sends them to /teaching/2-year-mba/, which opens STRAMGT 206,
 * so this page renders #session-04, #session-15, #session-18 and #session-19 as the
 * intended targets. Practice banks are linked only where a session's deck has a matching bank.
 */

export type AfiPhase = "Analysis" | "Formulation" | "Implementation";

export type ReadingKind = "Case" | "Article" | "Background note" | "Video" | "Paper" | "Book";

export type Reading = {
  kind: ReadingKind;
  /** The citation exactly as the outline gives it, without its "Case:"/"Article:" prefix. */
  text: string;
  /** The outline's hyperlink: `label` must occur verbatim inside `text`. */
  link?: { label: string; href: string };
};

export type Stramgt256Session = {
  number: string;
  afi: AfiPhase;
  title: string;
  topics: readonly string[];
  readings: readonly Reading[];
  /** Standalone interactive decks the outline links for the session, where any exist. */
  decks?: readonly { href: string; label?: string }[];
  /** Practice bank ids under content/quizzes whose topics match the session. */
  quizIds?: readonly string[];
};

const deck = (file: string) => `/teaching/2-year-mba/${file}`;

const tesla = {
  label: "Elon Musk at Tesla (2024)",
  href: "https://www.hbs.edu/faculty/Pages/item.aspx?num=63520",
} as const;

const patagonia = {
  label: "Patagonia: “Earth Is Now Our Only Shareholder”",
  href: "https://www.hbsp.harvard.edu/product/323057-PDF-ENG",
} as const;

const nvidia = {
  label: "Nvidia, Inc. in 2024 and the Future of AI",
  href: "https://www.hbs.edu/faculty/Pages/item.aspx?num=66487",
} as const;

const amazon = {
  label: "Amazon in 2026",
  href: "https://store.hbr.org/product/amazon-in-2026/514025",
} as const;

const porter1987 = {
  label: "From competitive advantage to corporate strategy",
  href: "https://hbr.org/1987/05/from-competitive-advantage-to-corporate-strategy",
} as const;

export const coursePhases = [
  {
    number: "01",
    sessions: "01–04",
    title: "Read the arena",
    question: "What is strategy—and what shapes the competitive system?",
    cases: "Tesla",
    focus: ["Purpose & value", "Industry structure", "Ecosystems & uncertainty"],
  },
  {
    number: "02",
    sessions: "05–09",
    title: "Build advantage",
    question: "What can the firm do distinctively—and can rivals catch it?",
    cases: "Patagonia · Nvidia",
    focus: [
      "Resources & value chains",
      "Sustaining advantage",
      "Leadership & culture",
      "Positioning & innovation",
    ],
  },
  {
    number: "03",
    sessions: "10–14",
    title: "Design the corporation",
    question:
      "Where should the firm compete—across businesses and borders—and how should it add value?",
    cases: "Amazon in 2026",
    focus: ["Corporate scope", "Integration & global reach", "Diversification & parenting"],
  },
  {
    number: "04",
    sessions: "15–17",
    title: "Choose the execution mode",
    question: "How should strategy move from intent to coordinated action?",
    cases: "Amazon in 2026",
    focus: ["Portfolio governance", "M&A", "Joint ventures & alliances"],
  },
  {
    number: "05",
    sessions: "18–20",
    title: "Compete through change",
    question: "How do firms internationalise, evolve and redesign managerial work for the AI era?",
    cases: "Amazon in 2026",
    focus: ["Internationalisation", "Emerging multinationals", "AI-era management"],
  },
] as const;

export const sessions: readonly Stramgt256Session[] = [
  {
    number: "01",
    afi: "Analysis",
    title: "Introduction to Strategy",
    topics: ["What is strategy?", "Why do firms need it?", "How is strategy made?"],
    readings: [
      { kind: "Case", text: "Elon Musk at Tesla (2024), HBS Case 9-123-044.", link: tesla },
      {
        kind: "Article",
        text: "Porter, M. E. (1996). What is strategy? Harvard Business Review.",
        link: { label: "What is strategy?", href: "https://hbr.org/1996/11/what-is-strategy" },
      },
      {
        kind: "Article",
        text: "Mintzberg, H. (1987). Crafting strategy. Harvard Business Review.",
        link: { label: "Crafting strategy", href: "https://hbr.org/1987/07/crafting-strategy" },
      },
    ],
    decks: [{ href: deck("session-01-what-is-strategy.html") }],
    quizIds: ["2yr-01"],
  },
  {
    number: "02",
    afi: "Analysis",
    title: "Framework for Strategic Analysis",
    topics: ["Vision–Mission–Strategy / Purpose–Values–Strategy", "Strategy as a quest for value"],
    readings: [
      { kind: "Case", text: "Elon Musk at Tesla (2024) (continued).", link: tesla },
      {
        kind: "Article",
        text: "Kaplan, R. S., Norton, D. P., & Barrows, E. A. (2008). Developing the strategy: Vision, value gaps, and analysis. Balanced Scorecard Report, 10(1), 1–5.",
        link: {
          label: "Developing the strategy: Vision, value gaps, and analysis",
          href: "https://store.hbr.org/product/developing-the-strategy-vision-value-gaps-and-analysis/B0801A",
        },
      },
      {
        kind: "Article",
        text: "Reeves, M., & Job, A. (2023). Operations in an era of radical uncertainty. Harvard Business Review.",
        link: {
          label: "Operations in an era of radical uncertainty",
          href: "https://hbr.org/2023/10/operations-in-an-era-of-radical-uncertainty",
        },
      },
    ],
    decks: [{ href: deck("session-04-purpose-values-strategy-tesla.html") }],
    quizIds: ["2yr-04"],
  },
  {
    number: "03",
    afi: "Analysis",
    title: "Industry Analysis: The Fundamentals",
    topics: ["Analysis of the external environment of business", "Porter’s Five (six) Forces"],
    readings: [
      { kind: "Case", text: "Elon Musk at Tesla (2024) (industry analysis).", link: tesla },
      {
        kind: "Article",
        text: "Porter, M. E. (2008). The five competitive forces that shape strategy. Harvard Business Review.",
        link: {
          label: "The five competitive forces that shape strategy",
          href: "https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy",
        },
      },
      {
        kind: "Background note",
        text: "Porter, M. E. (1983). Note on the structural analysis of industries. Harvard Business School, 376-054.",
        link: {
          label: "Note on the structural analysis of industries",
          href: "https://store.hbr.org/product/note-on-the-structural-analysis-of-industries/376054",
        },
      },
    ],
    decks: [{ href: deck("session-05-external-analysis-porter-five-forces.html") }],
    quizIds: ["2yr-05"],
  },
  {
    number: "04",
    afi: "Analysis",
    title: "Beyond the Five Forces",
    topics: ["Ecosystems and business models", "Game theory and competitor analysis"],
    readings: [
      {
        kind: "Case",
        text: "Elon Musk at Tesla (2024) (ecosystems and competitive moves).",
        link: tesla,
      },
      { kind: "Video", text: "Selected videos on Steve Jobs." },
      {
        kind: "Article",
        text: "Courtney, H., Kirkland, J., & Viguerie, P. (1997). Strategy under uncertainty. Harvard Business Review.",
        link: {
          label: "Strategy under uncertainty",
          href: "https://hbr.org/1997/11/strategy-under-uncertainty",
        },
      },
    ],
  },
  {
    number: "05",
    afi: "Analysis",
    title: "Internal Analysis & Resource-Based View",
    topics: [
      "Internal analysis of the company",
      "SWOT analysis",
      "Value chain analysis",
      "Resource-based view of the firm",
    ],
    readings: [
      {
        kind: "Case",
        text: "Patagonia: “Earth Is Now Our Only Shareholder”, HBS Case 9-323-057.",
        link: patagonia,
      },
      {
        kind: "Article",
        text: "Collis, D. J., & Montgomery, C. A. (1995). Competing on resources: Strategy in the 1990s. Harvard Business Review.",
        link: {
          label: "Competing on resources: Strategy in the 1990s",
          href: "https://hbr.org/1995/07/competing-on-resources-strategy-in-the-1990s",
        },
      },
      {
        kind: "Article",
        text: "Porter, M. E. (1987). From competitive advantage to corporate strategy. Harvard Business Review.",
        link: porter1987,
      },
    ],
    decks: [{ href: deck("session-09-internal-analysis.html") }],
    quizIds: ["2yr-09"],
  },
  {
    number: "06",
    afi: "Analysis",
    title: "Creating and Sustaining Competitive Advantage",
    topics: [
      "How a firm creates competitive advantage",
      "External sources of competitive advantage",
      "Internal sources of competitive advantage",
      "How competitive advantage is sustained",
      "Deterrence and pre-emption",
    ],
    readings: [
      {
        kind: "Case",
        text: "Patagonia: “Earth Is Now Our Only Shareholder” (continued).",
        link: patagonia,
      },
      {
        kind: "Background note",
        text: "Ghemawat, P., & Rivkin, J. W. (1998). Creating competitive advantage. Harvard Business School, 798-062.",
        link: {
          label: "Creating competitive advantage",
          href: "https://store.hbr.org/product/creating-competitive-advantage/798062",
        },
      },
      {
        kind: "Background note",
        text: "Ghemawat, P., & Pisano, G. P. (1997). Sustaining superior performance: Commitments and capabilities. Harvard Business School, 798-008.",
        link: {
          label: "Sustaining superior performance: Commitments and capabilities",
          href: "https://store.hbr.org/product/sustaining-superior-performance-commitments-and-capabilities/798008",
        },
      },
      {
        kind: "Article",
        text: "Bennett, N., & Lemoine, G. J. (2014). What VUCA really means for you. Harvard Business Review.",
        link: {
          label: "What VUCA really means for you",
          href: "https://hbr.org/2014/01/what-vuca-really-means-for-you",
        },
      },
    ],
    decks: [
      {
        label: "Creating advantage",
        href: deck("session-11-firm-performance-and-business-models.html"),
      },
      {
        label: "Sustaining advantage",
        href: deck("session-10-resources-capabilities-and-core-competencies.html"),
      },
    ],
    quizIds: ["2yr-11"],
  },
  {
    number: "07",
    afi: "Analysis",
    title: "Strategic Leadership and Culture",
    topics: [
      "Leadership in setting direction and aligning organisational action",
      "Culture, values and strategic choices",
      "Evaluate the consistency between leadership, culture and strategy",
    ],
    readings: [
      {
        kind: "Case",
        text: "Patagonia: “Earth Is Now Our Only Shareholder” (leadership, purpose and culture).",
        link: patagonia,
      },
      {
        kind: "Article",
        text: "Kotter, J. P. (1990). What leaders really do. Harvard Business Review.",
        link: {
          label: "What leaders really do",
          href: "https://hbr.org/2001/12/what-leaders-really-do",
        },
      },
      {
        kind: "Article",
        text: "Groysberg, B., Lee, J., Price, J., & Cheng, J. Y.-J. (2018). The leader’s guide to corporate culture. Harvard Business Review.",
        link: {
          label: "The leader’s guide to corporate culture",
          href: "https://hbr.org/2018/01/the-leaders-guide-to-corporate-culture",
        },
      },
    ],
    decks: [{ href: deck("session-07-managing-strategic-leadership-and-strategy-process.html") }],
    quizIds: ["2yr-07"],
  },
  {
    number: "08",
    afi: "Formulation",
    title: "Differentiation & Cost Leadership",
    topics: ["Generic strategies", "Low-cost strategy", "Differentiation and focus strategies"],
    readings: [
      {
        kind: "Case",
        text: "Nvidia, Inc. in 2024 and the Future of AI, HBS Case 9-725-360.",
        link: nvidia,
      },
      {
        kind: "Article",
        text: "Eisenmann, T., Parker, G., & Van Alstyne, M. W. (2006). Strategies for two-sided markets. Harvard Business Review.",
        link: {
          label: "Strategies for two-sided markets",
          href: "https://hbr.org/2006/10/strategies-for-two-sided-markets",
        },
      },
    ],
    decks: [{ href: deck("session-12-generic-strategies-and-blue-ocean-strategy.html") }],
    quizIds: ["2yr-12"],
  },
  {
    number: "09",
    afi: "Formulation",
    title: "Managing Technology & Innovation",
    topics: ["Application of technology", "Innovation-led strategy formulation"],
    readings: [
      {
        kind: "Case",
        text: "Nvidia, Inc. in 2024 and the Future of AI (technology and innovation).",
        link: nvidia,
      },
      {
        kind: "Article",
        text: "Kim, W. C., & Mauborgne, R. (2004). Blue ocean strategy. Harvard Business Review.",
        link: { label: "Blue ocean strategy", href: "https://hbr.org/2004/10/blue-ocean-strategy" },
      },
    ],
    decks: [
      { href: deck("session-13-business-strategy-innovation-entrepreneurship-platforms.html") },
    ],
    quizIds: ["2yr-13"],
  },
  {
    number: "10",
    afi: "Formulation",
    title: "Introduction to Corporate Strategy",
    topics: [
      "Portfolio approach, synergy approach and core competencies",
      "Transaction costs and the scope of the firm",
    ],
    readings: [
      { kind: "Case", text: "Amazon in 2026, HBS Case 9-514-025.", link: amazon },
      {
        kind: "Article",
        text: "Porter, M. E. (1987). From competitive advantage to corporate strategy. Harvard Business Review.",
        link: porter1987,
      },
    ],
    decks: [
      { href: deck("session-14-corporate-strategy-vertical-integration-and-diversification.html") },
    ],
    quizIds: ["2yr-14"],
  },
  {
    number: "11",
    afi: "Formulation",
    title: "Vertical Integration",
    topics: [
      "Vertical integration along the industry value chain: benefits, costs and risks",
      "Traditional and contemporary motives for vertical integration",
    ],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (vertical integration).", link: amazon },
      {
        kind: "Article",
        text: "Osegowitsch, T., & Madhok, A. (2003). Vertical integration is dead, or is it? Business Horizons, 46(2), 25–34.",
        link: {
          label: "Vertical integration is dead, or is it?",
          href: "https://www.sciencedirect.com/science/article/pii/S0007-6813(03)00006-5",
        },
      },
    ],
    decks: [
      { href: deck("session-14-corporate-strategy-vertical-integration-and-diversification.html") },
    ],
    quizIds: ["2yr-14"],
  },
  {
    number: "12",
    afi: "Formulation",
    title: "Global Strategy & MNC",
    topics: [
      "Competitive advantage in an international context",
      "Global integration versus national differentiation",
    ],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (international expansion).", link: amazon },
      {
        kind: "Article",
        text: "Ghemawat, P. (2001). Distance still matters: The hard reality of global expansion. Harvard Business Review.",
        link: {
          label: "Distance still matters: The hard reality of global expansion",
          href: "https://store.hbr.org/product/distance-still-matters-the-hard-reality-of-global-expansion/R0108K",
        },
      },
      {
        kind: "Article",
        text: "Ghemawat, P. (2007). Managing differences: The central challenge of global strategy. Harvard Business Review.",
        link: {
          label: "Managing differences: The central challenge of global strategy",
          href: "https://store.hbr.org/product/managing-differences-the-central-challenge-of-global-strategy/R0703C",
        },
      },
    ],
    decks: [{ href: deck("session-16-global-strategy-competing-around-the-world.html") }],
    quizIds: ["2yr-16"],
  },
  {
    number: "13",
    afi: "Formulation",
    title: "Diversification Strategies",
    topics: ["Motives for diversification", "Competitive advantage from diversification"],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (diversification).", link: amazon },
      {
        kind: "Article",
        text: "Goold, M., & Luchs, K. (1993). Why diversify? Four decades of management thinking. Academy of Management Executive, 7(3), 7–25.",
        // The session row carries no hyperlink; the outline's reading list links this article.
        link: {
          label: "Why diversify? Four decades of management thinking",
          href: "https://doi.org/10.5465/ame.1993.9411302341",
        },
      },
    ],
    decks: [
      { href: deck("session-14-corporate-strategy-vertical-integration-and-diversification.html") },
    ],
    quizIds: ["2yr-14"],
  },
  {
    number: "14",
    afi: "Formulation",
    title: "Business Groups: Corporate Parenting Advantage",
    topics: [
      "Managing the multi-business firm",
      "Managing linkages across businesses",
      "Product-Market Choices and Go-to-Market Strategy",
    ],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (managing the multi-business firm).", link: amazon },
      {
        kind: "Article",
        text: "Ramachandran, J., Manikandan, K. S., & Pant, A. (2013). Why conglomerates thrive (outside the U.S.). Harvard Business Review.",
        link: {
          label: "Why conglomerates thrive (outside the U.S.)",
          href: "https://store.hbr.org/product/why-conglomerates-thrive-outside-the-u-s/R1312H",
        },
      },
    ],
    decks: [{ href: deck("session-06-group-projects-discussion.html") }],
  },
  {
    number: "15",
    afi: "Implementation",
    title: "Strategy Implementation",
    topics: [
      "Governance of multi-business corporations",
      "Managing the corporate portfolio",
      "Managing individual businesses",
    ],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (portfolio governance and execution).", link: amazon },
      {
        kind: "Article",
        text: "Mankins, M. C., & Steele, R. (2005). Turning great strategy into great performance. Harvard Business Review.",
        link: {
          label: "Turning great strategy into great performance",
          href: "https://hbr.org/2005/07/turning-great-strategy-into-great-performance",
        },
      },
    ],
  },
  {
    number: "16",
    afi: "Implementation",
    title: "Implementation Mode: Mergers & Acquisitions",
    topics: [
      "The pattern of M&A activity",
      "Are mergers successful?",
      "Motives for mergers and acquisitions",
    ],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (acquisitions).", link: amazon },
      {
        kind: "Paper",
        text: "Kaplan, S. N. (2006). Mergers and acquisitions: A financial economics perspective. Paper prepared for the Antitrust Modernization Commission.",
        link: {
          label: "Mergers and acquisitions: A financial economics perspective",
          href: "https://govinfo.library.unt.edu/amc/commission_hearings/economists_roundtable.htm",
        },
      },
    ],
    decks: [
      { href: deck("session-15-corporate-strategy-strategic-alliances-mergers-acquisitions.html") },
    ],
    quizIds: ["2yr-15"],
  },
  {
    number: "17",
    afi: "Implementation",
    title: "Implementation Mode: Joint Ventures & Strategic Alliances",
    topics: ["Motives for joint ventures and alliances", "Managing strategic alliances"],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (alliances and joint ventures).", link: amazon },
      {
        kind: "Article",
        text: "Dyer, J. H., Kale, P., & Singh, H. (2004). When to ally and when to acquire. Harvard Business Review.",
        link: {
          label: "When to ally and when to acquire",
          href: "https://store.hbr.org/product/when-to-ally-and-when-to-acquire/R0407H",
        },
      },
    ],
    decks: [
      { href: deck("session-15-corporate-strategy-strategic-alliances-mergers-acquisitions.html") },
    ],
    quizIds: ["2yr-15"],
  },
  {
    number: "18",
    afi: "Implementation",
    title: "Internationalisation & Globalisation Strategy",
    topics: ["Globalisation and strategy: foundational concepts"],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (internationalisation).", link: amazon },
      {
        kind: "Article",
        text: "Porter, M. E. (1990). The competitive advantage of nations. Harvard Business Review.",
        link: {
          label: "The competitive advantage of nations",
          href: "https://store.hbr.org/product/the-competitive-advantage-of-nations/90211",
        },
      },
    ],
  },
  {
    number: "19",
    afi: "Implementation",
    title: "Industry Evolution & Strategic Change",
    topics: ["Emerging multinationals: special challenges"],
    readings: [
      {
        kind: "Case",
        text: "Amazon in 2026 (industry evolution and strategic change).",
        link: amazon,
      },
      {
        kind: "Article",
        text: "Khanna, T., & Palepu, K. G. (2006). Emerging giants: Building world-class companies in developing countries. Harvard Business Review.",
        link: {
          label: "Emerging giants: Building world-class companies in developing countries",
          href: "https://www.hks.harvard.edu/centers/cid/publications/emerging-giants-building-world-class-companies-developing-countries",
        },
      },
    ],
  },
  {
    number: "20",
    afi: "Implementation",
    title: "Current Trends in AI-Era Strategic Management",
    topics: [
      "Redesigning organisations",
      "The changing role of managers",
      "AI-enabled entrepreneurship and scaling",
    ],
    readings: [
      { kind: "Case", text: "Amazon in 2026 (integrative discussion).", link: amazon },
      {
        kind: "Article",
        text: "Seidel, V. P., Greenstein, B., & Davenport, T. H. (2026). AI is changing the rules of entrepreneurship. Harvard Business Review.",
        link: {
          label: "AI is changing the rules of entrepreneurship",
          href: "https://hbr.org/2026/09/ai-is-changing-the-rules-of-entrepreneurship",
        },
      },
      {
        kind: "Article",
        text: "Shay, J. P., Kelley, D., Majbouri, M., & Davenport, T. H. (2025). How ambitious entrepreneurs can use AI to scale their startups. Harvard Business Review.",
        link: {
          label: "How ambitious entrepreneurs can use AI to scale their startups",
          href: "https://hbr.org/2025/08/how-ambitious-entrepreneurs-can-use-ai-to-scale-their-startups",
        },
      },
    ],
    decks: [{ href: deck("session-17-organizational-design-structure-culture-control.html") }],
    quizIds: ["2yr-17", "2yr-18"],
  },
];

export const afiPhaseSummary = [
  {
    phase: "Analysis",
    sessions: "Sessions 1–7",
    title: "Diagnose the industry and the firm",
    description:
      "Industry structure, ecosystems, resources, how advantage is created and sustained, and the leadership and culture behind it.",
  },
  {
    phase: "Formulation",
    sessions: "Sessions 8–14",
    title: "Choose position and scope",
    description:
      "Generic strategies and innovation, corporate scope, vertical integration, global strategy, diversification and parenting.",
  },
  {
    phase: "Implementation",
    sessions: "Sessions 15–20",
    title: "Turn choices into action",
    description:
      "Governing the portfolio, acquisitions and alliances, internationalisation, emerging-market challenges and organisation design for the AI era.",
  },
] as const;

export const assessments = [
  {
    title: "Objective quizzes (12)",
    marks: "20",
    instrument: "Embedded questions",
    alignment: "CO1 / PO1 · 10  |  CO2 / PO2 · 10",
  },
  {
    title: "Mid-term examination",
    marks: "15",
    instrument: "Embedded questions",
    alignment: "CO1 / PO1 · 10  |  CO2 / PO2 · 5",
  },
  {
    title: "End-term examination",
    marks: "30",
    instrument: "Embedded questions",
    alignment: "CO1 / PO1 · 15  |  CO2 / PO2 · 15",
  },
  {
    title: "Field analysis of a startup / established company (group project)",
    marks: "35",
    instrument: "Rubric",
    alignment: "CO1 / PO1 · 17.5  |  CO2 / PO2 · 17.5",
  },
] as const;

/** How the twelve graded objective quizzes map to the course outcomes (outline V0.8). */
export const quizMapping = [
  {
    quizzes: "Quizzes 1–6",
    sessions: "Sessions 1–6 (Analysis)",
    assesses:
      "Concepts, tools and frameworks for analysing strategy, industries, resources and competitive advantage",
    outcome: "CO1 / PO1",
    marks: "10",
  },
  {
    quizzes: "Quizzes 7–12",
    sessions: "Sessions 15–20 (Implementation)",
    assesses:
      "Analytical and critical judgement in implementation choices: M&A, alliances, internationalisation, strategic change and AI-era strategy",
    outcome: "CO2 / PO2",
    marks: "10",
  },
] as const;

/** Sessions that end with a graded objective quiz in their final 15 minutes, and its number. */
export const gradedQuizBySession: Record<string, number> = {
  "01": 1,
  "02": 2,
  "03": 3,
  "04": 4,
  "05": 5,
  "06": 6,
  "15": 7,
  "16": 8,
  "17": 9,
  "18": 10,
  "19": 11,
  "20": 12,
};

export const outcomeTotals = { co1: "52.5", co2: "47.5" } as const;

export const deliverables = [
  [
    "Sessions 1–6 and 15–20",
    "Objective quizzes",
    "Twelve graded quizzes, each in the final 15 minutes of its session.",
  ],
  [
    "By Session 10",
    "Reflective note 1 (ungraded)",
    "Handwritten submission to the teaching assistant.",
  ],
  ["Before Session 11", "Mid-term examination", "15 marks; embedded questions."],
  [
    "By Session 16",
    "Group project",
    "Report, recommendations, evidence annexure, slide deck and individual contribution statements; the final report is emailed to the participating founder, CEO or senior manager.",
  ],
  [
    "By Session 18",
    "Reflective note 2 (ungraded)",
    "Handwritten submission to the teaching assistant.",
  ],
  ["After Session 20", "End-term examination", "30 marks; embedded questions."],
] as const;

export const methodology = [
  [
    "Classroom learning",
    "Lectures, seminar-style discussion and student-led case analysis based on the assigned readings, cases and selected videos.",
  ],
  [
    "Application",
    "Individual and group exercises, comparative case analysis and a field project connect strategic frameworks with organisational decisions.",
  ],
  [
    "Assessment",
    "Twelve objective quizzes, a group field project, a mid-term examination and an end-term examination. The quizzes use the final 15 minutes of Sessions 1–6 and 15–20. Class participation and two reflective notes are expected but carry no marks.",
  ],
  [
    "Preparation",
    "The listed cases and readings form the core preparation. Each session’s guide on this site extends it with first-principles questions, a decision simulation and a practice quiz. Supplementary articles and contemporary examples are shared before class.",
  ],
] as const;

export const projectSteps = [
  [
    "01",
    "Select",
    "Choose a startup, preferably less than ten years old, or an established company.",
  ],
  [
    "02",
    "Interview",
    "Hold a substantive live interview with the founder, CEO or a senior manager, in person or by video.",
  ],
  [
    "03",
    "Analyse",
    "Evaluate the external and internal environment, strategic choices, competitive advantage and implementation requirements.",
  ],
  [
    "04",
    "Deliver",
    "Submit by Session 16 and email the final report to the organisation, copying the instructor and Programme Director.",
  ],
] as const;

export const projectDeliverables = [
  ["Strategic report", "15–30 pages, excluding front matter, references and annexures"],
  ["Slide deck", "No more than 10 slides"],
  [
    "Evidence annexure",
    "Interview evidence and a traceability matrix linking claims, frameworks and evidence",
  ],
  [
    "Individual contribution statement",
    "About 150 handwritten words from each member on their work and learning; separate from the two reflective notes",
  ],
] as const;

export const projectRubric = [
  [
    "Primary interview evidence",
    "20",
    "Documented access and interview record (5); depth and strategic relevance (10); traceability of claims to evidence (5).",
  ],
  [
    "Written strategic report",
    "50",
    "Diagnosis (10); application of concepts (10); analytical reasoning (10); recommendations and implementation (15); clarity and references (5).",
  ],
  [
    "Presentation and defence",
    "15",
    "Clarity (5); strategic findings (5); reasoned responses to questions (5).",
  ],
  [
    "Individual contribution statement",
    "10",
    "Specific contribution (5) and learning demonstrated (5).",
  ],
  [
    "Communication with the organisation",
    "5",
    "Clear, professional delivery of the final report, with evidence of sending. A reply is not required.",
  ],
] as const;

export const performanceDescriptors = [
  {
    criterion: "CO1 / PO1: concepts, tools and frameworks",
    weight: "50%",
    good: "Accurate, integrated use of relevant concepts; explains why they fit the problem.",
    average: "Some correct concepts; limited integration or justification.",
    needsImprovement: "Concepts absent, misapplied or unsupported.",
  },
  {
    criterion: "CO2 / PO2: analysis and strategic judgement",
    weight: "50%",
    good: "Uses evidence, tests assumptions and alternatives, and justifies feasible action.",
    average: "Some analysis; weak comparison of alternatives or evidence.",
    needsImprovement: "Mainly description; conclusions lack evidence or reasoning.",
  },
] as const;

export const courseOutcomes = [
  [
    "CO 1",
    "To understand concepts, tools and frameworks for strategy formulation and execution",
    "PO 1",
  ],
  [
    "CO 2",
    "To demonstrate conceptual, analytical, and critical thinking capabilities for strategic decision-making",
    "PO 2",
  ],
] as const;

export const learningObjectives = [
  "Explain the characteristics of a well-conceived strategy and formulate one for competitive advantage.",
  "Manage the parts of a business in strategic harmony.",
  "Assess business risk and make sound decisions from collected and analysed data.",
  "Analyse industry structure and recommend a favourable competitive position.",
  "Diagnose, enhance and sustain a firm’s competitive advantage.",
  "Evaluate corporate strategy and recommend vertical and horizontal changes to firm boundaries.",
  "Evaluate global strategy and recommend ways to improve global performance.",
  "Complete a comprehensive company analysis with problems, solutions and an implementation timeline.",
  "Provide a thoughtful critique of others’ arguments, analyses and evidence.",
  "Communicate arguments coherently and persuasively.",
] as const;

export const programmeOutcomes = [
  ["PO-1", "Conceptual grounding in and application of business theory."],
  ["PO-2", "Demonstrate analytic and decision-making skills."],
  ["PO-3", "Socio-cultural sensitisation and ethical awareness."],
  ["PO-4a", "Ability to demonstrate managerial and leadership skills."],
  ["PO-4b", "Ability to demonstrate team skills."],
  ["PO-5", "Ability to anticipate, strategise and adapt to glocal market changes."],
  ["PO-6", "Effective oral and written communication and presentation techniques."],
] as const;

export const courseGuides = [
  [
    "Appendix A",
    "Guide to Case Analysis",
    "https://docs.google.com/document/d/1K9cxV20txRjap7bKn3utLyHtZd4Wj4i1hLZ-lz7Gtro/edit",
  ],
  [
    "Appendix B",
    "Guide to Article Analysis",
    "https://docs.google.com/document/d/1Zc-TTkBksgW_uFqfu5Oa0sEzJCU1pyq5KY9z2igt_vg/edit",
  ],
  [
    "Appendix C",
    "Participation Behaviours and Associated Scores",
    "https://docs.google.com/document/d/15AeFNGaEfkaxBVgmC3x5PeUHIbFvqxbb2eTLYZLmKXM/edit",
  ],
  [
    "Appendix D",
    "Guide to Group Project on Startups / Regular Companies",
    "https://docs.google.com/document/d/1ma6Pesd4bxjP23ZoDw7guZH5ugQhGfX1WszFMFIp6qY/edit",
  ],
  [
    "Appendix F",
    "Housekeeping and Course Expectations",
    "https://docs.google.com/document/d/1gOLPZy4gEsnQWcpnNnwoncWn5P3jbfe6pQZ2UAphfsw/edit",
  ],
] as const;

export const housekeeping = [
  [
    "Preparation and participation",
    "Complete the assigned readings and cases, bring a reasoned position, and be ready to question and defend strategic choices.",
  ],
  [
    "Case discussion",
    "When a student presents, others test the diagnosis, evidence, options and recommendations through questions based on their own analysis.",
  ],
  [
    "Quizzes",
    "Twelve graded objective quizzes are held in the final 15 minutes of Sessions 1–6 and 15–20. They make up the 20-mark quiz component and map to CO1 and CO2 as shown in the assessment section. Readings, case preparation and class discussion form the basis of the questions.",
  ],
  [
    "Devices and conduct",
    "Keep devices off or away unless their use is authorised for a learning activity. Disagree respectfully and address arguments rather than individuals.",
  ],
  [
    "Academic integrity",
    "Attribute others’ words, ideas and data. Follow the stated conditions for AI use, disclose permitted assistance, and never invent interview evidence or references.",
  ],
  [
    "Attendance",
    "Attend punctually and remain for the full session. Institutional attendance and examination rules apply.",
  ],
] as const;

export const textbook = {
  text: "Rothaermel, F. T. Strategic management. McGraw Hill. Use the edition prescribed for the cohort.",
} as const;

export const referenceBooks = [
  "Porter, M. E. (1980). Competitive strategy: Techniques for analyzing industries and competitors. Free Press.",
  "Porter, M. E. (1985). Competitive advantage: Creating and sustaining superior performance. Free Press.",
  "Rumelt, R. P. (2011). Good strategy/bad strategy: The difference and why it matters. Crown Business.",
  "Collins, J. (2001). Good to great: Why some companies make the leap...and others don’t. HarperBusiness.",
  "Christensen, C. M. (1997). The innovator’s dilemma: When new technologies cause great firms to fail. Harvard Business School Press.",
  "Rangan, V. K. (2006). Transforming your go-to-market strategy: The three disciplines of channel management. Harvard Business School Press.",
  "Hamel, G., with Breen, B. (2007). The future of management. Harvard Business School Press.",
] as const;

export const publisherLinks = [
  [
    "Why diversify? Four decades of management thinking",
    "https://doi.org/10.5465/ame.1993.9411302341",
  ],
  [
    "Developing the strategy: Vision, value gaps, and analysis",
    "https://store.hbr.org/product/developing-the-strategy-vision-value-gaps-and-analysis/B0801A",
  ],
  [
    "What leaders really do (2001 reprint of the 1990 article)",
    "https://hbr.org/2001/12/what-leaders-really-do",
  ],
  [
    "Is vertical integration profitable?",
    "https://hbr.org/1983/01/is-vertical-integration-profitable",
  ],
  [
    "Why conglomerates thrive (outside the U.S.)",
    "https://hbr.org/2013/12/why-conglomerates-thrive-outside-the-us",
  ],
  ["Reinventing your business model", "https://hbr.org/2008/12/reinventing-your-business-model"],
  [
    "The strategic way to go to market",
    "https://www.library.hbs.edu/working-knowledge/the-strategic-way-to-go-to-market",
  ],
  ["Competing in the age of AI", "https://hbr.org/2020/01/competing-in-the-age-of-ai"],
  [
    "Emerging giants (Harvard publication record)",
    "https://www.hks.harvard.edu/centers/cid/publications/emerging-giants-building-world-class-companies-developing-countries",
  ],
  [
    "Leading change: Why transformation efforts fail",
    "https://hbr.org/1995/03/leading-change-why-transformation-efforts-fail-2",
  ],
  ["Moon shots for management (HBR February 2009 issue)", "https://hbr.org/archive-toc/BR0902"],
] as const;
