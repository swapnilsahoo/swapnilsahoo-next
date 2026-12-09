import type { SessionGuide } from "../sessionGuideTypes";

export const session08Guide = {
  number: "08",
  question:
    "Should a firm win by raising customers’ willingness to pay or by lowering its costs, and how broadly?",
  summary:
    "Competitive advantage is a wider gap between what customers will pay and what it costs to serve them than rivals achieve. This session examines how cost leadership, differentiation and focus each open that gap, what each demands of the activity system, and when a firm ends up stuck in the middle.",
  hook: "Profit lives in the gap between value and cost.",
  provocations: [
    "If one firm sells water at a quarter of another’s price and both earn healthy profits, what exactly is each firm good at?",
    "Nvidia charges premium prices for chips another firm manufactures; if not the silicon itself, what are its customers actually paying for?",
  ],
  whyItMatters: [
    "Sessions 05–07 asked what a firm has and how its leaders align it. Business-level strategy is the choice of how to use those assets in a market, and its logic is economic: a firm earns above-average returns only when the gap between customers’ willingness to pay and its costs exceeds the gap its rivals achieve.",
    "Most failed positions fail through incoherence rather than lack of effort: a premium brand cutting service to hit a cost target, or a low-cost operator adding frills it cannot afford. This session teaches you to read a position as a set of reinforcing activities, and to test whether rivals can close the gap.",
  ],
  objectives: [
    "Explain competitive advantage as the gap between willingness to pay and cost, and why price only divides that gap.",
    "Distinguish cost leadership, differentiation and focus by the economic lever each pulls and the competitive scope each targets.",
    "Diagnose the cost drivers and value drivers that sustain a position, and test whether rivals can copy them.",
    "Evaluate when a firm is stuck in the middle and when value innovation genuinely breaks the trade-off.",
    "Apply generic strategy logic and platform economics to judge the durability of Nvidia’s position in AI computing.",
  ],
  coreIdeas: [
    {
      title: "Advantage is a wider value–cost wedge",
      paragraphs: [
        "Start with what must be true. A customer buys only if perceived value (V) exceeds price (P); a firm survives only if price exceeds cost (C). Value created is V minus C, and price merely divides it between customer surplus and firm margin. A firm has a competitive advantage when its V minus C exceeds its rivals’, because only then can it offer a better deal and still earn more.",
        "Porter’s generic strategies follow from this equation. Differentiation raises V while holding C near rivals’, supporting a premium price. Cost leadership holds V near rivals’ while driving C lower. Scope adds a second choice: serve the broad market or a narrow segment. Because value and cost usually move together, a position earns advantage when the firm performs different activities from rivals, or similar ones differently.",
      ],
      inPractice:
        "Two bottled-water firms can both prosper at very different prices. One wins through a cheap source near its market and lean distribution; the other through a brand that lifts willingness to pay far above its added cost.",
    },
    {
      title: "Cost leadership is a system, not a cut",
      paragraphs: [
        "Cost leadership means the lowest unit cost at acceptable value, not the lowest price. Its drivers are structural: scale economies that spread fixed cost, learning from accumulated volume, cheaper inputs, and process designs that remove whole categories of expense. One-off savings get copied quickly; drivers embedded in scale, design and routine do not.",
        "Value still matters. If V falls too far below rivals’, the discount needed to sell swallows the cost advantage. In return, low cost defends against Porter’s five forces: the firm survives price wars, absorbs supplier increases and deters entrants without scale. Its risks are technological change that resets the cost curve, imitation by equally large rivals and a value gap that widens unnoticed.",
      ],
      inPractice:
        "IndiGo built its position in Indian aviation on a single aircraft family, quick turnarounds and high aircraft utilisation. Each choice lowers cost per seat. Rivals could match its fares; copying the whole system was far harder.",
    },
    {
      title: "Differentiation and focus raise willingness to pay",
      paragraphs: [
        "Differentiation succeeds when customers value something rivals cannot easily supply and the added value exceeds the added cost. Drivers include features, service, complements and brand. The test is economic: a feature that costs more than customers will pay for destroys value, however admired. Strong drivers rest on accumulated capabilities and complements, which is why they resist imitation.",
        "Differentiation defends differently: loyal buyers are less price-sensitive and entrants must overcome brand and switching costs. Its risks are a premium that outruns value and imitation that erodes uniqueness. Focus applies either logic to a narrow segment broad players serve poorly. It fails when the segment shrinks, when broad rivals move in, or when the focuser expands and loses its fit.",
      ],
      inPractice:
        "Tesla entered with focused differentiation, selling expensive electric cars to buyers willing to pay a premium, while General Motors covered the broad market from Chevrolet to Cadillac. Tesla’s later mass-market models changed both its scope and its cost demands.",
    },
    {
      title: "Stuck in the middle, or beyond the trade-off",
      paragraphs: [
        "Porter warned that a firm trying to be both cheap and special risks being neither: costlier than the cost leader and less valued than the differentiator. The usual cause is drift, not design, as features get added to win one segment and service is cut to hit a cost target, until activities no longer reinforce anything.",
        "Some firms raise V and lower C together. Rothaermel calls this an integration strategy; Kim and Mauborgne call it value innovation, the core of blue ocean strategy. It usually works by eliminating what the industry over-serves and spending the savings on what customers newly value. Treat it as a demanding exception that requires redesigning the whole activity system.",
      ],
      inPractice:
        "Zara keeps value high through freshness, moving new designs to stores quickly, and keeps cost low by producing small batches that cut unsold stock and markdowns. Speed serves both levers, so rivals cannot copy it piecemeal.",
    },
  ],
  framework: {
    title: "Generic strategy diagnostic",
    intro:
      "Use this table to name a firm’s position, check that its activities fit the lever it pulls, and anticipate where the position is weakest.",
    columns: ["Position", "Economic lever", "Activities that must fit", "Main risk"],
    rows: [
      [
        "Cost leadership (broad)",
        "Lower C while holding V near parity",
        "Scale, standardisation, learning, tight cost control, lean overhead",
        "Value gap widens, or new technology resets the cost curve",
      ],
      [
        "Differentiation (broad)",
        "Raise V by more than the added C",
        "R&D, brand, service, complements, quality control",
        "Premium outruns value; imitation erodes uniqueness",
      ],
      [
        "Focused cost leadership",
        "Lowest C for a narrow segment’s needs",
        "Strip out features the segment does not value",
        "Segment shrinks, or a broad cost leader targets it",
      ],
      [
        "Focused differentiation",
        "Highest V for a niche’s specific needs",
        "Deep tailoring, specialist capabilities, close customer contact",
        "Niche too small; broad rivals imitate the tailoring",
      ],
      [
        "Integration (value innovation)",
        "Raise V and lower C together",
        "Eliminate over-served factors; reinvest in newly valued ones",
        "Activities conflict and the firm ends up stuck in the middle",
      ],
    ],
  },
  caseLens: {
    title: "Nvidia, Inc. in 2024 and the Future of AI",
    context: [
      "Nvidia began as a designer of graphics processors for gaming and became the leading supplier of chips for training and running AI models. It is fabless: TSMC manufactures its most advanced chips. Its position rests on more than silicon. The CUDA software platform, launched long before the AI boom, gave developers tools and libraries built around Nvidia hardware, and the firm now sells networking and complete data-centre systems. In 2024 demand outran supply and prices stayed high, while AMD, Intel and cloud providers designing their own chips pressed from several sides.",
    ],
    prepare: [
      "Classify Nvidia’s generic strategy. Which drivers raise customers’ willingness to pay, and which raise its costs?",
      "Map CUDA as a two-sided platform. Who sits on each side, and which side has been subsidised?",
      "Use the five forces to explain how differentiation protects Nvidia’s margins, and where that protection is weakest.",
      "Assess whether cloud providers’ custom chips threaten Nvidia through lower cost, a narrower value proposition or reduced dependence on one supplier.",
      "Recommend one move that would widen Nvidia’s value–cost wedge over the next five years, and name its trade-off.",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Platforms serving two user groups must price for cross-side network effects: subsidise the side whose participation attracts the other, charge the side that values access most, and anticipate winner-take-all dynamics and envelopment by adjacent platforms.",
      readFor:
        "Identify the subsidy side and money side in Nvidia’s ecosystem, then judge whether CUDA’s network effects make Nvidia’s differentiation self-reinforcing or vulnerable to a rival platform that bundles it.",
    },
  ],
  discussion: [
    "Is Nvidia a differentiator, a cost leader per unit of computing work, or both, and what evidence would settle it?",
    "If a cloud provider’s in-house chip performs worse but costs far less, under what conditions should its customers switch?",
    "Should Nvidia keep CUDA tied to its own hardware to protect differentiation, or open it to grow the market at the risk of helping rivals?",
    "Which Indian firm is stuck in the middle today, and which single change would move it to a coherent position?",
    "Can a cost leader’s advantage last when its main driver is scale that any well-funded entrant can buy?",
  ],
  pitfalls: [
    {
      trap: "Equating cost leadership with charging the lowest price.",
      better:
        "Judge it by unit cost relative to rivals at comparable value; a cost leader may price at parity and keep the margin.",
    },
    {
      trap: "Treating any feature customers praise as a source of differentiation advantage.",
      better:
        "Ask whether added willingness to pay exceeds added cost, and whether rivals can copy the feature quickly.",
    },
    {
      trap: "Calling any firm with decent value and decent prices “stuck in the middle”.",
      better:
        "Compare its value–cost wedge with rivals’. Coherent integration exists; the test is whether its activities reinforce or conflict.",
    },
  ],
  takeaways: [
    "Competitive advantage is a wider gap between willingness to pay and cost than rivals achieve; price only divides that gap.",
    "Cost leadership rests on structural drivers such as scale, learning and process design, while holding value near parity.",
    "Differentiation pays only when added value exceeds added cost and rests on capabilities or complements rivals cannot quickly copy.",
    "Focus applies either logic to a segment broad rivals underserve, and fails when that segment shrinks or attracts them.",
    "Positions erode through drift; coherent activity systems, not single decisions, make them hard to imitate.",
  ],
  bridge: {
    from: "Session 07 showed how leadership and culture align an organisation behind its direction. That alignment now needs a target: a business-level position built on lower cost, higher value or a coherent combination.",
    to: "Session 09 examines how technology and innovation reset value and cost curves, creating new positions and undermining established ones, a question Nvidia’s rise already raises.",
  },
} satisfies SessionGuide;
