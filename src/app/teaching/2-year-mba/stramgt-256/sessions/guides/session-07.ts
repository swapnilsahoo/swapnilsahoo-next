import type { SessionGuide } from "../sessionGuideTypes";

export const session07Guide = {
  number: "07",
  question:
    "When do a firm’s leadership and culture make its strategy executable, and when do they quietly defeat it?",
  summary:
    "Leaders choose strategy, but culture, the shared assumptions that govern behaviour when no one is watching, carries it out. This session examines how leaders set direction and align action, how culture shapes strategic choices, and how to test whether leadership, culture and strategy reinforce or undermine one another.",
  hook: "Leaders announce the strategy; culture decides whether it happens.",
  provocations: [
    "If Patagonia’s culture would outlast any chief executive, what is left for its leaders to decide?",
    "Can a culture be a source of advantage when any rival can read its values on the company website?",
  ],
  whyItMatters: [
    "Sessions 05 and 06 asked which resources create advantage and what stops rivals copying them. Culture is often the answer to the second question. Norms and shared beliefs are built over years, socially complex and hard to see from outside, so rivals can buy the same equipment yet fail to reproduce how a firm behaves.",
    "Culture also explains why sound strategies fail. A plan that asks people to act against what the organisation rewards will be reinterpreted, slowed or ignored. Leaders matter because they are the main lever on culture: what they fund, tolerate, punish and pay attention to. As a general manager you will need to read a culture before you bet a strategy on it.",
  ],
  objectives: [
    "Distinguish leadership from management, and explain how setting direction and aligning people differ from planning and organising.",
    "Diagnose an organisation’s culture from its artefacts, espoused values and underlying assumptions.",
    "Explain how culture makes some strategic choices cheap to execute and rules others out.",
    "Evaluate the consistency between leadership, culture and strategy, and judge when to adapt the strategy rather than the culture.",
  ],
  coreIdeas: [
    {
      title: "Leaders set direction; managers make it run",
      paragraphs: [
        "Kotter’s distinction is about function, not rank. Management copes with complexity through planning and budgeting, organising and staffing, and controlling and problem solving. Leadership copes with change by setting direction, aligning people behind it and motivating them past obstacles. One person can do both. The typical failure is a firm that is well managed but poorly led, efficient at executing yesterday’s plan.",
        "Alignment is the harder half: direction shapes action only if people at every level interpret ambiguous situations the same way. Hambrick and Mason’s upper echelons theory adds a warning. Executives read the environment through their own experience and values, so the direction they set reflects who they are. Collins’s Level 5 leaders, combining humility with professional will, aim ambition at the institution rather than the self.",
      ],
      inPractice:
        "After Satya Nadella became Microsoft’s chief executive, the firm’s direction shifted towards cloud services while he promoted a “growth mindset” culture of learning over knowing. Direction and culture moved together, which helped the shift hold.",
    },
    {
      title: "Culture is strategy that runs unsupervised",
      paragraphs: [
        "Culture is the set of shared, largely tacit assumptions about what matters and how things are done. Schein distinguishes visible artefacts, espoused values and the basic assumptions beneath them. Outsiders read the first two; the third governs behaviour when rules run out, which in a fast-moving business is most of the time. Culture also filters which options leaders even consider.",
        "Groysberg and colleagues map culture on two dimensions: how people interact, from independent to interdependent, and how they respond to change, from flexible to stable. Their eight styles, including results, learning, caring and order, each carry strengths and costs. No style is best in general. An order-and-safety culture suits a power utility and hobbles a start-up chasing a moving market.",
      ],
      inPractice:
        "At Wells Fargo the espoused value was serving customers, but sales targets and pressure taught staff that cross-selling counts mattered most. Employees opened accounts customers had not authorised. The operative assumption, not the stated value, drove behaviour.",
    },
    {
      title: "Test the fit before betting on the plan",
      paragraphs: [
        "Consistency has three links. Does the strategy require behaviours the culture already produces? Do leaders’ incentives, promotions and attention reinforce that culture? Will the culture stay valuable as the industry moves? A firm can pass the first two and fail the third, when a strong culture hardens into rigidity.",
        "When strategy and culture clash, the reflex that culture must change is often wrong. Culture changes slowly and expensively; strategy can sometimes be redesigned to use existing strengths. Where culture must change, leaders change it through repeated, costly actions rather than statements: who is hired and promoted, what is funded, and which violations are tolerated.",
      ],
      inPractice:
        "Patagonia’s founding family moved ownership to a purpose trust and a non-profit, so future leaders inherit governance built to resist drifting from the mission. Ownership was redesigned to keep leadership, culture and strategy consistent.",
    },
  ],
  framework: {
    title: "Leadership–Culture–Strategy Consistency Check",
    intro:
      "Use these tests to judge whether leadership and culture will carry a strategy or quietly defeat it.",
    columns: ["Link", "Diagnostic question", "Evidence to look for", "Warning sign"],
    rows: [
      [
        "Direction",
        "Is there a shared answer to where the firm is going and why?",
        "Staff at different levels describe the same priorities",
        "Each unit describes a different strategy",
      ],
      [
        "Alignment",
        "Do incentives and promotions reward the behaviour the strategy needs?",
        "Who gets promoted; what bonuses actually pay for",
        "Rewards target volume while the strategy claims quality",
      ],
      [
        "Culture fit",
        "Does the strategy demand behaviour the culture already produces?",
        "Stories, rituals and decisions made where rules are silent",
        "Plan needs risk-taking in a culture that punishes failure",
      ],
      [
        "Leader signals",
        "Do leaders’ actions match their stated values?",
        "Use of time, money and attention; violations tolerated",
        "High performers excused for breaching values",
      ],
      [
        "Future fit",
        "Will this culture still help as the industry changes?",
        "Response to recent shocks; speed of learning",
        "Past success cited as the reason not to adapt",
      ],
    ],
  },
  caseLens: {
    title: "Patagonia: “Earth Is Now Our Only Shareholder”",
    context: [
      "Patagonia, the outdoor apparel company founded by Yvon Chouinard, built its reputation on durable products, environmental activism and an informal, employee-friendly culture. It urges customers to repair rather than replace gear through its Worn Wear programme and once ran an advertisement telling shoppers not to buy its jacket. In 2022 the Chouinard family transferred ownership: voting shares to a trust charged with protecting the company’s values, and the remaining shares to a non-profit that directs profits not reinvested in the business towards the environmental crisis. The case asks whether purpose embedded this deeply is an asset, a constraint, or both.",
    ],
    prepare: [
      "Trace how the direction Patagonia’s leaders set shows up in specific choices about product, supply chain and marketing.",
      "Diagnose Patagonia’s culture through artefacts, espoused values and underlying assumptions. Where does it sit on Groysberg’s two dimensions?",
      "Which parts of Patagonia’s advantage depend on its culture, and could a well-funded rival copy them?",
      "Where do purpose and growth pull against each other, and how have Patagonia’s leaders resolved the tension?",
      "What does the ownership structure do that a mission statement cannot, and what flexibility does it cost future leaders?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Leadership and management are distinct, complementary systems. Management copes with complexity through planning, organising and control; leadership copes with change through setting direction, aligning people and motivating them. Many firms are over-managed and under-led.",
      readFor:
        "Extract the three contrasting pairs of processes. Use them to classify what Patagonia’s leaders did, and ask which actions a capable manager without leadership would have missed.",
    },
    {
      reading: 3,
      keyIdea:
        "Culture can be managed as a strategic lever if leaders diagnose it precisely. Two dimensions, how people interact and how they respond to change, define eight styles, each with benefits and costs; the right mix depends on strategy and context.",
      readFor:
        "Learn the two dimensions and eight styles. Place Patagonia and one firm you know on the map, then judge whether each culture fits its strategy and where the gaps lie.",
    },
  ],
  discussion: [
    "Is Patagonia’s culture a source of sustained advantage, or a cost it has chosen to bear for non-economic reasons?",
    "If Patagonia needed much faster growth to fund its mission, which cultural commitments would you protect and which would you trade away?",
    "For a mature firm, which is more dangerous, weak management or weak leadership, and how would you detect it early?",
    "When strategy and culture conflict, under what conditions should a new chief executive change the strategy rather than the culture?",
    "Does locking purpose into ownership protect the mission or reduce the firm’s ability to adapt when markets change?",
  ],
  pitfalls: [
    {
      trap: "Reading culture from the values statement on the website.",
      better:
        "Read it from behaviour: who gets promoted, what gets funded, and what happens to high performers who break the rules.",
    },
    {
      trap: "Assuming a strong culture is always a strategic asset.",
      better:
        "Ask whether it fits the strategy and the environment; strong cultures resist change and can harden into rigidity.",
    },
    {
      trap: "Treating leadership as charisma at the top.",
      better:
        "Judge leadership by whether direction is understood and acted on consistently across levels, not by the leader’s visibility.",
    },
  ],
  takeaways: [
    "Management copes with complexity; leadership copes with change, and firms need both.",
    "Culture is the set of shared assumptions that governs behaviour when rules and supervision run out.",
    "No culture is best in general; its value depends on fit with strategy and environment.",
    "Leaders shape culture through what they reward, fund, tolerate and model, not what they announce.",
    "Socially complex cultures are hard to imitate, which is why they can sustain advantage and why they resist change.",
  ],
  bridge: {
    from: "Session 06 asked how competitive advantage is created and sustained. Leadership and culture are among the hardest sources of advantage to imitate, and among the commonest reasons good strategies stall.",
    to: "Session 08 turns to formulation through cost leadership and differentiation. Each position demands a different culture, so today’s fit test limits which position a firm can credibly hold.",
  },
} satisfies SessionGuide;
