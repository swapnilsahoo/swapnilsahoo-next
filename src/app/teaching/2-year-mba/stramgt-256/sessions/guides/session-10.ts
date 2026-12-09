import type { SessionGuide } from "../sessionGuideTypes";

export const session10Guide = {
  number: "10",
  question:
    "When does owning several businesses under one corporate roof create more value than letting them stand alone?",
  summary:
    "Corporate strategy decides where a firm competes: which value-chain stages, which products and markets, which countries. This session tests the main justifications for scope, portfolio management, synergy and core competence, against the transaction-cost logic that explains why some activities belong inside the firm and others in the market.",
  hook: "Scope earns its place only when the parent adds value",
  provocations: [
    "If shareholders can diversify cheaply on their own, what can a corporate parent do for a business that investors cannot?",
    "Amazon runs a store, a cloud, an advertising business and clinics: is that one strategy or several, and how would you tell?",
  ],
  whyItMatters: [
    "Most large firms run several businesses, and much of the value they create or destroy is decided above the level of any single one. Choices to acquire, enter, integrate or exit commit capital for years and are hard to reverse. Porter’s 1987 study of large American diversifiers found that many acquisitions in unrelated fields were later divested: growth and value creation are not the same thing.",
    "You will face these choices as an adviser, investor or general manager. The discipline is easy to state and hard to practise: for every business, name the mechanism through which the parent makes it better off, and the cost of running it inside the firm rather than by contract.",
  ],
  objectives: [
    "Distinguish business-level from corporate-level strategy and describe the three dimensions of corporate scope.",
    "Explain the portfolio, synergy and core-competence approaches and the conditions each needs to create value.",
    "Apply Porter’s attractiveness, cost-of-entry and better-off tests to a proposed expansion.",
    "Diagnose when transaction costs favour making, buying or allying, using asset specificity, uncertainty and frequency.",
    "Evaluate whether Amazon’s scope reflects a coherent corporate logic or a collection of separate bets.",
  ],
  coreIdeas: [
    {
      title: "Corporate strategy decides where to compete",
      paragraphs: [
        "Business strategy asks how a firm wins in one market, through lower cost or differentiation. Corporate strategy asks where it should compete at all. Rothaermel frames the answer along three dimensions: how many stages of the industry value chain to own, what range of products and markets to serve, and which countries to enter.",
        "The three choices interact. Owning delivery capacity changes which products are economic to sell; entering a country may require logistics that local partners will not supply. Corporate choices must also reinforce the business-level position. A cost leader that diversifies into businesses needing heavy customisation can blur the advantage it depends on.",
      ],
      inPractice:
        "Amazon moved forward towards customers with lockers and Whole Foods, backward into its own devices, chips and cloud infrastructure, and outward across countries. It also chose exits, closing its physical bookstores and its domestic marketplace in China.",
    },
    {
      title: "Portfolio logic: the centre as investor",
      paragraphs: [
        "The portfolio approach treats the corporation as a set of independent businesses. The centre allocates capital, moving cash from mature units to those with growth prospects, often with tools such as the BCG growth-share matrix. A variant, restructuring, buys undermanaged firms, fixes them and sells or keeps them. Neither needs deep operating links between units.",
        "Porter’s critique is that this logic weakens as capital markets mature. Investors can diversify their own holdings far more cheaply than a firm can buy whole companies at a control premium. Portfolio management can still add value where external capital markets are thin or managerial talent scarce, a condition Session 14 examines through business groups.",
      ],
      inPractice:
        "A conglomerate that buys a profitable cement firm and a struggling software firm, then funds one from the other, creates value only if it allocates capital better than banks and investors would.",
    },
    {
      title: "Synergy and core competence: making units better off",
      paragraphs: [
        "The synergy approach holds that businesses are worth more together because they share something. Porter separates transferring skills, where know-how moves between units with similar value chains, from sharing activities such as a sales force, distribution network or plant. Both rest on economies of scope, and both carry costs of coordination, compromise and lost focus.",
        "Prahalad and Hamel moved the unit of analysis from businesses to capabilities. A core competence is collective learning that opens access to several markets, adds to customer value and is hard to imitate. The portfolio becomes a set of end products grown from shared roots, and the danger is outsourcing the competence itself.",
        "Porter’s three tests discipline every claim. Is the industry structurally attractive, or can it be made so? Will the cost of entry consume the future profits? Will the new unit gain advantage from its link with the corporation, or the corporation from the unit? A move that fails any test destroys value.",
      ],
      inPractice:
        "AWS grew from infrastructure Amazon built to run its own retail operations; selling it to others turned an internal capability into a business. Advertising draws on shopper traffic from the marketplace. Each link names a shared activity or transferred skill, which the better-off test demands.",
    },
    {
      title: "Transaction costs set the boundary of the firm",
      paragraphs: [
        "Coase asked why firms exist if markets allocate resources well. His answer: using the market costs something, in searching, negotiating, writing and enforcing contracts. A firm grows while organising a transaction internally is cheaper than contracting for it, and stops when bureaucracy, weaker incentives and overloaded managers cost more than they save.",
        "Williamson specified when market costs rise. Asset specificity, investment worth less outside one relationship, invites hold-up. Uncertainty and bounded rationality make complete contracts impossible, and opportunism means some partners exploit the gaps. Frequent, specific and uncertain transactions favour hierarchy; standardised ones favour the market. Alliances and long-term contracts sit between the two.",
      ],
      inPractice:
        "A firm needing a commodity input buys it. A firm whose service depends on chips designed around its own software risks hold-up and leakage if one supplier controls them; that pressure helps explain why large cloud providers, Amazon among them, design some chips in-house.",
    },
  ],
  framework: {
    title: "Testing the logic of corporate scope",
    intro:
      "For each business in a portfolio, name its justifying logic, check the condition and look for the warning sign.",
    columns: ["Logic", "How the parent adds value", "Condition that must hold", "Warning sign"],
    rows: [
      [
        "Portfolio management and restructuring",
        "Allocates capital, disciplines managers or turns around undervalued firms",
        "Parent outperforms external capital and talent markets",
        "Premiums paid for units with no operating link",
      ],
      [
        "Skill transfer",
        "Moves proprietary know-how between units with similar value chains",
        "Skill matters to advantage and genuinely transfers",
        "Synergy claimed with no named skill or receiving unit",
      ],
      [
        "Activity sharing",
        "Units share sales, logistics, technology or brand",
        "Shared activity is significant and outweighs coordination costs",
        "Compromises that serve no unit well",
      ],
      [
        "Core competence",
        "Grows several end products from a common capability",
        "Competence reaches several markets and resists imitation",
        "Outsourcing the capability behind future products",
      ],
      [
        "Transaction-cost boundary",
        "Internalises exchanges where contracting invites hold-up",
        "High asset specificity, uncertainty and frequency",
        "Owning inputs a competitive market supplies well",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon began as an online bookseller and now spans retail, a third-party marketplace, logistics, cloud computing through AWS, advertising, devices, media, grocery through Whole Foods, healthcare and satellite internet. Its leaders have long described a flywheel: lower prices and wider selection attract customers, who attract sellers, whose volume adds scale and lowers costs again.",
      "The corporate question is whether this breadth reflects one logic or several. Some units plainly share activities with retail; others look like separate bets funded by strong cash flows. Decide which is which.",
    ],
    prepare: [
      "Map each major Amazon business to the three dimensions of scope: which moves are vertical, horizontal or geographic?",
      "For AWS, advertising, Whole Foods and healthcare, name the shared activity, transferred skill or core competence, then apply the better-off test.",
      "Which activities could Amazon buy from the market, and why has it chosen to make them? Use asset specificity and hold-up.",
      "Do mature cash flows funding long-horizon bets make part of Amazon a portfolio-management play, and does that create value?",
      "Pick one business Amazon should exit and defend the choice with Porter’s three tests.",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Diversification creates shareholder value only if it passes three tests: attractiveness, cost of entry and better-off. Of four concepts of corporate strategy, portfolio management and restructuring depend on narrow conditions, while transferring skills and sharing activities offer more durable value.",
      readFor:
        "Extract the three tests and the four concepts with the conditions each needs. Use them to score each Amazon business and to challenge any synergy claim that names no specific mechanism.",
    },
  ],
  discussion: [
    "Which Amazon businesses would be weaker as stand-alone firms, and which would barely notice?",
    "Would you keep healthcare inside Amazon or pursue it through partnerships, given its transaction-cost profile?",
    "Shared logistics lowers cost but forces compromise: when does shared infrastructure blunt the focus each business needs?",
    "Porter wrote before digital platforms: do data and network effects create forms of relatedness his four concepts miss?",
    "Why might portfolio logic still create value for an Indian business group when it destroys value for an American conglomerate?",
  ],
  pitfalls: [
    {
      trap: "Treating growth in revenue or scope as evidence of value creation.",
      better:
        "Ask whether each business earns more inside the corporation than alone, net of entry and coordination costs.",
    },
    {
      trap: "Claiming “synergy” without naming the activity shared or the skill transferred.",
      better:
        "Specify the mechanism, the receiving unit and the cost it lowers or the differentiation it adds.",
    },
    {
      trap: "Assuming the firm should make everything important and buy everything else.",
      better:
        "Decide by transaction characteristics, asset specificity, uncertainty and frequency, and consider alliances that manage hold-up more cheaply.",
    },
  ],
  takeaways: [
    "Corporate strategy decides where a firm competes: along the value chain, across products and markets, and across countries.",
    "Portfolio management adds value only where the parent allocates capital or talent better than external markets.",
    "Synergy and core competence are real only when you can name the shared activity, transferred skill or common capability.",
    "Firms internalise activities when contracting costs, driven by asset specificity and uncertainty, exceed the costs of hierarchy.",
    "Every business in a portfolio should pass Porter’s three tests.",
  ],
  bridge: {
    from: "Sessions 08 and 09 asked how a business wins through cost, differentiation and innovation. Session 10 asks where the firm should compete.",
    to: "Session 11 applies transaction-cost logic to one dimension of scope, vertical integration, weighing its benefits, costs and risks along the industry value chain.",
  },
} satisfies SessionGuide;
