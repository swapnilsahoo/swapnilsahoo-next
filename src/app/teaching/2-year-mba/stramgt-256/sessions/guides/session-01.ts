import type { SessionGuide } from "../sessionGuideTypes";

export const session01Guide = {
  number: "01",
  question:
    "What turns a firm’s many decisions into a strategy, and is that strategy designed in advance or learned in action?",
  summary:
    "Strategy is an integrated set of choices about where and how to compete, made defensible by trade-offs and fit rather than by good decisions taken one at a time. Using Tesla, the session tests Porter’s view of strategy as deliberate positioning against Mintzberg’s view of strategy as crafted through action.",
  hook: "Good decisions, taken one at a time, do not make a strategy.",
  provocations: [
    "If rivals can copy your best practices within a few years, what is left that a competitor cannot simply buy or imitate?",
    "Tesla published a master plan early and then improvised for years; was its success designed, learned or survived, and how would you tell?",
  ],
  whyItMatters: [
    "Much of what managers call strategy is something else: a goal, a budget, a list of initiatives or a promise to work harder. The confusion is costly. Firms that mistake efficiency for strategy converge on the same position as their rivals, and firms that mistake a plan for a strategy keep defending it after the evidence has turned.",
    "This session gives you two tests you will use for the rest of the course. Does a choice involve a trade-off that a rival could not copy without giving something up? And is the strategy you see the one that was intended, or a pattern that emerged and was named later? Tesla, whose history is often told as one visionary plan, is a demanding place to apply both.",
  ],
  objectives: [
    "Explain why operational effectiveness is necessary but not sufficient for superior long-run performance.",
    "Distinguish a strategic position from a collection of good practices using the tests of trade-offs and fit.",
    "Diagnose which parts of Tesla’s realised strategy were deliberate and which emerged from action and learning.",
    "Judge when a firm should commit to a designed position and when it should leave room for emergence.",
  ],
  coreIdeas: [
    {
      title: "Strategy means choosing to be different",
      paragraphs: [
        "Porter (1996) separates operational effectiveness, performing similar activities better than rivals, from strategy, performing different activities or similar activities in different ways. Efficiency matters, but best practices diffuse through consultants, suppliers and benchmarking. When a whole industry improves together, relative positions barely move, competition converges and gains pass to customers.",
        "A strategic position rests on trade-offs: choices where doing more of one thing means doing less of another. Trade-offs make a position defensible, because an imitator must give something up. Fit adds a second defence. Activities that reinforce one another are harder to copy than any single activity, since a rival must reproduce the whole system.",
      ],
      inPractice:
        "Porter’s own example is Southwest Airlines: point-to-point routes, one aircraft type, no seat assignments and fast gate turnarounds reinforce each other. A hub-based carrier can copy any one practice, but copying the system means abandoning its network.",
    },
    {
      title: "Why good decisions are not enough",
      paragraphs: [
        "Every firm makes thousands of decisions on hiring, pricing, sourcing and marketing, and each can be defended on its own. The problem is aggregation. Sensible choices can pull in different directions: serve every segment, match every rival feature, enter every attractive market. The result is what Porter calls being stuck in the middle, with neither a distinctive position nor a cost advantage.",
        "Strategy supplies the logic that makes decisions add up. By answering where to compete and how to compete, it lets managers across the firm say no without escalating every case. It also has to address both sides of value: creating more of it than rivals, and capturing enough of it to sustain the business.",
      ],
      inPractice:
        "Early Tesla shows the gap between creating and capturing value. An electric sports car could win admirers and media attention while costing more to build than planned, leaving the company short of cash before its next product could pay its way.",
    },
    {
      title: "Strategy is both designed and crafted",
      paragraphs: [
        "The design view treats strategy as formulated before action: analyse, choose a position, then implement. Rothaermel’s analysis–formulation–implementation cycle, which structures this course, is a disciplined version of it. Its strength is coherence. Its risk is analysis that runs ahead of what the firm can know, especially in a new industry.",
        "Mintzberg (1987) argues that strategies form as well as being formulated. Like a potter at the wheel, managers learn from the material. Some intended strategy is realised, some is abandoned, and emergent strategy appears as patterns in actions nobody planned. Realised strategy blends both. The managerial task is to spot useful patterns early and decide which to reinforce, without letting emergence become drift.",
      ],
      inPractice:
        "Tesla’s published master plan, a sports car first and then progressively more affordable cars, set a broad umbrella. Manufacturing methods, battery supply and the charging network were largely worked out in action, often through crisis, as the company learned what volume production demanded.",
    },
  ],
  framework: {
    title: "Two lenses on how strategy is made",
    intro:
      "Use both lenses on any strategic history, then judge which explains more of what actually happened.",
    columns: ["Question", "Porter: strategy as positioning", "Mintzberg: strategy as crafting"],
    rows: [
      [
        "Where strategy comes from",
        "Analysis and deliberate choice made before action",
        "Patterns that form through action, experiment and learning",
      ],
      [
        "What makes it work",
        "Trade-offs and fit across activities that rivals cannot copy cheaply",
        "Spotting useful patterns early and reinforcing them",
      ],
      [
        "Role of senior leaders",
        "Choose the position and refuse what does not fit",
        "Set broad direction, notice emerging patterns, decide which to back",
      ],
      [
        "Main risk",
        "Rigid plans built on analysis that outruns knowledge",
        "Drift relabelled as strategy after the fact",
      ],
      [
        "Best suited when",
        "Industry structure and customer needs are reasonably well understood",
        "The technology, market or business model is new and uncertain",
      ],
    ],
  },
  caseLens: {
    title: "Elon Musk at Tesla",
    context: [
      "Tesla was founded in 2003 by Martin Eberhard and Marc Tarpenning; Elon Musk became its lead early investor and chairman, and later its chief executive. The company started with a high-priced electric sports car, sold directly to customers rather than through franchised dealers, and publicly set out a plan to move towards cheaper, higher-volume cars. It came close to running out of cash in its early years, then scaled through new models, its own factories and a proprietary charging network. It now faces established carmakers and fast-growing Chinese electric vehicle makers such as BYD.",
    ],
    prepare: [
      "Identify two Tesla choices that a conventional carmaker would find costly to copy. What does each trade off?",
      "Sort Tesla’s major moves into intended, emergent and unrealised strategy. Which category carries most of its realised strategy?",
      "Was the published master plan a strategy, a fundraising story, or both? What evidence would separate the two?",
      "Which Tesla advantages rest on operational effectiveness that rivals can close, and which rest on fit?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Operational effectiveness is not strategy. Sustainable advantage comes from a unique position built on trade-offs and a system of activities that fit and reinforce one another, which rivals find hard to imitate.",
      readFor:
        "Extract the three sources of positioning, the three orders of fit and the logic of trade-offs. Use the Southwest activity map as a template for mapping Tesla’s activities.",
    },
    {
      reading: 3,
      keyIdea:
        "Strategies are crafted as well as planned. Through the image of a potter, Mintzberg shows how deliberate and emergent strategies combine, and why managers must detect emerging patterns rather than only formulate plans.",
      readFor:
        "Note the distinction between deliberate and emergent strategy and how managers detect and manage patterns. Test each distinction against one specific Tesla decision.",
    },
  ],
  discussion: [
    "Is Tesla’s direct-sales model a trade-off in Porter’s sense, or a choice any rival could copy once economics and regulation allow?",
    "If much of Tesla’s realised strategy emerged, how much credit belongs to its leadership rather than to luck and patient capital?",
    "Should a firm entering an uncertain industry commit early to a sharp position, or stay flexible and accept being less distinctive while it learns?",
    "For incumbent carmakers, which is the greater danger: failing to see the shift to electric vehicles, or seeing it and being unable to reorganise?",
    "When does a tightly fitted activity system become a liability rather than a defence?",
  ],
  pitfalls: [
    {
      trap: "Calling a goal, such as becoming market leader, a strategy.",
      better:
        "State the choices about where and how to compete that would make the goal reachable, and what the firm will not do.",
    },
    {
      trap: "Treating best practice, lean operations or a new technology as strategy.",
      better:
        "Ask whether rivals could adopt it too. If so, it is operational effectiveness: necessary, but not a lasting advantage.",
    },
    {
      trap: "Reading Tesla’s history backwards, as if every success had been planned.",
      better:
        "Ask what was known when each decision was made, and separate intended moves from patterns recognised later.",
    },
  ],
  takeaways: [
    "Strategy is an integrated set of choices about where and how to compete, not a list of good decisions.",
    "Operational effectiveness is necessary but rarely sufficient, because best practices spread and rivals converge.",
    "Trade-offs and fit make a position defensible, since an imitator must copy a whole system and give something up.",
    "Realised strategy blends deliberate plans with emergent patterns that managers must notice and choose to reinforce.",
    "The right mix of design and crafting depends on how much a firm can know before it acts.",
  ],
  bridge: {
    from: "Session 01 opens the course. It defines strategy as integrated choice and asks how such choices are made, using Tesla to test the design and crafting views.",
    to: "Session 02 builds a framework for strategic analysis, linking vision, mission, purpose and values to strategy, and treating strategy as a quest to create and capture value.",
  },
} satisfies SessionGuide;
