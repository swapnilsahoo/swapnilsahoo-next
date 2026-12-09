import type { SessionGuide } from "../sessionGuideTypes";

export const session06Guide = {
  number: "06",
  question:
    "Where does a firm’s competitive advantage come from, and what stops rivals from competing it away?",
  summary:
    "Competitive advantage is a wider gap than rivals achieve between what customers will pay and what it costs to serve them. This session traces where that gap comes from and what keeps imitators, substitutes, stakeholders and complacency from closing it.",
  hook: "Any advantage worth having invites imitation; durability must be designed.",
  provocations: [
    "If Patagonia tells customers not to buy its jacket, where does its willingness-to-pay advantage come from, and could a rival copy it?",
    "If a rival can see your advantage clearly, what would make copying it irrational rather than merely difficult?",
  ],
  whyItMatters: [
    "Session 05 gave you an inventory of resources and activities. An inventory is not an advantage. Boards and investors care whether the firm can out-earn its rivals, and for how long. That needs two arguments: the firm creates more value than competitors, and it keeps that value from leaking to imitators, substitutes, powerful stakeholders or its own complacency.",
    "Most failures in later cases break the second argument. A clever launch or a price cut opens a gap for a season. Durable performance needs commitments and capabilities that rivals cannot or will not match.",
  ],
  objectives: [
    "Explain competitive advantage as a wider gap between willingness to pay and cost than the best rival achieves.",
    "Distinguish external sources of advantage rooted in position from internal sources rooted in resources, capabilities and activity fit.",
    "Diagnose which of imitation, substitution, holdup and slack most threatens a given advantage.",
    "Evaluate when a commitment deters rivals and when pre-emption secures a scarce position.",
  ],
  coreIdeas: [
    {
      title: "Advantage is a wider value wedge",
      paragraphs: [
        "Start with what any transaction must contain. A customer will pay up to a maximum, their willingness to pay; the firm must cover the cost of its inputs. The gap is the value created. Ghemawat and Rivkin define competitive advantage as driving a wider wedge between willingness to pay and cost than rivals manage.",
        "The definition is relative: a firm can create real value and still lack advantage if a competitor creates more. It also separates creation from capture. Price decides how the wedge is split between customer and firm; it does not enlarge the wedge. Ask first how big the gap is, then who claims it.",
      ],
      inPractice:
        "Patagonia’s durable, repairable gear raises willingness to pay among buyers who value longevity and environmental commitment, but better materials and repairs raise its costs too. The advantage is real only if the premium customers will pay exceeds the extra cost.",
    },
    {
      title: "External sources: where the firm stands",
      paragraphs: [
        "Some advantages come from position rather than unusual skill: a favourable spot in an attractive industry, privileged access to customers, sites, licences or inputs, scale economies in a market with room for few efficient firms, or network effects. Porter’s industry analysis from Sessions 03 and 04 tells you which positions are worth holding.",
        "Positions are powerful and fragile. They can be bought by a richer rival, regulated away or stranded by shifts in technology and demand. Before crediting an advantage to position, ask which shock the industry is most likely to face and whether the position would survive it.",
      ],
      inPractice:
        "Walmart’s early strategy placed discount stores in small towns large enough for only one. A second entrant faced a price war in a market too small for two, so the location itself kept rivals out.",
    },
    {
      title: "Internal sources: what the firm does differently",
      paragraphs: [
        "Internal advantages rest on resources and capabilities rivals lack, tested with Barney’s VRIO framework from Session 05. Ghemawat and Rivkin push the analysis down to activities: advantage usually lives in a set of choices across the value chain that jointly raise willingness to pay or cut cost.",
        "Fit is what makes such advantages defensible. A rival copying one activity gains little unless it copies the whole system, and copying the system means abandoning its own. Test any claimed capability by naming the specific activities it changes and what each does to willingness to pay or cost.",
      ],
      inPractice:
        "Toyota opened its plants to visitors for decades, yet rivals that copied visible practices such as kanban cards and andon cords rarely matched its quality and cost. The results came from problem-solving routines and supplier relationships that work only as a system.",
    },
    {
      title: "Four threats to sustained advantage",
      paragraphs: [
        "Once value is created, four forces try to take it. Imitation: rivals copy the source. Substitution: a different offering meets the same need. Holdup: suppliers, employees or partners with critical inputs bargain away the surplus. Slack: comfortable profits let costs drift and effort fade. Ghemawat and Pisano treat each as a distinct leak.",
        "Their answer is commitments, which are durable, hard-to-reverse investments, and capabilities that improve with use faster than rivals can catch up. Bennett and Lemoine add that the environment shapes the right response: buffers suit volatility, information suits uncertainty, restructuring suits complexity and experimentation suits ambiguity.",
      ],
      inPractice:
        "Patagonia’s Worn Wear repair and resale programme builds repair skill, logistics know-how and trust each year it runs. An entrant could launch a similar service quickly but could not buy that experience.",
    },
    {
      title: "Deterrence and pre-emption",
      paragraphs: [
        "Some defences work before a rival moves. Deterrence makes imitation look unprofitable in advance, usually through a visible, irreversible commitment such as excess capacity or sunk investment in a brand. The commitment persuades because it is costly to undo; a promise that can be reversed cheaply persuades nobody.",
        "Pre-emption occupies the position first: scarce sites, inputs, shelf space or capacity ahead of demand. Both lock the firm in. They pay when positions are limited and demand is reasonably predictable, and become liabilities when the market is ambiguous or rivals can route around the position.",
      ],
      inPractice:
        "In 2022 Patagonia’s owners moved its voting stock to a purpose trust and its non-voting stock to the Holdfast Collective. A shareholder-owned rival cannot cheaply match that irreversible signal of mission, which makes the commitment hard to imitate.",
    },
  ],
  framework: {
    title: "The advantage durability audit",
    intro: "Use each row to test whether a claimed advantage is real and durable.",
    columns: ["Test", "Question to answer", "Evidence to examine"],
    rows: [
      [
        "Creation",
        "Is the wedge between willingness to pay and cost wider than the best rival’s?",
        "Drivers of willingness to pay and cost, compared activity by activity with the closest competitor.",
      ],
      [
        "Source",
        "Does the wedge come from position or from what the firm does?",
        "Access, scale and network effects versus resources, capabilities and fit among activities.",
      ],
      [
        "Imitation and substitution",
        "Can rivals copy the source, or meet the need another way?",
        "Time to replicate, causal ambiguity, activity fit and alternative offerings for the same job.",
      ],
      [
        "Holdup and slack",
        "Who else can claim the surplus, and will comfort erode effort?",
        "Bargaining power of suppliers and key staff; cost drift; pressure on performance.",
      ],
      [
        "Defence",
        "Which commitment or pre-emptive move protects the wedge?",
        "Irreversibility, visibility to rivals, scarcity of positions and the predictability of demand.",
      ],
    ],
  },
  caseLens: {
    title: "Patagonia: “Earth Is Now Our Only Shareholder”",
    context: [
      "This session returns to Patagonia through the lens of advantage. The outdoor apparel firm built its brand on durable products, repair, environmental activism and discouraging needless buying, most visibly in its “Don’t Buy This Jacket” advertisement on Black Friday 2011. In 2022 the Chouinard family moved the company’s voting stock to a purpose trust and its non-voting stock to the Holdfast Collective, so that profits not reinvested fund environmental work. Is the advantage real, where does it come from, and does the new ownership make it more durable?",
    ],
    prepare: [
      "Map Patagonia’s value wedge: what raises willingness to pay and what raises cost relative to a mainstream outdoor brand?",
      "Sort its sources of advantage into external and internal, and test the internal ones with VRIO.",
      "For each source, name the most serious threat: imitation, substitution, holdup or slack.",
      "Is the ownership transfer a deterring commitment, a source of slack, or both?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Competitive advantage means driving a wider wedge between willingness to pay and cost than rivals do. Analysing cost and willingness-to-pay drivers activity by activity shows where the wedge comes from.",
      readFor:
        "Extract the value wedge and the method of cost and willingness-to-pay analysis. Use them to compare Patagonia with a mainstream rival before class.",
    },
    {
      reading: 3,
      keyIdea:
        "Superior performance erodes through imitation, substitution, holdup and slack. It is sustained by hard-to-reverse commitments and by capabilities built over time that rivals cannot quickly match.",
      readFor:
        "Note how each threat works and which defence answers it. Prepare to argue what Patagonia’s ownership change protects against.",
    },
    {
      reading: 4,
      keyIdea:
        "Volatility, uncertainty, complexity and ambiguity are distinct conditions, separated by how much you know about a situation and how predictable your actions’ results are. Each needs a different response.",
      readFor:
        "Match each condition to its response. Ask which condition most threatens Patagonia’s advantages and whether its commitments help or hinder adaptation.",
    },
  ],
  discussion: [
    "Is Patagonia’s advantage mainly on the willingness-to-pay side or the cost side, and what evidence would change your answer?",
    "Which of Patagonia’s advantages could a well-funded rival copy within a few years, and which could it not copy at any price?",
    "Does removing outside shareholders protect Patagonia’s mission while exposing it to slack, and which effect is larger?",
    "When should a firm commit irreversibly to deter rivals, and when should it keep flexibility because the market is ambiguous?",
  ],
  pitfalls: [
    {
      trap: "Calling any strength or high margin a competitive advantage.",
      better:
        "Show that the wedge between willingness to pay and cost is wider than the best rival’s, and explain why.",
    },
    {
      trap: "Treating sustainability as a question about imitation alone.",
      better:
        "Check all four threats: imitation, substitution, holdup by stakeholders and slack inside the firm.",
    },
    {
      trap: "Assuming any bold investment deters rivals.",
      better:
        "A commitment deters only if rivals can see it, believe it and know it is costly to reverse.",
    },
  ],
  takeaways: [
    "Competitive advantage is a wider gap between willingness to pay and cost than the best rival achieves.",
    "Advantage can come from position outside the firm or from resources, capabilities and activity fit inside it.",
    "Created value leaks through imitation, substitution, holdup or slack, and each leak needs its own defence.",
    "Commitments deter because they are costly to reverse; pre-emption pays when positions are scarce and demand predictable.",
    "The kind of uncertainty decides whether irreversibility is a strength or a trap.",
  ],
  bridge: {
    from: "Session 05 built an inventory of resources, capabilities and value-chain activities and tested them with VRIO.",
    to: "Session 07 asks whether leadership and culture align the organisation behind these sources of advantage, since commitments and capabilities last only as long as people sustain them.",
  },
} satisfies SessionGuide;
