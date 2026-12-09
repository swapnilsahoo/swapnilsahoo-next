import type { SessionGuide } from "../sessionGuideTypes";

export const session03Guide = {
  number: "03",
  question:
    "Why do some industries earn persistently higher returns than others, and what should that change about where you compete?",
  summary:
    "Profitability is shaped first by the structure of the arena and only then by the skill of the player. This session builds the five (six) forces from first principles, places them within the wider external environment, and applies them to Tesla and the automotive industry.",
  hook: "The arena decides how much profit there is to fight over.",
  provocations: [
    "If airline executives are no less capable than software executives, why have airlines struggled to earn their cost of capital for so long?",
    "Tesla grew into one of the most valuable carmakers, so did it escape the economics of the car industry or merely postpone them?",
  ],
  whyItMatters: [
    "Every strategy is a bet placed inside an industry, and the industry takes its share before you collect yours. Buyers bargain prices down, suppliers bargain costs up, substitutes cap what customers will pay, and the prospect of entry limits how long any margin survives. A brilliant plan in a structurally poor industry can still earn mediocre returns.",
    "Investors, boards and consulting teams use industry analysis to decide where to compete, which segments to avoid and which moves might change the rules. If you cannot explain why an industry is profitable, you cannot judge whether a firm’s success comes from its own choices or from a favourable position that may not last.",
  ],
  objectives: [
    "Explain why average profitability differs persistently across industries, using the logic of value creation and value capture.",
    "Distinguish the forces that shape industry profitability from factors such as growth, technology and government that act through them.",
    "Apply the five forces and the role of complements to diagnose the automotive and electric vehicle industries.",
    "Evaluate whether a firm should position within existing structure, exploit structural change or try to reshape the industry.",
  ],
  coreIdeas: [
    {
      title: "Start outside: the external environment",
      paragraphs: [
        "Before asking what a firm should do, ask what it faces. The general environment covers political, economic, sociocultural, technological, ecological and legal conditions, often summarised as PESTEL. These conditions touch every firm, but unevenly: an emissions rule that threatens one carmaker can create a market for another, and a currency swing can help exporters while hurting importers.",
        "A PESTEL scan becomes useful only when you trace each trend to a specific effect on buyers, suppliers, entrants, substitutes or rivals. Without that step it remains a list of facts. Industry analysis is the bridge that turns environmental change into consequences for profit, and it tells you which trends deserve a response and which are noise.",
      ],
      inPractice:
        "Stricter vehicle emission norms are an ecological and legal trend. Their strategic meaning lies in how they raise costs for petrol-engine incumbents, lower barriers for electric challengers and change what buyers value.",
    },
    {
      title: "Structure sets the profit ceiling",
      paragraphs: [
        "A firm creates value when customers’ willingness to pay exceeds its costs. How much of that value it keeps depends on how hard others can bargain or compete it away. Industry structure is the set of conditions that decides that split, and it changes slowly, which is why its effects show up in returns year after year.",
        "This explains why returns differ persistently across industries. Airlines create large value for travellers yet face fierce rivalry, high fixed costs, powerful suppliers of aircraft and labour, and price-sensitive buyers. Structure, not managerial talent, explains most of the gap. Packaged software, by contrast, combines low marginal costs with customers who find switching costly, so producers keep more of what they create.",
      ],
      inPractice:
        "Two equally well-run firms, one making packaged software and one flying aircraft, will earn very different returns because their arenas let them capture very different shares of the value they create.",
    },
    {
      title: "Five forces and the contested sixth",
      paragraphs: [
        "Porter’s five forces are rivalry among existing competitors, the threat of new entrants, the bargaining power of buyers, the bargaining power of suppliers and the threat of substitutes. Each force is strong or weak for identifiable reasons, such as concentration, switching costs, scale economies, differentiation and fixed costs. The strongest forces govern profitability.",
        "Many textbooks, including Rothaermel, add complements as a sixth force: products that raise the value of yours. Porter treats complements, growth, technology and government as factors that work through the five forces. Use either view, but always trace the mechanism: say which force a complement, a regulation or a new technology strengthens or weakens, and why.",
      ],
      inPractice:
        "Charging networks complement electric vehicles. Tesla built its own Supercharger network, raising the value of its cars while slow public charging held back rivals’ buyers.",
    },
    {
      title: "From diagnosis to strategic choice",
      paragraphs: [
        "Industry analysis earns its place only when it changes a decision. Porter’s article sets out three uses. You can position the firm where forces are weakest, exploit shifts in structure before rivals do, or act to reshape the structure itself. Each use starts from the same diagnosis: which forces bind profitability today, and which are likely to shift.",
        "Shaping cuts both ways. IBM’s open architecture for the personal computer helped the industry grow rapidly, but it placed scarce, hard-to-replace inputs in the hands of Microsoft and Intel, which then captured much of the profit. Growth in the industry did not translate into durable returns for the firm that started it.",
      ],
      inPractice:
        "Porter describes how Paccar, a truck maker, focuses on individual owner-operators rather than large fleets, serving buyers who value customised, high-quality trucks and bargain less hard on price.",
    },
  ],
  framework: {
    title: "The five (six) forces diagnostic",
    intro:
      "Use the table to judge each force, name the mechanism behind it and ask how it applies to electric vehicles.",
    columns: ["Force", "It is strong when", "Question for the EV industry"],
    rows: [
      [
        "Rivalry among competitors",
        "Many similar rivals, high fixed costs, slow growth, low switching costs, high exit barriers",
        "Are carmakers competing mainly on price as electric models multiply?",
      ],
      [
        "Threat of new entrants",
        "Low scale economies, small capital needs, easy distribution access, weak brand loyalty, permissive regulation",
        "Which barriers did Tesla overcome, and has its success lowered them for later entrants?",
      ],
      [
        "Bargaining power of buyers",
        "Concentrated or large buyers, standardised products, low switching costs, price sensitivity",
        "How do individual buyers differ from fleet and rental buyers in their bargaining power?",
      ],
      [
        "Bargaining power of suppliers",
        "Concentrated suppliers, unique inputs, high switching costs, credible forward integration",
        "Who controls batteries, cells and critical minerals, and how hard is switching?",
      ],
      [
        "Threat of substitutes",
        "Alternatives meet the same need at an attractive price–performance trade-off with low switching costs",
        "Do ride-hailing, public transport and petrol hybrids cap what buyers will pay?",
      ],
      [
        "Complements (sixth force)",
        "Products that raise your value are scarce, costly or controlled by others",
        "Who supplies charging, software and servicing, and who captures that value?",
      ],
    ],
  },
  caseLens: {
    title: "Elon Musk at Tesla",
    context: [
      "Tesla entered an industry long thought closed to newcomers, where scale, capital requirements, dealer networks and brand loyalty protected incumbents. It sold directly to customers, invested heavily in batteries and its own charging network, and treated software as central to the car.",
      "Use the case to ask a structural question rather than a heroic one. Tesla’s success shows that barriers can be overcome. It does not show that the industry has become structurally attractive. As established carmakers and Chinese producers expand electric ranges, the forces Tesla first escaped may return.",
    ],
    prepare: [
      "Rate each of the six forces for the automotive industry before Tesla entered, and give the mechanism behind each rating.",
      "Identify which barriers to entry Tesla overcame and which choices made that possible.",
      "Analyse how direct sales and vertical integration changed Tesla’s exposure to buyer and supplier power.",
      "Judge whether Tesla’s charging network functions as a complement, a barrier to entry or both.",
      "Decide which force poses the greatest threat to Tesla’s profitability, and defend that choice.",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Industry structure, expressed through five competitive forces, determines long-run profitability. Growth, technology and government matter through those forces. Strategists should define the industry carefully, then position, exploit change or reshape structure.",
      readFor:
        "Extract the drivers of each force, the factors-not-forces argument and the three strategic uses. Apply them to Tesla, and test Paccar’s positioning logic on an Indian industry.",
    },
    {
      reading: 3,
      keyIdea:
        "A structural note on the economic determinants of each force, including the sources of entry barriers and of buyer and supplier power, and how rivals’ conduct depends on industry conditions.",
      readFor:
        "Use it as a checklist of determinants behind your ratings. For every force you call strong or weak, name the specific determinant from the note.",
    },
  ],
  discussion: [
    "Airlines create enormous value for travellers, so which forces explain why so little of it stays with the carriers?",
    "Did Tesla lower entry barriers in automobiles for everyone, or did it raise them for the next challenger?",
    "Should a carmaker open its proprietary charging network to rivals, gaining reach but giving up a source of differentiation?",
    "Is ten-minute grocery delivery in India a durable capability or a feature every rival can copy until no one profits?",
    "When cloud providers design their own AI chips, is that a substitute, buyer power or backward integration, and does the label change the strategy?",
  ],
  pitfalls: [
    {
      trap: "Treating a fast-growing or exciting industry as automatically profitable.",
      better:
        "Ask whether growth attracts entrants and whether buyers and suppliers will capture the extra value.",
    },
    {
      trap: "Listing the five forces without explaining mechanisms or weighting them.",
      better:
        "Name the determinant behind each force and identify the one or two that bind profitability.",
    },
    {
      trap: "Defining the industry too broadly or too narrowly.",
      better:
        "Draw boundaries where products and geographies face materially different forces, and analyse them separately.",
    },
  ],
  takeaways: [
    "Industry structure explains much of the persistent difference in profitability across industries.",
    "Each force matters through identifiable mechanisms, not through labels on a diagram.",
    "Growth, technology, government and complements reshape profitability by changing the forces.",
    "A strong firm in a weak industry must find or build a protected position.",
    "Industry analysis is useful only when it changes where or how you compete.",
  ],
  bridge: {
    from: "Session 02 asked what a firm is trying to achieve and how strategy creates value.",
    to: "Session 04 moves beyond the five forces to ecosystems, business models, game theory and competitor analysis.",
  },
} satisfies SessionGuide;
