import type { SessionGuide } from "../sessionGuideTypes";

export const session12Guide = {
  number: "12",
  question:
    "Where should a firm’s advantage travel across borders, and how much should it standardise versus adapt?",
  summary:
    "Advantage built at home does not travel automatically: distance, measured along cultural, administrative, geographic and economic lines, erodes it. This session asks which advantages survive the crossing and how a multinational balances pressure for global integration against pressure for national responsiveness, using Amazon’s international expansion as the test.",
  hook: "Distance taxes every advantage that crosses a border.",
  provocations: [
    "If Amazon’s logistics, data and capital outclass rivals almost everywhere, why has it not won every large market it has entered?",
    "When a firm adapts its offer to every country, what is left of the advantage that justified going abroad?",
  ],
  whyItMatters: [
    "Most growth strategies eventually point abroad, and many foreign ventures disappoint. The usual cause is not a misjudged market size but an overestimate of how much home advantage survives the journey. Walmart’s retreats from Germany, the UK and Japan, and Amazon’s withdrawal from China’s domestic marketplace, show that scale and capability do not guarantee success across borders.",
    "Going global is a corporate scope decision, like vertical integration and diversification, and it must earn its cost. You need a way to price how distance erodes advantage, and a way to decide which activities to standardise worldwide and which to tailor locally. Errors are expensive in both directions: too little adaptation loses customers; too much loses scale.",
  ],
  objectives: [
    "Explain why an advantage must be firm-specific, transferable and larger than the liability of foreignness to pay off abroad.",
    "Apply the CAGE framework to adjust a market’s attractiveness for industry-specific distance.",
    "Distinguish international, multidomestic, global standardisation and transnational strategies by the pressures each fits.",
    "Evaluate a multinational’s use of adaptation, aggregation and arbitrage, and judge which to emphasise.",
  ],
  coreIdeas: [
    {
      title: "Which advantages survive the crossing",
      paragraphs: [
        "A firm goes abroad to exploit something it already has, or to acquire something it lacks. Exploitation works only when the advantage is firm-specific and transferable: a brand, a process, a technology platform, an operating routine. Location-bound assets, such as ties with regulators or knowledge of local tastes, stay at home. Before asking where to go, ask what you are carrying and whether it depends on the home context.",
        "Every entrant also pays a liability of foreignness: unfamiliar rules, thinner networks, suspicion from customers and governments. Local rivals do not pay it. Advantage abroad is therefore relative to local competitors, not to your home position. Porter’s (1990) diamond adds that demanding home customers, strong factor conditions, related industries and fierce domestic rivalry forge firms whose capabilities travel well.",
      ],
      inPractice:
        "Amazon’s fulfilment software, cloud infrastructure and operating routines transfer across borders. Its American seller relationships and customer habits do not. In India it had to build seller networks, accept cash on delivery and work with neighbourhood stores, rebuilding location-bound assets that local rivals already held.",
    },
    {
      title: "Distance is a cost, priced by industry",
      paragraphs: [
        "Country portfolio analysis ranks markets by size and growth, which makes large distant markets look irresistible. Ghemawat (2001) argues this ignores the cost of distance, which has four dimensions: cultural (language, religion, norms), administrative (colonial ties, trade agreements, regulation, political hostility), geographic (physical distance, borders, infrastructure) and economic (differences in incomes and in the cost and quality of resources).",
        "Distance matters unevenly. Cultural distance hurts products with strong language or identity content; geographic distance hurts heavy, fragile or perishable goods; administrative distance bites where governments treat an industry as strategic, such as retail, media, finance and telecoms; economic distance hurts models built on customers’ incomes. The useful question is never how far a country is, but how far it is for this industry.",
      ],
      inPractice:
        "For Amazon, India’s heaviest distance is administrative: under Indian FDI rules, foreign-owned e-commerce firms may run a marketplace for third-party sellers but may not sell their own inventory to consumers. That rule shaped Amazon India’s business model more than market size did.",
    },
    {
      title: "Integration versus national responsiveness",
      paragraphs: [
        "A multinational faces two pressures at once. Pressure for global integration comes from scale economies, converging customer needs, global customers and cost competition. Pressure for local responsiveness comes from differing tastes, distribution channels, regulation and host-government demands. Crossing them yields four strategies: international, multidomestic, global standardisation and transnational.",
        "None is best in general; each fits a pressure profile. The transnational strategy, associated with Bartlett and Ghoshal, standardises some activities and adapts others, and treats subsidiaries as sources of capability rather than outlets. It is also the hardest to run. The choice is made activity by activity: back-end operations may be integrated while the front-end offer is tailored.",
      ],
      inPractice:
        "IKEA standardises design, sourcing and its store concept worldwide, yet adapts room sets, product sizes and food to local homes and diets. McDonald’s in India drops beef from its menu while keeping its operating system intact. Both integrate where scale pays and adapt where customers notice.",
    },
    {
      title: "Adaptation, aggregation and arbitrage",
      paragraphs: [
        "Ghemawat (2007) reframes global strategy as managing differences across borders, with three ways to create value. Adaptation adjusts to differences to win local relevance. Aggregation overcomes differences by grouping countries or regions to capture scale. Arbitrage exploits differences, making or buying where something is cheaper or better and selling where it is valued.",
        "The three pull against each other. Adaptation adds variety and cost; aggregation demands standardisation; arbitrage separates activities across locations and strains coordination. Few firms excel at all three. The practical advice is to identify which matters most in your industry, emphasise one or two, and resist the urge to be equally good at everything.",
      ],
      inPractice:
        "Amazon aggregates through shared technology, cloud regions and fulfilment know-how; adapts through local-language interfaces, payment options and locally commissioned video; and arbitrages by helping sellers in one country reach buyers in another through its global selling programmes.",
    },
  ],
  framework: {
    title: "The integration–responsiveness grid",
    intro:
      "Match the multinational’s configuration to the pressures its industry exerts, deciding activity by activity rather than for the whole firm.",
    columns: ["Strategy", "Pressures it fits", "How it creates value", "Characteristic risk"],
    rows: [
      [
        "International",
        "Low integration, low responsiveness",
        "Exports home-developed products and know-how; headquarters keeps key decisions",
        "Treats foreign markets as add-ons and misses local shifts",
      ],
      [
        "Multidomestic",
        "Low integration, high responsiveness",
        "Autonomous country units tailor products, marketing and operations to local needs",
        "Duplicated activities, high cost and weak sharing across units",
      ],
      [
        "Global standardisation",
        "High integration, low responsiveness",
        "One standard offer at global scale, with activities placed in best-cost locations",
        "Ignores local tastes and regulation; exposed when needs diverge",
      ],
      [
        "Transnational",
        "High integration, high responsiveness",
        "Integrates the back end for scale, adapts the front end and shares learning across subsidiaries",
        "Complexity, slow decisions and costly coordination",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon built its advantage in the United States through fulfilment infrastructure, a third-party marketplace, Prime membership and an intense customer focus, then carried that model to Europe, Japan, India and beyond. Results have varied. It became a leading online retailer in several European markets and Japan, wound down its domestic marketplace in China, and in India competes with Walmart-owned Flipkart and Reliance’s retail businesses under rules that limit foreign-owned e-commerce. AWS, by contrast, sells a largely standard service worldwide.",
    ],
    prepare: [
      "List Amazon’s main sources of advantage and classify each as transferable across borders or location-bound.",
      "Profile India and one European market on all four CAGE dimensions for e-commerce. Which dimension dominates in each?",
      "Place Amazon’s retail business and AWS on the integration–responsiveness grid. Why might one company need two configurations?",
      "Find one example each of adaptation, aggregation and arbitrage at Amazon. Which A should it emphasise next, and why?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Country portfolio analysis overstates the appeal of distant markets. Cultural, administrative, geographic and economic distance raise the cost of doing business abroad, and each dimension matters more in some industries than in others.",
      readFor:
        "Extract the four CAGE dimensions and the industry sensitivities attached to each. Use them to adjust Amazon’s market rankings for distance and to explain where it has struggled.",
    },
    {
      reading: 3,
      keyIdea:
        "Global strategy is about managing differences across borders. Firms create value through adaptation, aggregation and arbitrage; because these conflict, most firms should emphasise one or two rather than all three.",
      readFor:
        "Note the tensions among the three As and the organisational demands of each. Map Amazon’s international moves onto them and judge whether its emphasis fits each business.",
    },
  ],
  discussion: [
    "AWS sells a largely standard service worldwide while Amazon’s retail arm adapts heavily; what does that difference reveal about the pressures each business faces?",
    "Should Amazon India match local rivals’ adaptation at the cost of global standards and returns, or protect its model and accept a smaller share? What do you give up either way?",
    "Was winding down China’s domestic marketplace a strategic failure or a disciplined response to distance?",
    "If administrative rules shape Amazon’s Indian model more than customer needs do, where does its competitive advantage in India actually come from?",
    "Walmart is far larger than IKEA, yet IKEA has crossed borders more successfully; what does that imply about scale as an advantage abroad?",
  ],
  pitfalls: [
    {
      trap: "Ranking foreign markets by GDP or population and entering the largest first.",
      better:
        "Discount market size by the CAGE distances that matter for your industry before comparing countries.",
    },
    {
      trap: "Assuming the transnational strategy is always best because it promises both scale and fit.",
      better:
        "Choose the configuration the industry’s pressures demand; transnational complexity pays only when both pressures are genuinely strong.",
    },
    {
      trap: "Deciding to standardise or adapt for the whole firm in one stroke.",
      better:
        "Decide activity by activity: integrate where scale and learning pay, adapt where customers, channels or regulators notice.",
    },
  ],
  takeaways: [
    "An advantage pays abroad only if it is firm-specific, transferable and larger than the liability of foreignness.",
    "Distance has four dimensions, and its cost depends on the industry, not on miles alone.",
    "Integration and responsiveness pressures determine which multinational configuration fits; none is best in general.",
    "Adaptation, aggregation and arbitrage create value from differences but conflict, so emphasise one or two.",
    "Configure activity by activity: one firm may need different global strategies for different businesses.",
  ],
  bridge: {
    from: "Session 11 asked how far the firm should extend along its industry value chain. Session 12 adds the next dimension of corporate scope, borders, judged by the same test of value added against cost.",
    to: "Session 13 turns to diversification: which product markets to enter and how that creates advantage. Entry modes and internationalisation in practice return in Sessions 17 and 18.",
  },
} satisfies SessionGuide;
