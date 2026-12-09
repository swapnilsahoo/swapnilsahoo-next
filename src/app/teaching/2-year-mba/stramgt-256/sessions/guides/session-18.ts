import type { SessionGuide } from "../sessionGuideTypes";

export const session18Guide = {
  number: "18",
  question:
    "When does crossing a border create more value than being foreign costs, and how should a firm cross?",
  summary:
    "Going global pays only when a firm’s advantage travels further than the distance it must cross. This session builds the foundational concepts: why firms internationalise, how distance and pressure for local responsiveness shape the choice, and why home-country conditions decide which advantages are worth exporting.",
  hook: "Size abroad is not the same as advantage abroad",
  provocations: [
    "If Amazon could out-execute almost any retailer at home, why would superior logistics not be enough to win every market it enters?",
    "Is a country’s demanding, crowded home market a handicap for its firms or the very source of their global advantage?",
  ],
  whyItMatters: [
    "Many of the costliest strategic mistakes are international ones. Firms that dominate at home export a model that depends on conditions they never noticed: payment habits, regulation, supplier networks, the way customers search and trust. Abroad those conditions disappear, and a strong local rival with an inferior product can win.",
    "For a general manager, the international decision is rarely “go global or not”. It is which markets, in what sequence, with how much adaptation and through which vehicle. Getting those four choices right separates firms that compound their advantage across borders from those that buy revenue and lose returns.",
  ],
  objectives: [
    "Explain globalisation, the multinational enterprise and foreign direct investment, and why firms accept the liability of foreignness.",
    "Diagnose the cultural, administrative, geographic and economic distance between a home market and a target market using CAGE.",
    "Distinguish the four international strategies by their pressures for cost reduction and local responsiveness.",
    "Apply Porter’s diamond to judge whether a firm’s advantage is rooted in its home base and portable abroad.",
    "Evaluate Amazon’s international choices and recommend where and how it should commit next.",
  ],
  coreIdeas: [
    {
      title: "Why cross a border at all",
      paragraphs: [
        "Globalisation is the deepening integration of markets for goods, capital, talent and ideas. A multinational enterprise deploys resources in at least two countries; foreign direct investment is the decision to place value-chain activities abroad rather than simply sell there. Each step deeper commits more capital and exposes the firm to more local risk.",
        "Firms go abroad to reach new demand, gain scale, access cheaper or better inputs, and learn from demanding markets. Against that sits the liability of foreignness: unfamiliar rules, weaker networks and customers who trust local brands. Internationalisation makes sense only when the advantage carried abroad outweighs that liability, net of the cost of carrying it.",
      ],
      inPractice:
        "Walmart entered Germany in 1997 by buying local chains and withdrew in 2006. Practices that worked at home, such as greeters and a scripted service style, sat poorly with German shoppers and staff, and it never matched Aldi’s costs. Its domestic advantage did not outweigh the liability of foreignness.",
    },
    {
      title: "Distance decides where advantage travels",
      paragraphs: [
        "Maps mislead. Ghemawat’s CAGE framework (2001) treats distance as cultural, administrative, geographic and economic. Two countries can be close on a map yet far apart in language, legal system, political ties or income, and each dimension matters differently by industry, so the same pair of countries can be near for one business and remote for another.",
        "Software and professional services are sensitive to cultural and administrative distance but barely to geography. Heavy, perishable or low-value goods are the reverse. The analytical discipline is to ask which dimension of distance erodes your specific source of value, then rank markets on that, not on market size alone.",
      ],
      inPractice:
        "Indian IT services firms grew large in the United States despite the physical gap: a shared business language, compatible contract law and a strong pull from economic distance in wages made the geographic dimension almost irrelevant.",
    },
    {
      title: "Integration versus local responsiveness",
      paragraphs: [
        "Every multinational faces two opposing pulls. Pressure for global integration, driven mainly by cost, rewards standardised products, global scale and concentrated activities. Pressure for local responsiveness rewards adapting products, channels and pricing to each market’s tastes, rules and infrastructure. The integration–responsiveness framework places firms on these two axes and asks which pull is stronger in the industry.",
        "The result is four generic strategies: international (low on both), multidomestic (high responsiveness), global standardisation (high integration pressure) and transnational (high on both). The transnational ideal is attractive and hard: it asks the organisation to standardise what scales and localise what customers notice, and to know the difference before rivals do.",
      ],
      inPractice:
        "Hindustan Unilever sells shampoo in single-use sachets sized to daily budgets, while Unilever shares research, procurement and global brands such as Dove across countries. Standardise the engine; localise the interface.",
    },
    {
      title: "The home base as the root of advantage",
      paragraphs: [
        "Porter’s diamond (1990) asks why firms from particular nations lead particular industries. Four conditions interact: factor conditions, demand conditions, related and supporting industries, and firm strategy, structure and rivalry. Advantage comes from pressure to innovate and upgrade, not from abundance; a comfortable home market tends to produce complacent firms rather than global champions.",
        "Demanding buyers and fierce domestic rivals force upgrading that later becomes an export advantage. The strategic implication runs both ways: know which parts of your advantage depend on your home cluster, and expect them to weaken when you move away from it, especially against a rival whose own diamond fits local demand.",
      ],
      inPractice:
        "Amazon’s logistics and cloud capabilities were forged by demanding American consumers, deep capital markets and dense technology talent. Abroad, the question is which of those conditions it can replicate and which it cannot.",
    },
  ],
  framework: {
    title: "The integration–responsiveness grid",
    intro:
      "Place the firm by the two pressures it faces, then test whether its structure and activities match that position.",
    columns: ["Strategy", "Pressure profile", "Where value is created", "Typical risk"],
    rows: [
      [
        "International",
        "Low integration, low responsiveness",
        "Home-built innovation exported with minor changes",
        "Misreading local needs once rivals adapt",
      ],
      [
        "Multidomestic",
        "Low integration, high responsiveness",
        "Country units adapt products and channels freely",
        "Duplicated costs and weak scale economies",
      ],
      [
        "Global standardisation",
        "High integration, low responsiveness",
        "Scale, concentrated activities and a common product",
        "Losing customers who expect local fit",
      ],
      [
        "Transnational",
        "High integration, high responsiveness",
        "Global scale in the core, local fit at the edge",
        "Organisational complexity and blurred accountability",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon is the reference case of a platform that built overwhelming advantage at home and then tested how far it travels. Its international record is mixed in widely reported ways: it scaled a marketplace in India against Flipkart and Reliance, retreated from China’s domestic marketplace while keeping cross-border selling, and built a global cloud business through AWS regions.",
      "Read the case as a portfolio of internationalisation bets. Each market and each business line faces different distances and different pressures for local responsiveness.",
    ],
    prepare: [
      "Separate Amazon’s retail, marketplace and cloud businesses: where does each sit on the integration–responsiveness grid, and why?",
      "Score two of Amazon’s markets on the four CAGE dimensions. Which dimension did most damage?",
      "Which elements of Amazon’s advantage are rooted in its US home base, and which can be built anywhere?",
      "Where should Amazon commit its next international investment, and through what entry mode?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "National prosperity is created, not inherited. Firms gain advantage when their home environment pressures them to innovate, through demanding buyers, strong local suppliers, specialised factors and intense domestic rivalry, which together form the diamond.",
      readFor:
        "Map each corner of the diamond for Amazon’s home base. Then ask which corners Amazon can carry abroad and which a local rival enjoys in its own market.",
    },
  ],
  discussion: [
    "Should Amazon accept lower returns in India to build long-term scale, or concentrate capital where its advantage is already proven?",
    "Is Amazon’s retreat from China’s domestic marketplace evidence of strategic failure or disciplined capital allocation?",
    "AWS seems close to global standardisation while retail needs local fit. Can one organisation run both logics well?",
    "Which CAGE dimension matters most for a digital platform, and has technology made any dimension irrelevant?",
    "If home-country conditions create advantage, should a multinational relocate its innovation centres to tougher foreign clusters?",
  ],
  pitfalls: [
    {
      trap: "Ranking foreign markets by size or growth alone.",
      better:
        "Weight attractiveness by distance on the CAGE dimensions that erode your specific source of value.",
    },
    {
      trap: "Assuming the home playbook transfers because it works at home.",
      better:
        "Identify which home-base conditions your advantage depends on and test whether each exists in the target market.",
    },
    {
      trap: "Choosing transnational strategy by default because it sounds best of both worlds.",
      better:
        "Choose the grid position your pressures demand, and invest in the organisational capability it requires.",
    },
  ],
  takeaways: [
    "International expansion creates value only when a portable advantage outweighs the liability of foreignness.",
    "Distance is cultural, administrative, geographic and economic, and its weight depends on the industry.",
    "Cost and local-responsiveness pressures together determine which of four international strategies fits.",
    "Porter’s diamond explains why advantage is rooted at home and why some of it does not travel.",
    "Regulation can shape not only whether a firm enters but the business model it is allowed to run.",
  ],
  bridge: {
    from: "Session 17 treated joint ventures and alliances as implementation vehicles. Here those vehicles meet the cross-border question: where to compete abroad, how much to adapt, and what advantage to carry.",
    to: "Session 19 turns the lens around: emerging-market multinationals carry advantages built amid weak institutions at home but often lack brands, technology and legitimacy abroad, and their rise forces incumbents to change as industries evolve.",
  },
} satisfies SessionGuide;
