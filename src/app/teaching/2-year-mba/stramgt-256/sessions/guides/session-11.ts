import type { SessionGuide } from "../sessionGuideTypes";

export const session11Guide = {
  number: "11",
  question:
    "When should a firm own adjacent stages of its value chain rather than buy from, or sell through, the market?",
  summary:
    "Vertical integration trades the market’s discipline and flexibility for coordination, control and protection from holdup. This session builds the cost–benefit logic, separates traditional motives from contemporary ones, and tests both against Amazon’s moves into logistics, cloud infrastructure and chips.",
  hook: "Owning the next stage is a bet, not a default.",
  provocations: [
    "If a supplier can make your component more cheaply than you can, what could still justify making it yourself?",
    "Amazon built its own delivery network after relying on parcel carriers. Was that integration about cost, control or learning, and how would you tell?",
  ],
  whyItMatters: [
    "Almost every growth plan eventually raises a boundary question: build the warehouse or hire a logistics provider, design the chip or buy it, open stores or sell through distributors. These choices commit capital for years and are hard to reverse, so a wrong answer lingers long after the meeting that approved it.",
    "The decision is also easy to rationalise. Integration promises control and margin; outsourcing promises flexibility and focus. Both stories sound convincing in a board paper. This session gives you a disciplined way to ask which costs the market imposes, which costs ownership imposes, and which motive is genuinely at work.",
  ],
  objectives: [
    "Explain how backward and forward integration change a firm’s position along the industry value chain.",
    "Distinguish the benefits of integration from its costs and risks, relative to contracting through the market.",
    "Diagnose whether asset specificity and small-numbers bargaining make holdup a real threat in a value-chain relationship.",
    "Evaluate traditional and contemporary motives for integration, including learning and control of the customer interface.",
    "Judge when taper integration or strategic outsourcing beats full ownership.",
  ],
  coreIdeas: [
    {
      title: "Moving along the industry value chain",
      paragraphs: [
        "An industry value chain runs from raw materials through components, assembly and distribution to the final customer. A firm that takes over a stage closer to its inputs integrates backward; one that moves towards the end customer integrates forward. Degree matters as much as direction: a firm can own all of a stage, none of it, or part.",
        "Integration is not the same as size. A large firm may sit in one stage, while a modest firm may span several. The strategic question is which handoffs between stages you govern by authority rather than by price, and therefore which margins, information and risks you absorb.",
      ],
      inPractice:
        "Amazon integrated backward when it began designing its own server processors for AWS, and forward when it built delivery stations and its own last-mile network rather than relying solely on parcel carriers.",
    },
    {
      title: "Why markets fail: the holdup problem",
      paragraphs: [
        "Markets usually win. Specialist suppliers serve many buyers, gain scale and face competition that keeps them efficient. Coase asked why firms exist if markets work this well; Williamson’s answer was that some transactions are costly to govern by contract. When one party makes an investment valuable only inside a particular relationship, the other can renegotiate once it is sunk.",
        "That threat of holdup breeds underinvestment, defensive contracts and haggling. Integration removes the counterparty, so neither side can exploit the other’s sunk commitment. The traditional motives follow: protect relationship-specific assets, secure scarce inputs or channels, and coordinate tightly linked steps, as when integrated steel-making avoids reheating metal between stages. Market power and foreclosure are further motives, though they invite regulatory scrutiny.",
      ],
      inPractice:
        "A sugar mill and nearby cane growers are locked together: cane must be crushed soon after harvest, so neither side can easily switch partners. That mutual dependence is why such relationships are rarely left to spot markets.",
    },
    {
      title: "The costs and risks of owning a stage",
      paragraphs: [
        "Ownership replaces market prices with internal administration, and that has a bill. A captive supplier no longer competes for your business, so its costs and quality can drift. Fixed costs rise, turning a flexible expense into capacity that must be filled. When technology or demand shifts, the integrated firm is stuck with assets built for yesterday.",
        "Subtler risks follow. Integration can turn suppliers or customers into rivals who then hesitate to deal with you. It can attract antitrust attention. And running a stage with different economics, such as truck fleets inside a software-minded firm, stretches management attention, even when the extra margin looks attractive on paper.",
      ],
      inPractice:
        "Some retailers have reportedly been wary of hosting on AWS because Amazon competes with them in retail. The same breadth that gives Amazon scale creates a channel-conflict cost for businesses that serve outside customers.",
    },
    {
      title: "Contemporary motives and middle paths",
      paragraphs: [
        "Osegowitsch and Madhok challenged the forecast that outsourcing and networks would make integration obsolete. Contemporary motives go beyond guarding against holdup. Owning a stage can build capabilities a firm cannot buy, give it direct learning from customers and data, allow co-design of tightly interdependent components, and add resilience when supply chains prove fragile.",
        "These motives rarely require owning everything. Taper integration combines in-house production with outside suppliers, keeping a benchmark and a fallback. Strategic outsourcing hands off non-core stages while retaining the interfaces that matter. The boundary is a dial, not a switch, and its right setting changes as the industry evolves.",
      ],
      inPractice:
        "Apple designs its own processors yet relies on outside foundries such as TSMC to manufacture them. It owns the design capability that shapes product performance and buys the capital-intensive fabrication that a specialist runs at greater scale.",
    },
  ],
  framework: {
    title: "Own, Taper or Buy: A Boundary Test",
    intro:
      "Score each value-chain stage against these conditions; the weight of evidence, not any single row, should set the boundary.",
    columns: ["Condition", "Leans towards", "Mechanism"],
    rows: [
      [
        "Investments valuable only within one relationship",
        "Own, or commit long term",
        "Sunk specific assets invite holdup; ownership removes the counterparty’s incentive to renegotiate.",
      ],
      [
        "Few capable suppliers or channels",
        "Own or taper",
        "Small-numbers bargaining gives counterparties leverage and threatens supply security.",
      ],
      [
        "Tightly interdependent design across stages",
        "Own the design interface",
        "Contracting is slow when a change in one stage forces changes in another.",
      ],
      [
        "Supplier has scale you cannot match",
        "Buy",
        "A specialist serving many buyers spreads fixed costs further than captive production can.",
      ],
      [
        "Fast-changing technology or uncertain demand",
        "Buy or taper",
        "Ownership locks in assets and capacity; contracting preserves the option to switch.",
      ],
      [
        "Stage yields learning or customer insight central to advantage",
        "Own or taper",
        "Knowledge built in-house is hard to buy and hard for rivals to copy.",
      ],
      [
        "Integration would make you a rival to your customers",
        "Buy, or keep units at arm’s length",
        "Channel conflict and regulatory scrutiny can outweigh margin gains.",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon began as an online bookseller that depended on publishers, distributors and parcel carriers. Over time it moved into many adjacent stages: fulfilment centres, its own air and last-mile delivery capacity, cloud infrastructure that grew out of its internal computing needs, in-house chip design, consumer devices and physical grocery through Whole Foods. Each move had a different rationale, and not all have lasted: Amazon closed its physical bookstores. Treat these as separate boundary decisions rather than one story of expansion, and judge which ones a cost, holdup, capability or learning logic actually supports.",
    ],
    prepare: [
      "Map Amazon’s value chain and mark each stage as owned, tapered or bought, noting the direction of each move.",
      "For logistics, chips and grocery stores, identify the dominant motive: cost, holdup protection, capability, learning or control of the customer.",
      "Where has integration created costs or risks, such as fixed-cost exposure, channel conflict or regulatory attention?",
      "Which integration move would you reverse or scale back, and what evidence would persuade you?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Tests the popular forecast that outsourcing and networked organisation would make vertical integration obsolete. As the title signals, the authors conclude that integration is not dead; read closely for the evidence and reasons they give for its persistence.",
      readFor:
        "What evidence shows integration persisting? Which motives beyond holdup, such as learning or capability, do the authors credit? Which apply to Amazon, and do they justify full ownership or taper?",
    },
  ],
  discussion: [
    "Which of Amazon’s integration moves would a pure transaction-cost analysis fail to justify, and what explains them instead?",
    "Amazon’s logistics network serves its own retail and outside sellers. Does selling capacity externally strengthen or weaken the case for owning it?",
    "As strategy head of a mid-sized Indian consumer brand, would you build your own distribution or rely on distributors and marketplaces, and what would you give up either way?",
    "When does taper integration provide a useful benchmark, and when does it merely duplicate cost?",
    "Is control of customer data a legitimate motive for integration, or a convenient rationalisation for empire-building?",
  ],
  pitfalls: [
    {
      trap: "Integrating because the next stage earns a higher margin.",
      better:
        "Ask whether you can earn that margin better than incumbents; attractive stages draw entry and reward specialists’ capabilities.",
    },
    {
      trap: "Treating integration as all-or-nothing.",
      better:
        "Consider taper integration, long-term contracts and strategic outsourcing, which can capture much of the control with far less commitment.",
    },
    {
      trap: "Citing “control” or “synergy” without naming a mechanism.",
      better:
        "Specify the market failure or capability gap ownership fixes, and the cost it adds, before recommending a boundary change.",
    },
  ],
  takeaways: [
    "Vertical integration changes which handoffs a firm governs by authority rather than by price.",
    "Markets are the default because specialists gain scale and face competition; integration must overcome that advantage.",
    "Holdup over specific assets is the classic reason to integrate; capability building, learning and resilience are contemporary ones.",
    "Ownership brings fixed costs, weaker supplier discipline, inflexibility and possible conflict with customers who become rivals.",
    "Taper integration and strategic outsourcing make the boundary a dial that can be reset as the industry evolves.",
  ],
  bridge: {
    from: "Session 10 used transaction costs to explain why firms exist and how corporate strategy sets scope. This session applies that logic to one dimension: how far along the value chain to own.",
    to: "Session 12 turns to geographic scope, asking how a firm builds advantage across borders and balances global integration against national differentiation.",
  },
} satisfies SessionGuide;
