import type { SessionGuide } from "../sessionGuideTypes";

export const session05Guide = {
  number: "05",
  question:
    "Which of a firm’s resources and activities can actually sustain an advantage that rivals cannot copy or buy?",
  summary:
    "Internal analysis moves from listing strengths to testing them. You use SWOT to locate issues, the value chain to see where value is created, and the resource-based view to judge which advantages will last.",
  hook: "A strength every rival can claim is not a strength.",
  provocations: [
    "If your closest rival could write the same “Strengths” box about itself, what exactly have you learned about your own firm?",
    "Patagonia’s methods are public, praised and widely discussed; why have so few apparel firms managed to copy them?",
  ],
  whyItMatters: [
    "Sessions 03 and 04 explained why some industries earn more than others. Yet firms inside the same industry earn very different returns, and that spread can rival the gap between industries. Something inside the firm must account for it.",
    "Internal analysis is where most strategy work goes wrong. Teams produce flattering lists of strengths, call them advantages and invest behind them. The resource-based view gives you a sharper test: an advantage lasts only if it is valuable, scarce, hard to copy and backed by an organisation able to use it. Applied honestly, that test changes where you put capital and what you refuse to outsource.",
  ],
  objectives: [
    "Distinguish resources, capabilities, core competencies and activities, and explain how they combine to produce competitive advantage.",
    "Evaluate a SWOT analysis and diagnose when its “Strengths” are generic claims rather than sources of advantage.",
    "Apply value chain analysis to locate where a firm creates value and where activities reinforce each other.",
    "Judge whether a resource can sustain advantage using VRIO and Collis and Montgomery’s market tests.",
  ],
  coreIdeas: [
    {
      title: "Inside the firm: resources to activities",
      paragraphs: [
        "Internal analysis starts from an empirical puzzle: firms facing the same buyers, suppliers and rivals perform differently. The resource-based answer is that firms are distinct bundles of resources, tangible and intangible, and of capabilities, the organisational routines that combine those resources. Two assumptions carry the argument. Resources differ across firms, and some of them do not move easily between firms.",
        "Resources and capabilities do nothing until they are expressed in activities: designing, sourcing, making, selling, servicing. Core competencies, in Prahalad and Hamel’s sense, are the deeply embedded capabilities that show up across many products and markets. Profits from advantage then have to be reinvested to keep the bundle current, or it decays.",
      ],
      inPractice:
        "IKEA’s low prices are not one asset. They come from designing furniture for flat packing, sourcing at scale, letting customers transport and assemble, and showrooms that sell whole rooms. Each activity draws on design and logistics capabilities built over decades.",
    },
    {
      title: "SWOT: a map, not a verdict",
      paragraphs: [
        "SWOT divides the analysis into internal strengths and weaknesses and external opportunities and threats. Its value is discipline: it forces you to hold the firm and its environment in one view, and to ask how internal assets meet external shifts. It also echoes the boundary drawn in earlier sessions between industry conditions and firm choices.",
        "Its weakness is that it accepts claims without testing them. “Strong brand” and “talented people” appear in almost every grid. A strength is only strategically meaningful relative to rivals and to a particular opportunity. Use SWOT to generate hypotheses, then test each strength with the resource-based tools before you invest behind it.",
      ],
      inPractice:
        "A cloud provider might list “hyperscale data centres” as a strength. But well-funded rivals can build data centres too. The sharper question is which parts of that bundle, such as accumulated operating know-how, rivals cannot match with capital alone.",
    },
    {
      title: "The value chain: where value is made",
      paragraphs: [
        "Porter’s value chain breaks a firm into primary activities (inbound logistics, operations, outbound logistics, marketing and sales, service) and support activities (infrastructure, human resource management, technology development, procurement). Each activity adds cost and, ideally, more value than it costs. Comparing the chain with a rival’s shows where the two firms genuinely differ.",
        "The tool earns its place in two ways. It grounds differences in practice, not slogans. And it shows fit: advantage is often strongest when activities reinforce each other. In his 1987 article, Porter extends the logic to corporate strategy: diversification creates value mainly when units transfer skills or share activities along their chains.",
      ],
      inPractice:
        "Patagonia’s service activity includes repairing worn gear through its Worn Wear programme. That choice links to its product design, which favours durability, and to its marketing, which has urged customers to buy less. The activities make sense together, not one by one.",
    },
    {
      title: "Resource-based view: testing for durability",
      paragraphs: [
        "Barney’s VRIO framework asks four questions in sequence. Is the resource valuable, helping the firm exploit opportunities or neutralise threats? Is it rare among competitors? Is it costly to imitate? Is the firm organised to capture its value? Fail any one and the advantage is at best temporary or parity.",
        "Imitation is hardest when a resource comes from path dependence, causal ambiguity or social complexity. Collis and Montgomery add market tests: inimitability, durability, appropriability (who captures the profit), substitutability and competitive superiority. A culture or reputation built over decades passes these tests far better than a machine anyone can purchase.",
      ],
      inPractice:
        "Rivals can buy recycled fabrics and adopt repair schemes. They cannot easily buy a reputation for environmental conviction accumulated over decades, or the employee and customer trust behind it. That asset is path dependent and socially complex.",
    },
  ],
  framework: {
    title: "VRIO with market tests",
    intro:
      "Apply the four questions in order to each candidate resource, and stop at the first “no”.",
    columns: ["Question", "What it tests", "If the answer is no"],
    rows: [
      [
        "Valuable?",
        "Does it raise willingness to pay or lower cost in this market, given current opportunities and threats?",
        "Competitive disadvantage: the resource consumes cost without returns.",
      ],
      [
        "Rare?",
        "Do few current or potential competitors control it?",
        "Competitive parity: necessary to compete, but it cannot set you apart.",
      ],
      [
        "Costly to imitate?",
        "Is it protected by path dependence, causal ambiguity, social complexity or substitutes’ weakness?",
        "Temporary advantage: expect rivals to copy it once returns become visible.",
      ],
      [
        "Organised to capture value?",
        "Do structure, incentives and processes exploit it, and does the firm, not employees or suppliers, appropriate the profit?",
        "Unrealised advantage: value leaks to others or stays latent.",
      ],
    ],
  },
  caseLens: {
    title: "Patagonia: “Earth Is Now Our Only Shareholder”",
    context: [
      "Patagonia grew out of Yvon Chouinard’s climbing equipment business into an outdoor apparel company known for durable products and environmental activism. It has repaired and resold used gear, run advertising that told customers not to buy what they did not need, and given a share of sales to environmental causes. In 2022 the founding family transferred ownership: voting control to a purpose trust and the economic interest to a nonprofit dedicated to fighting the environmental crisis, with profits not reinvested in the business to flow there. The case asks what Patagonia’s advantage really rests on, and whether the new ownership strengthens or strains it.",
    ],
    prepare: [
      "Run a SWOT for Patagonia, then mark which strengths a well-funded rival could claim within a few years.",
      "Map Patagonia’s value chain and identify the activities that differ most from a conventional apparel brand.",
      "Apply VRIO to its reputation for environmental conviction: which isolating mechanisms protect it?",
      "Who appropriates the value Patagonia creates under the new ownership, and does that matter for its advantage?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Resources explain performance differences, but their value depends on the market. A resource supports advantage when it is hard to imitate, durable, appropriable by the firm, not easily substituted and superior to rivals’ versions.",
      readFor:
        "Extract the five market tests and apply each to one Patagonia resource. Note where a resource passes inimitability but fails appropriability.",
    },
    {
      reading: 3,
      keyIdea:
        "Corporate strategy should create value beyond what units achieve alone. Portfolio management seldom does, and restructuring works only in narrow conditions; transferring skills and sharing activities along the value chain are stronger routes.",
      readFor:
        "Note the three tests for diversification and the four concepts of corporate strategy. Use the value chain logic now; it returns in Sessions 10 and 13.",
    },
  ],
  discussion: [
    "Which of Patagonia’s strengths would survive if a large apparel rival copied its materials, repair programme and messaging within three years?",
    "Is Patagonia’s environmental reputation a resource the firm owns, or a resource its customers and employees hold on its behalf?",
    "Should Patagonia accept slower growth to protect the credibility that underpins its advantage, and how would you know the trade-off is worth it?",
    "Does the new ownership structure make Patagonia’s advantage harder to imitate, or does it constrain the reinvestment that keeps the advantage current?",
    "When does a socially complex resource become a liability rather than an asset?",
  ],
  pitfalls: [
    {
      trap: "Listing “strong brand” or “great culture” as strengths and stopping there.",
      better:
        "Ask what specifically creates the brand’s value, whether rivals have it, and what would stop them building it.",
    },
    {
      trap: "Treating each value chain activity as an isolated cost to minimise or outsource.",
      better:
        "Examine how activities reinforce one another; an activity that looks expensive alone may hold the system together.",
    },
    {
      trap: "Assuming a resource that is valuable and rare will stay that way.",
      better:
        "Test imitability and substitution explicitly, and ask who captures the profit the resource generates.",
    },
  ],
  takeaways: [
    "Firm-level differences in resources and capabilities explain why rivals in one industry earn different returns.",
    "SWOT locates questions; it does not prove that any strength is an advantage.",
    "The value chain shows where value is created and how activities fit together.",
    "Advantage lasts when resources are valuable, rare, costly to imitate and organised for capture.",
    "Path dependence, causal ambiguity and social complexity protect advantage better than assets anyone can buy.",
  ],
  bridge: {
    from: "Sessions 03 and 04 analysed the firm’s environment: industry forces, ecosystems, business models and competitor moves. This session turns inward to the resources and activities each firm brings to that environment.",
    to: "Session 06 combines both views to ask how competitive advantage is created and sustained, including how firms deter imitation and pre-empt rivals.",
  },
} satisfies SessionGuide;
