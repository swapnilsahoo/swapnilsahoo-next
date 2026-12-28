import type { SessionGuide } from "../sessionGuideTypes";

export const session02Guide = {
  number: "02",
  question: "What must a firm be trying to achieve, and how large is the gap strategy must close?",
  summary:
    "Strategy begins upstream of positioning, with a purpose and values that stay fixed and an envisioned future that stretches the firm. This session turns that aspiration into a quantified value gap, the distance between where the firm is heading and where it has promised to be.",
  hook: "Purpose decides which trade-offs are worth the pain.",
  provocations: [
    "If a spreadsheet said Tesla should die in its early years, what kept its founders and backers paying for it, and is that strategy?",
    "Can a goal be audacious and still be managed against, or does measuring it kill the ambition?",
  ],
  whyItMatters: [
    "Session 01 set Porter’s deliberate blueprint against Mintzberg’s emergent craft. Both assume the firm already knows what it is trying to become. This session goes one step upstream: to purpose, values and vision, the commitments that decide which positions are worth defending and which patterns are worth learning.",
    "Ambition alone does not guide action. You will learn to convert a vision into a value gap, a measured distance between the current trajectory and the promised destination, so that strategy has a job to do and a board has something to manage against. Tesla shows both the power and the risk of a purpose held more firmly than any plan.",
  ],
  objectives: [
    "Distinguish purpose, values, vision, mission and strategy, and explain which should stay fixed and which should change.",
    "Explain value creation as the gap between customers’ willingness to pay and the firm’s cost.",
    "Apply the value-gap logic to quantify how far a firm’s current trajectory falls short of its vision.",
    "Evaluate whether a stated purpose genuinely constrains choices or merely decorates them.",
  ],
  coreIdeas: [
    {
      title: "Preserve the core, stimulate progress",
      paragraphs: [
        "Collins and Porras split vision into two parts. Core ideology, made of core purpose and core values, says why the firm exists and how it behaves; it should outlast every product and plan. The envisioned future, a big, hairy, audacious goal with a vivid description, says where the firm is going and is meant to be reached and replaced.",
        "The test of a value is that you keep it when it costs you. A purpose earns its place when it rules out options a profit-maximiser would take. If it never forces a refusal, it is a slogan, and the strategy below it is free-floating.",
      ],
      inPractice:
        "Tesla’s published master plan set a sequence: build an expensive sports car, use the proceeds for a cheaper car, then a cheaper one still, while offering zero-emission power generation. The purpose stayed fixed; the products were steps on a climb.",
    },
    {
      title: "Vision, mission and strategy as a hierarchy",
      paragraphs: [
        "Vision states what the organisation ultimately wants to accomplish. Mission states what it does, for whom and how. Strategy is the set of goal-directed choices and actions that move it from one to the other. Each level answers a different question, and confusion between them produces statements that guide nobody.",
        "A vision framed around customers’ needs travels further than one framed around a product, because needs outlive technologies. A product-bound vision can trap a firm when its product category ages. The deeper the anchor, the more freedom strategy has to change its means. That is why the choice of anchor matters.",
      ],
      inPractice:
        "Tesla’s stated mission moved from accelerating the transition to sustainable transport to accelerating the transition to sustainable energy. The wider wording made room for solar generation and storage, and for the SolarCity acquisition, without abandoning the original purpose.",
    },
    {
      title: "Strategy as a quest for value",
      paragraphs: [
        "A firm creates value when customers’ willingness to pay exceeds the cost of serving them. Price splits that value: the customer keeps the difference between willingness to pay and price, and the firm keeps the difference between price and cost. Competitive advantage means creating more of this value than rivals do, and capturing enough of it.",
        "Purpose and value are not rivals. A purpose that never connects to value creation cannot fund itself, and value pursued without purpose drifts towards whatever pays this quarter. Strategy is the bridge: it chooses where and how the firm will create value in service of what it exists to do.",
      ],
      inPractice:
        "An electric car with a high battery cost must raise willingness to pay, through performance, design or status, before scale lowers cost. Starting with a premium sports car let Tesla aim for a price high enough to absorb an immature cost base, even though the Roadster’s costs ran well above plan.",
    },
    {
      title: "From aspiration to a measured value gap",
      paragraphs: [
        "Kaplan, Norton and Barrows ask leaders to translate a vision into a stretch target, then project where the business will arrive if it simply continues. The difference is the value gap. Strategy exists to close it, and the gap can be broken into smaller gaps assigned to distinct strategic themes, each with an owner.",
        "Quantification disciplines ambition without shrinking it. A target that cannot be measured cannot be managed, and a gap that is never decomposed cannot be staffed. Yet the destination is uncertain, so the gap must be re-estimated as conditions change while the purpose holds. Re-measurement is not retreat.",
      ],
      inPractice:
        "A firm aiming to triple revenue in a decade can project its current trajectory, measure the shortfall, and assign parts of it to cost reduction, new segments and new geographies, each tracked separately.",
    },
  ],
  framework: {
    title: "From Purpose to Value Gap",
    intro:
      "Each layer answers a different question, changes at a different speed and should constrain the layer beneath it.",
    columns: ["Layer", "Question it answers", "How often it changes", "Tesla illustration"],
    rows: [
      [
        "Core purpose",
        "Why do we exist?",
        "Almost never",
        "Speed the shift away from fossil fuels towards sustainable energy",
      ],
      [
        "Core values",
        "How will we behave, even at a cost?",
        "Almost never",
        "Inferred from public statements, not a formal list: reasoning from first principles and a tolerance for high risk",
      ],
      [
        "Envisioned future (BHAG)",
        "Where will we be in ten to thirty years?",
        "When reached or proved impossible",
        "The master plan’s climb from sports car to mass-market car",
      ],
      [
        "Mission",
        "What do we do, for whom and how?",
        "Occasionally, as scope shifts",
        "Broadened from sustainable transport to sustainable energy",
      ],
      [
        "Strategy",
        "Which choices move us towards the vision?",
        "Continually, as conditions change",
        "Premium entry, then cheaper models, vertical integration and storage",
      ],
      [
        "Value gap",
        "How far short is our current trajectory?",
        "At every planning cycle",
        "The distance between projected scale and the promised mass market",
      ],
    ],
  },
  caseLens: {
    title: "Elon Musk at Tesla",
    context: [
      "Tesla was founded by engineers Martin Eberhard and Marc Tarpenning; Elon Musk joined as the lead early investor and chairman, and later became chief executive. In its early years the company came close to running out of cash, and Musk put much of his own fortune into keeping it alive. This session revisits the case to ask what sustained that commitment and how a purpose larger than any product shaped Tesla’s sequence of choices, from the Roadster to its mass-market cars and its move into energy.",
    ],
    prepare: [
      "State Tesla’s core purpose and two core values in your own words, and find one decision in the case where each imposed a real cost.",
      "Identify Tesla’s envisioned future. Is the master plan a BHAG, a strategy or both?",
      "Explain how starting with a premium sports car created and captured value given Tesla’s cost position at the time.",
      "Sketch Tesla’s value gap at one point in the case: the promised destination, the likely trajectory and the themes that had to close the difference.",
      "Judge where a founder’s conviction helped Tesla and where it may have exposed the firm to avoidable risk.",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "Strategy development starts by clarifying mission, values and vision, then expresses the vision as a quantified stretch target. The value gap between that target and the business-as-usual trajectory defines what strategy must close, informed by external and internal analysis.",
      readFor:
        "Extract the steps from vision to value gap. Practise decomposing one gap into themes for Tesla, and note how analysis feeds the choice of themes.",
    },
    {
      reading: 3,
      keyIdea:
        "Operations has long aimed at scale and cost efficiency. Under radical uncertainty, Reeves and Job argue, its job becomes creating strategic flexibility: keeping options open, linking operations tightly to strategy, and adjusting plans from operating data while acting.",
      readFor:
        "Note what the authors mean by thinking while doing. Then ask what Tesla gives up when it keeps options open, and how a value-gap target should be revised as operating data arrives.",
    },
  ],
  discussion: [
    "Was Tesla’s survival in its early years the result of strategy, purpose or luck, and how would you tell the difference?",
    "Should a board fund a purpose-driven venture beyond the point at which its financial case has failed, and what would make that defensible?",
    "A broader mission gives strategy freedom but weakens focus. Where should Tesla draw that trade-off between transport and energy?",
    "Can a value gap be estimated honestly when the destination lies a decade away under radical uncertainty?",
    "When a founder’s values become the firm’s values, what happens to the firm when the founder’s judgement errs?",
  ],
  pitfalls: [
    {
      trap: "Treating a vision statement as public relations, written once and never tested against actual decisions.",
      better:
        "Check every major choice against purpose and values, and name the profitable options they rule out.",
    },
    {
      trap: "Fixing the strategy as firmly as the purpose, so the plan cannot adapt when conditions change.",
      better:
        "Hold purpose and values steady, keep goals stretching, and revise the means as evidence arrives.",
    },
    {
      trap: "Leaving ambition unquantified, so nobody knows how far short the current trajectory falls.",
      better:
        "Convert the vision into a stretch target, measure the value gap and assign its parts to owned themes.",
    },
  ],
  takeaways: [
    "Purpose and values form a fixed core; goals and strategies are meant to change.",
    "A value earns its name when the firm keeps it at a cost.",
    "Firms create value when willingness to pay exceeds cost, and strategy decides how much they capture.",
    "A vision becomes manageable when expressed as a value gap broken into owned strategic themes.",
  ],
  bridge: {
    from: "Session 01 contrasted Porter’s deliberate blueprint with Mintzberg’s emergent craft, asking what strategy is and how it is made.",
    to: "Session 03 turns outward to industry analysis and Porter’s five forces, asking how industry structure shapes how much value a firm can create and capture.",
  },
} satisfies SessionGuide;
