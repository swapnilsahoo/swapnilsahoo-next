import type { SessionGuide } from "../sessionGuideTypes";

export const session17Guide = {
  number: "17",
  question:
    "When should a firm ally rather than build or buy, and how should it govern the partnership?",
  summary:
    "Alliances and joint ventures let a firm borrow resources it lacks without the commitment and integration cost of acquisition. This session asks when that trade is wise, which governance form fits the resources involved, and what separates alliances that create value from those that quietly fail.",
  hook: "Borrowing a capability is a choice, not a compromise.",
  provocations: [
    "If an alliance can capture a partner’s capability without a takeover’s premium and integration risk, why do so many firms still buy?",
    "Why might Amazon prefer a minority investment in an AI model developer such as Anthropic to owning it outright?",
  ],
  whyItMatters: [
    "Session 16 showed how often acquisitions disappoint: the premium is paid up front, while synergies arrive late, if at all. Yet the gap a firm needs to fill does not vanish because buying is risky. Alliances and joint ventures are the middle route, common in cloud computing, AI, electric vehicles, defence and foreign entry into India.",
    "The middle route has its own failure modes. Partners learn at different speeds, incentives drift apart, and alliances outlive their purpose. Knowing when to ally, which form to choose and how to run the relationship is a decision you will face as a manager, consultant or investor.",
  ],
  objectives: [
    "Explain how an alliance creates value by raising willingness to pay, lowering cost or buying an option on an uncertain future.",
    "Distinguish non-equity alliances, equity alliances and joint ventures by commitment, control and the resources each protects.",
    "Apply the Dyer, Kale and Singh factors to judge whether a growth gap calls for an alliance or an acquisition.",
    "Diagnose why a live alliance is underperforming, using partner fit, governance design and inter-partner learning.",
  ],
  coreIdeas: [
    {
      title: "Why firms ally at all",
      paragraphs: [
        "Start from economics. An alliance is worth forming only if the partners together create more value than either could alone, either by raising what customers will pay or by lowering the cost of serving them. If neither moves, the alliance is overhead with a press release attached.",
        "Four motives recur. Firms ally to strengthen their competitive position, for instance by backing a common technical standard. They ally to enter markets that are costly, regulated or unfamiliar. They ally to hedge uncertainty, treating a small stake as a real option to expand or abandon. And they ally to access complementary assets and learn skills they could not build quickly. Each motive implies a different horizon and exit.",
      ],
      inPractice:
        "Starbucks entered India through Tata Starbucks, a joint venture with Tata Consumer Products. Starbucks brought the brand and store format; Tata brought local sourcing, property knowledge and a trusted name.",
    },
    {
      title: "Build, borrow or buy",
      paragraphs: [
        "Once a firm sees a resource gap, it has three routes. It can build internally, which preserves control but takes time. It can borrow through a contract or alliance, which is fast and reversible but shares control. Or it can buy, which gives control quickly but demands a premium and a difficult integration. Capron and Mitchell frame this as the build, borrow or buy choice.",
        "Dyer, Kale and Singh argue that firms default to acquisition too readily. Their test asks what kind of synergy is sought, how much value sits in people and culture rather than plant and patents, how uncertain the market is, and whether rivals are bidding for the same resource. The principle is to match the tightness of the bond to the tightness of the interdependence.",
      ],
      inPractice:
        "Amazon bought Whole Foods outright, gaining physical stores it could integrate with its logistics. In generative AI it chose a minority investment in Anthropic, tied to a cloud partnership, gaining exposure to a fast-moving technology while the developer stays independent.",
    },
    {
      title: "Matching governance to the relationship",
      paragraphs: [
        "Alliances sit on a spectrum. Non-equity alliances, such as licensing, supply or co-marketing agreements, rest on contracts and are easy to form and dissolve. Equity alliances add a stake by one partner in the other, which aligns incentives and signals commitment. Joint ventures create a separate entity jointly owned by the partners, with its own management and assets.",
        "Moving along this spectrum trades flexibility for commitment. Contracts work when outputs can be specified and checked. When knowledge is tacit and work is hard to monitor, shared ownership protects each partner against opportunism, as Williamson’s transaction cost logic predicts. Governance also decides what happens when partners disagree: board seats, veto rights, deadlock rules and exit clauses matter more than the announcement.",
      ],
      inPractice:
        "BrahMos Aerospace is a joint venture between India’s DRDO and Russia’s NPO Mashinostroyeniya. Missile development pools sensitive, tacit expertise over years, which a supply contract could not specify or protect.",
    },
    {
      title: "Managing alliances as a capability",
      paragraphs: [
        "Most alliance value is won or lost after signing. Strong alliance managers choose partners whose resources complement theirs and whose goals are compatible, design governance that fits the resources at stake, and manage the relationship after formation through regular review, joint problem-solving and clear escalation. Frequent allies treat this as a repeatable skill, with dedicated staff and lessons captured from past deals.",
        "Dyer and Singh’s relational view explains where joint value comes from: relation-specific investments, knowledge-sharing routines, complementary resources and effective governance, including trust. Hamel warned of the opposite dynamic, a learning race in which one partner absorbs the other’s skills faster and then has less reason to stay.",
      ],
      inPractice:
        "The Renault–Nissan alliance rested on cross-shareholdings and shared platforms. After Carlos Ghosn’s arrest, disputes over control surfaced, and the partners later rebalanced their cross-holdings as their relative power shifted.",
    },
  ],
  framework: {
    title: "Ally or acquire: the Dyer, Kale and Singh test",
    intro: "Where most factors point shows the governance form that fits the resource you need.",
    columns: [
      "Factor",
      "Points to non-equity alliance",
      "Points to equity alliance or joint venture",
      "Points to acquisition",
    ],
    rows: [
      [
        "Type of synergy sought",
        "Modular: partners work separately and pool results",
        "Sequential: one partner’s output becomes the other’s input",
        "Reciprocal: partners must work closely and adjust to each other continuously",
      ],
      [
        "Nature of the resources",
        "Mainly hard assets that a contract can specify",
        "Mainly soft assets, such as people and know-how, that integration might destroy",
        "Mainly hard assets that can be integrated without losing their value",
      ],
      [
        "Redundant resources in the partner",
        "Low: little to cut",
        "Low to moderate",
        "High: cost savings come from removing overlap",
      ],
      [
        "Market uncertainty",
        "High: keep commitment small and reversible",
        "High to moderate: stake allows learning before committing",
        "Low: the value of the resource is clear",
      ],
      [
        "Competition for the resource",
        "Low: no rival is bidding",
        "Moderate",
        "High: owning it pre-empts rivals",
      ],
      [
        "Your collaboration capability",
        "Strong contract management",
        "Experience running joint governance and teams",
        "Proven integration record",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon grows through every mode available to it. It has built businesses internally, most famously Amazon Web Services; it has acquired firms such as Whole Foods, MGM and One Medical; and it abandoned its planned purchase of iRobot after regulatory scrutiny in Europe. Alongside these it runs a wide portfolio of partnerships and minority stakes, including its investment in the AI developer Anthropic, tied to a cloud and chip partnership, and its investment in Rivian, which supplies electric delivery vans.",
      "The case lets you test whether Amazon’s choice of mode follows a coherent logic or reflects opportunity, regulation and timing. Rely on the case document for details beyond these publicly documented examples.",
    ],
    prepare: [
      "List Amazon’s major growth moves by mode: build, alliance, equity stake, joint venture or acquisition. What pattern appears?",
      "Classify the Anthropic relationship as modular, sequential or reciprocal synergy, and judge whether minority investment passes the Dyer, Kale and Singh test.",
      "Where has antitrust scrutiny pushed Amazon from buying towards partnering, and what does it lose?",
      "Pick one Amazon alliance: who learns faster, and what keeps the partner committed?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Firms choose acquisitions too often when an alliance would capture the same value with less risk. The right choice depends on the type of synergy, the nature of the resources, market uncertainty, competition for the resource and the firm’s collaboration capabilities.",
      readFor:
        "Extract the decision factors and their direction. Then apply them to two Amazon moves from the case, one acquisition and one alliance, and judge whether each passes the test.",
    },
  ],
  discussion: [
    "Amazon owns Whole Foods but only invests in Anthropic. Judged by synergy type and the nature of the resources, was each choice right?",
    "An alliance ends because one partner has learned what it needed: failure or success, and for whom?",
    "An alliance gives speed, an acquisition gives control. In a fast-moving AI market, which would you sacrifice, and why?",
    "When regulators block an acquisition, is an alliance a genuine substitute or a weaker version of the same deal?",
    "Which terms in a 50:50 joint venture would you negotiate hardest, expecting deadlock within three years?",
  ],
  pitfalls: [
    {
      trap: "Treating alliances as a cheap acquisition, then expecting the control and integration benefits of ownership.",
      better:
        "Choose an alliance for flexibility and shared risk, and design governance that delivers the coordination the relationship actually needs.",
    },
    {
      trap: "Spending months on deal terms and little on how the alliance will be run after signing.",
      better:
        "Plan post-formation management up front: named alliance managers, review cadence, escalation routes and agreed performance measures.",
    },
    {
      trap: "Ignoring how quickly each partner learns until the stronger learner exits.",
      better:
        "Map what each side can absorb, protect core know-how, build your own absorptive capacity and agree exit and buyout terms in advance.",
    },
  ],
  takeaways: [
    "An alliance must raise customer value, lower cost or buy a valuable option; otherwise it is coordination cost without return.",
    "Match the bond to the interdependence: contracts for modular work, stakes or joint ventures for sequential work, ownership for reciprocal work.",
    "People and know-how often lose value under acquisition, which favours a stake over a takeover.",
    "High uncertainty favours reversible commitments; intense competition for a scarce resource favours buying it.",
    "Alliance value is mostly made after signing, through partner fit, governance, trust and managed learning.",
  ],
  bridge: {
    from: "Session 16 examined mergers and acquisitions: their pattern, their mixed record and their motives. This session sets alliances and joint ventures beside acquisition as another way to obtain what a firm lacks.",
    to: "Session 18 takes these modes across borders, asking how globalisation shapes strategy and why alliances and joint ventures so often carry international entry.",
  },
} satisfies SessionGuide;
