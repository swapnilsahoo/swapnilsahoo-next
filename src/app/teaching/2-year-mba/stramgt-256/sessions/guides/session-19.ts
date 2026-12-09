import type { SessionGuide } from "../sessionGuideTypes";

export const session19Guide = {
  number: "19",
  question:
    "When does a firm’s mastery of a difficult home market become an advantage abroad, and when a trap?",
  summary:
    "Emerging multinationals compete abroad carrying advantages built amid institutional voids and handicaps of origin, scale and reputation. This session tests when home-market capabilities transfer, when they must be bought, and how incumbents such as Amazon must change as local rivals and evolving industries rewrite the rules.",
  hook: "Advantage built in hard markets travels unevenly across borders.",
  provocations: [
    "If Amazon could not out-execute local rivals in China, why should an Indian firm expect to out-execute incumbents in Europe?",
    "Is an institutional void at home a weakness to escape or a training ground rivals cannot replicate?",
  ],
  whyItMatters: [
    "Many of the firms you will compete against, work for or advise over the next decade come from India, China, Indonesia, Brazil or Turkey. They grew up without deep capital markets, reliable logistics or trusted credit data, so they built substitutes. Those substitutes can be a real source of advantage, or an expensive habit that fails where institutions already work.",
    "The same logic runs in reverse. Western incumbents entering emerging markets often find that their scale advantages rest on institutions they took for granted. Amazon’s experience in China and India shows a global leader adjusting to rules, rivals and customers it did not design for. Judging which capabilities travel is a core implementation skill.",
  ],
  objectives: [
    "Explain why liabilities of foreignness and of origin weigh more heavily on emerging multinationals than on established Western rivals.",
    "Distinguish capabilities built to fill institutional voids from capabilities that transfer to markets with mature institutions.",
    "Apply Khanna and Palepu’s logic to judge which foreign markets an emerging multinational should enter first.",
    "Evaluate acquisition as a route to missing brands, technology and managerial capability, including its integration risks.",
    "Diagnose how industry evolution forced strategic change at Amazon in markets shaped by local rivals and regulation.",
  ],
  coreIdeas: [
    {
      title: "Industries evolve, so advantages need renewal",
      paragraphs: [
        "Every source of advantage belongs to a stage of industry evolution. Early e-commerce rewarded selection and convenience; maturity rewards logistics density, data and ecosystem lock-in; formats such as quick commerce reward proximity and speed. A firm that keeps optimising yesterday’s advantage after the basis of competition shifts is executing well on the wrong problem.",
        "Strategic change is therefore a recurring implementation task, not a one-off crisis response. Timing is the hard part: change too early and you cannibalise a profitable model; change too late and you cede the new basis of competition. International expansion compounds the problem, because one industry can sit at different stages in different countries.",
      ],
      inPractice:
        "Amazon moved from online bookselling to a third-party marketplace, Prime, its own logistics network and Amazon Web Services, which grew out of internal infrastructure. Each move changed what the firm competed on, not just how much it sold.",
    },
    {
      title: "The double liability of emerging multinationals",
      paragraphs: [
        "Any firm abroad bears a liability of foreignness, a concept associated with Srilata Zaheer: it lacks the local networks, knowledge and legitimacy that domestic rivals take for granted. Emerging multinationals carry a second burden. Customers, regulators and investors may discount them because of where they come from, assuming weaker quality, governance or staying power.",
        "They also tend to arrive later and smaller, often without global brands, proprietary technology or managers experienced in running dispersed operations. These are not fixed traits. They are gaps a strategy must close, by building, borrowing or buying the missing capability, and each route carries different costs and speeds.",
      ],
      inPractice:
        "Lenovo’s purchase of IBM’s personal computer business gave a Chinese firm an established brand, enterprise customers and international managers at once: a latecomer buying legitimacy it could not quickly build alone.",
    },
    {
      title: "Institutional voids as a home training ground",
      paragraphs: [
        "Khanna and Palepu describe institutional voids as the absence of intermediaries that make markets work: credit ratings, reliable distribution, talent certification, contract enforcement. Firms that survive in such markets learn to fill the gaps themselves, through owned distribution, in-house training, internal capital markets or practices that build customer trust.",
        "In “Emerging Giants” they argue that knowing how to operate amid voids can become the basis of advantage, at home against Western entrants and abroad in markets with similar gaps. The boundary condition matters: capabilities designed to substitute for missing institutions lose much of their value where those institutions already work well.",
      ],
      inPractice:
        "Cash on delivery, vernacular interfaces and networks of neighbourhood stores helped Indian commerce firms reach customers whom card-based, English-first models missed. Amazon had to adapt to the same conditions to compete in India.",
    },
    {
      title: "Routes abroad: similar markets, or buy the gap",
      paragraphs: [
        "Two routes recur. One is to enter markets whose institutions resemble home, where void-filling capabilities are worth most and incumbents are weaker. The other is to enter advanced markets through acquisition, buying brands, technology and distribution in order to learn. John Mathews describes latecomer multinationals that link with foreign firms precisely to learn from them.",
        "Each route has a predictable failure mode. Markets similar on paper may differ in politics, regulation and culture, so Ghemawat’s CAGE distance still applies. Acquisitions in advanced markets can overwhelm a smaller acquirer’s integration capacity. Many emerging acquirers have chosen light-touch integration, preserving local management while transferring knowledge selectively.",
      ],
      inPractice:
        "Tata Motors acquired Jaguar Land Rover and largely left British management to run it. Bharti Airtel’s move into African markets tested whether an operating model built for India would travel to countries with similar but not identical voids.",
    },
  ],
  framework: {
    title: "Will this capability travel?",
    intro:
      "Sort each capability an emerging multinational holds, and each gap it carries, by why it exists and where it keeps its value.",
    columns: ["Capability or gap", "Why it exists", "Where it keeps value", "Strategic response"],
    rows: [
      [
        "Void-filling distribution and payments",
        "Home markets lack reliable logistics, payment and credit intermediaries",
        "Markets with similar voids; little value in mature markets",
        "Lead expansion into institutionally similar markets",
      ],
      [
        "Frugal, low-cost product design",
        "Low-income customers demand acceptable quality at very low prices",
        "Price-sensitive segments everywhere, including value tiers in rich markets",
        "Export the cost model; strengthen quality and service signals",
      ],
      [
        "Weak global brand and origin discount",
        "Buyers infer quality from country of origin and track record",
        "Nowhere: it is a gap, not an asset",
        "Acquire established brands or build credibility through supplier roles",
      ],
      [
        "Technology and managerial gaps",
        "Late entry and little experience of running dispersed operations",
        "Nowhere: a gap to close",
        "Acquire, ally and learn; integrate lightly to keep talent",
      ],
      [
        "Navigating discretionary regulation",
        "Firms learned to operate amid unpredictable rules and political ties",
        "Similar regimes; may raise suspicion in rule-bound markets",
        "Invest in transparent governance before entering scrutinised markets",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon is the archetype of an advanced-economy incumbent whose advantages rest on scale, logistics, data and cloud infrastructure. Its international record is uneven. It closed its domestic marketplace in China, where local platforms dominated, and in India it competes under foreign investment rules that bar foreign-owned marketplaces from holding inventory sold to consumers. Rivals include Walmart-controlled Flipkart, Reliance’s retail and digital businesses, and quick-commerce firms promising delivery in minutes.",
      "Read the case from both sides. Ask what Amazon must change as its industry evolves, and what its difficulties reveal about the advantages local rivals hold at home.",
    ],
    prepare: [
      "List Amazon’s main sources of advantage and mark which depend on institutions that are weak or different in India.",
      "Identify how the basis of competition in Indian e-commerce has shifted and what that shift demands of Amazon.",
      "Map the capabilities Indian rivals built to fill institutional voids, and judge whether they would travel abroad.",
      "Recommend one strategic change for Amazon and state what it would give up.",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Firms from emerging markets can build globally competitive businesses by exploiting what they know about operating amid institutional voids at home, while overcoming the capital, talent and reputation constraints those voids impose.",
      readFor:
        "Extract how emerging giants turn void-related constraints into capabilities, then test which would transfer to markets Amazon’s rivals might enter and which would not.",
    },
  ],
  discussion: [
    "Which of Amazon’s advantages are truly global, and which depend on institutions present in the United States but weak in India?",
    "Should an Indian e-commerce leader expand first to Southeast Asia, Africa or Europe, and what would it trade away with each choice?",
    "Is the origin discount facing emerging multinationals lasting, or does it fade once performance is proven?",
    "When should an emerging acquirer integrate a Western acquisition fully, accepting talent loss in exchange for control?",
    "Does regulation favouring domestic firms create genuine emerging giants, or sheltered firms that cannot compete abroad?",
  ],
  pitfalls: [
    {
      trap: "Treating every capability built at home as an advantage that will travel to any foreign market.",
      better:
        "Ask whether the capability substitutes for a missing institution; if so, its value falls where that institution works.",
    },
    {
      trap: "Assuming an acquisition in an advanced market automatically transfers brand, technology and managerial skill.",
      better:
        "Specify the learning mechanism and integration approach that will move knowledge without destroying what was bought.",
    },
    {
      trap: "Reading Amazon’s difficulties in China or India as execution failures alone.",
      better:
        "Trace them to institutional, regulatory and competitive conditions that shifted the basis of advantage away from global scale.",
    },
  ],
  takeaways: [
    "Advantage belongs to a stage of industry evolution and a set of institutions; change either and it must be renewed.",
    "Emerging multinationals bear both the liability of foreignness and a discount based on their country of origin.",
    "Capabilities built to fill institutional voids travel best to markets with similar voids.",
    "Acquisitions can buy brands, technology and managers, but only deliberate integration turns them into learning.",
    "Global incumbents such as Amazon must adapt where local rivals understand the voids better.",
  ],
  bridge: {
    from: "Session 18 set out why firms globalise and how distance shapes where they go. Session 19 asks what changes when the firm comes from an emerging market, and how incumbents respond as industries evolve.",
    to: "Session 20 turns to artificial intelligence as it redesigns organisations, managerial work and entrepreneurial scaling: another force reshaping industries and testing which advantages last.",
  },
} satisfies SessionGuide;
