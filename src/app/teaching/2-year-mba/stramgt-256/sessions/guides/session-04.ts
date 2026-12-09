import type { SessionGuide } from "../sessionGuideTypes";

export const session04Guide = {
  number: "04",
  question:
    "When value depends on partners and rivals’ moves, how should you analyse the arena and choose your next move?",
  summary:
    "The five forces explain how an industry divides value; they say less about who creates it with you or how rivals will react. This session adds business models, ecosystems, competitor analysis and game theory, and asks how to commit when the future is uncertain.",
  hook: "Industries are not static boards; they are moving games.",
  provocations: [
    "If Tesla’s cars were useless without chargers it did not yet own, was Tesla competing in the car industry or building a new one?",
    "When your best move depends on what a rival does next, is analysing the industry enough, or must you analyse the rival’s mind?",
  ],
  whyItMatters: [
    "Session 03 taught you to read industry structure: how suppliers, buyers, entrants, substitutes and rivals divide the value an industry creates. That lens assumes the boundaries of the industry are given and that competitors are faceless forces. Neither assumption holds when products only work alongside complements made by others, or when a handful of rivals watch and answer each other’s every price change.",
    "Electric vehicles and smartphones are cases where the leader was not simply the firm with the best product but the one that organised partners, anticipated rivals and made commitments others found credible; AI platforms may prove another. If you cannot map the ecosystem and think one move ahead, your industry analysis will be correct and still lead you to the wrong decision.",
  ],
  objectives: [
    "Explain how a business model links value creation to value capture, and why the two can diverge.",
    "Diagnose co-innovation and adoption risks in an ecosystem a firm depends on but does not control.",
    "Apply competitor analysis to predict a named rival’s likely response to a strategic move.",
    "Evaluate strategic moves using game-theoretic ideas of commitment, credibility, sequencing and co-opetition.",
    "Judge which strategic posture and type of move fit a given level of residual uncertainty.",
  ],
  coreIdeas: [
    {
      title: "Business models: creating value versus capturing it",
      paragraphs: [
        "A business model answers three linked questions: what value you offer, how your activities produce it, and how you get paid for it. Industry analysis tells you how much profit the structure permits; the business model decides whether your firm collects any of it, and in what form.",
        "The gap between creation and capture is where strategy lives. A firm can create enormous value for customers and still capture little if complements, suppliers or imitators take the margin. Changing how you charge, sell or bundle can matter as much as changing what you make.",
      ],
      inPractice:
        "Tesla sold directly rather than through franchised dealers. That choice changed value capture: Tesla kept the retail margin, controlled pricing and owned the customer relationship, at the cost of funding showrooms, service and legal fights with dealer franchise laws.",
    },
    {
      title: "Ecosystems: value you cannot deliver alone",
      paragraphs: [
        "Many offers create value only when complements exist: cars need chargers, phones need apps, platforms need developers. Complementors make your product more valuable, which is why some versions of industry analysis add them as a sixth force. Yet five forces analysis still treats them as background rather than as partners you must recruit.",
        "An ecosystem adds two risks that a single-firm plan hides, which Ron Adner calls co-innovation risk and adoption-chain risk. Co-innovation risk asks whether partners will deliver their pieces in time. Adoption-chain risk asks whether every intermediary will choose to adopt. Your success becomes the product of their probabilities, not just your own execution, so you must decide which pieces to build, which to subsidise and which to leave to others.",
      ],
      inPractice:
        "Public charging was too thin to support long-distance electric driving, so Tesla built its own Supercharger network. Later it opened its connector design and network to other makers’ vehicles, turning a private complement into a potential industry standard.",
    },
    {
      title: "Competitor analysis: predicting the rival’s response",
      paragraphs: [
        "Five forces treat rivalry as a property of the industry. In concentrated markets, rivalry is a set of named firms with goals, beliefs and capabilities. Porter’s competitor analysis asks four things about each: its future goals, its assumptions about itself and the industry, its current strategy and its capabilities.",
        "The point is prediction. Will this rival respond, how hard, and where? A rival whose identity is tied to a market, or whose managers believe a threat is temporary, will react differently from one that sees the market as peripheral. Blind spots in a rival’s assumptions are often the entrant’s best opportunity.",
      ],
      inPractice:
        "Incumbent carmakers long treated electric vehicles as compliance products. Their assumptions about margins and dealer networks predicted slow, partial responses, which gave an entrant time to build scale and brand before serious rivals arrived.",
    },
    {
      title: "Game theory: commitment, credibility and co-opetition",
      paragraphs: [
        "When payoffs depend on what others do, the best move is the one that remains best after rivals respond. Price wars often have a prisoner’s dilemma structure: each firm gains by cutting, yet all end worse off. Sequential thinking means looking forward and reasoning back.",
        "Commitments change the game when they are visible, costly to reverse and credible. A factory, a public standard or a long contract can deter entry or shape rivals’ choices. Brandenburger and Nalebuff add that the same firm can be competitor and complementor at once, so the aim is not always to beat others but to enlarge and divide the pie wisely.",
      ],
      inPractice:
        "Apple let outside developers sell apps on the iPhone. Developers competed with each other but complemented Apple, and the growing catalogue raised the cost to users of switching platforms.",
    },
  ],
  framework: {
    title: "Reading the arena beyond the five forces",
    intro:
      "Each lens answers a question that industry structure alone leaves open; use them together before choosing a move.",
    columns: ["Lens", "Question it answers", "Warning signal"],
    rows: [
      [
        "Business model",
        "Does our way of creating value let us capture it?",
        "Customers love the product, but margins flow to partners or imitators.",
      ],
      [
        "Complementors",
        "Whose products make ours more valuable, and who controls them?",
        "A complement is scarce, controlled by one player or not yet built.",
      ],
      [
        "Ecosystem risk",
        "Must partners innovate or adopt before our offer works?",
        "Launch depends on several independent parties all delivering on time.",
      ],
      [
        "Competitor analysis",
        "How will a named rival read and answer our move?",
        "We cannot state the rival’s goals, assumptions or capabilities.",
      ],
      [
        "Game logic",
        "Is our move still best after rivals respond?",
        "Our plan only works if rivals stay passive.",
      ],
      [
        "Uncertainty level",
        "Which posture fits: shape, adapt or reserve the right to play?",
        "We are making a big bet where the future is genuinely ambiguous.",
      ],
    ],
  },
  caseLens: {
    title: "Elon Musk at Tesla",
    context: [
      "Tesla entered an industry with high barriers to entry, entrenched dealer networks and powerful incumbents. It could not win on product alone: electric cars needed batteries at scale, charging infrastructure and software that no existing supplier offered. Tesla built or orchestrated many of those pieces itself, sold directly, and made very public commitments about its plans. As the market grew, larger rivals and Chinese manufacturers entered, prices fell and Tesla’s moves became a game played against visible competitors rather than a solo venture.",
    ],
    prepare: [
      "Map Tesla’s ecosystem: which complements did it build, which did it leave to others, and why?",
      "Identify where Tesla created value it struggled to capture, and where it captured value others created.",
      "Profile one incumbent rival using goals, assumptions, strategy and capabilities. What response does the profile predict?",
      "Choose one Tesla commitment and assess whether it was visible, costly to reverse and credible to rivals.",
      "Classify the uncertainty Tesla faced at entry and today, and judge whether its posture matched each level.",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Use the clips to study Steve Jobs’s Apple, a widely studied example of a firm that won by orchestrating a system of hardware, software, content and outside developers, not by selling a single product.",
      readFor:
        "Watch for moments where Apple chose to build, partner or open up. Ask how each choice shaped value capture and rivals’ options, and compare with Tesla.",
    },
    {
      reading: 3,
      keyIdea:
        "Uncertainty has levels: a clear-enough future, alternate futures, a range of futures and true ambiguity. Each level calls for a posture (shape, adapt, reserve the right to play) and a portfolio of big bets, options and no-regrets moves.",
      readFor:
        "Extract the four levels and three postures. Use them to test whether Tesla’s and its rivals’ moves matched the uncertainty they actually faced.",
    },
  ],
  discussion: [
    "Was Tesla’s Supercharger network a competitive weapon or a public good it was forced to provide, and did opening it strengthen or weaken Tesla’s position?",
    "Which incumbent misread Tesla most badly, and which of its assumptions caused the error?",
    "Should an ecosystem orchestrator keep complements proprietary to lock in customers, or open them to grow the market faster, accepting that rivals benefit too?",
    "When a well-funded rival cuts prices, when is matching the cut rational and when is it a prisoner’s dilemma trap?",
    "Can a founder’s bold public commitments be a credible strategic device, or do repeated missed deadlines destroy their value?",
  ],
  pitfalls: [
    {
      trap: "Treating the industry as fixed and listing five forces as if complements and ecosystems did not exist.",
      better:
        "Map complementors and partners first; ask who must succeed alongside you before your offer creates value.",
    },
    {
      trap: "Planning your move as if rivals will stand still.",
      better:
        "Profile each major rival’s goals, assumptions and capabilities, then test whether your move still wins after its likely response.",
    },
    {
      trap: "Applying one posture to every decision, either betting everything or waiting for certainty.",
      better:
        "Diagnose the level of uncertainty, then combine big bets, options and no-regrets moves to suit it.",
    },
  ],
  takeaways: [
    "Industry structure sets the profit pool; the business model decides how much of it your firm captures.",
    "Ecosystems turn your success into a joint probability, so co-innovation and adoption risks need explicit management.",
    "In concentrated markets, analyse rivals as decision-makers with goals and assumptions, not as an abstract force.",
    "A strategic move is good only if it remains good after rivals respond; credible commitments can change their responses.",
    "Match your posture and portfolio of moves to the level of uncertainty you actually face.",
  ],
  bridge: {
    from: "Session 03 used Porter’s five (six) forces to explain why industries differ in profitability. This session relaxes its assumptions of fixed boundaries and passive rivals.",
    to: "Session 05 turns inward: internal analysis, SWOT, the value chain and the resource-based view ask which capabilities let a firm win the games mapped here.",
  },
} satisfies SessionGuide;
