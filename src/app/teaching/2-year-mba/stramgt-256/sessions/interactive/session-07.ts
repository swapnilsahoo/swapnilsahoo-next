import type { InteractivePack } from "./interactiveTypes";

export const session07Pack = {
  number: "07",
  firstPrinciples: [
    {
      premise:
        "Rules and contracts cannot specify every action; most decisions are made where no rule applies and no supervisor is watching.",
      implication:
        "Shared assumptions, not formal plans, decide much of how strategy is executed, so culture is part of the strategy.",
    },
    {
      premise:
        "People respond to what is rewarded and to what powerful people visibly care about, more than to what is said.",
      implication:
        "Leaders shape culture through incentives, promotions and attention; stated values without matching signals are discounted.",
    },
    {
      premise:
        "Norms built over years of shared experience are hard to observe, codify or transplant.",
      implication:
        "A fitting culture can sustain advantage, and an ill-fitting one is slow and costly to change.",
    },
    {
      premise:
        "Executives interpret ambiguous environments through their own experience and values.",
      implication:
        "Strategic choices reflect who leads, so the composition and blind spots of the top team are strategic variables.",
    },
  ],
  socratic: [
    {
      question:
        "Two firms announce identical strategies and hire equally able people. Why might one execute far better than the other?",
      hint: "Think about what employees do in the many moments the plan does not cover.",
      reasoning:
        "A plan covers a small fraction of daily decisions. The rest are made by people applying shared assumptions about what matters and what is safe. If those assumptions favour the behaviour the strategy needs, execution is cheap and fast; if not, every step must be supervised or pushed. Identical strategies on paper become different strategies in practice because culture fills the gaps.",
    },
    {
      question:
        "If culture fills those gaps, what can a leader do to shape it, given that announcing new values rarely changes behaviour?",
      hint: "Ask what employees watch more closely than speeches.",
      reasoning:
        "Employees infer the real rules from signals that carry a cost: who is promoted, what is funded, which breaches are punished, where leaders spend time. Changing those signals changes the payoff to behaviour, and repeated behaviour becomes assumption. This is the alignment work Kotter places at the centre of leadership: getting people to interpret a direction the same way, not merely informing them of it.",
    },
    {
      question:
        "Groysberg and colleagues describe eight culture styles. Why would they insist that none is universally best?",
      hint: "Consider what each style makes easy and what it makes hard.",
      reasoning:
        "Each style is a bundle of trade-offs. A results culture drives achievement but can erode collaboration; an order culture gives reliability but slows adaptation; a learning culture supports innovation but can lose focus. Value comes from fit: the style must produce the behaviours that the strategy and environment demand. Judging a culture in the abstract, without asking what it is for, is a category error.",
    },
    {
      question:
        "Which of Patagonia’s choices would a rival with a conventional growth culture find hardest to copy, and why?",
      hint: "Look for choices that look irrational unless you hold Patagonia’s assumptions.",
      reasoning:
        "Urging customers to repair rather than replace, or accepting slower growth to protect environmental standards, looks costly to a firm optimising short-term sales. A rival can imitate the marketing but not the shared belief that makes employees and customers treat these choices as authentic. The advantage lies in consistency across many decisions, which is socially complex and therefore hard to imitate.",
    },
    {
      question: "When does a strong, well-fitting culture become a liability?",
      hint: "Think about what happens to fit when the environment moves but the culture does not.",
      reasoning:
        "Fit is relative to a strategy and an environment. When technology, customers or competition shift, the same shared assumptions that made execution easy start filtering out new options and slowing response. Strong cultures resist change because they are strong. Leaders then face the hardest judgement: adapt the strategy to the culture, or spend the time and credibility needed to change the culture.",
    },
  ],
  simulation: {
    title: "Purpose Under Pressure at Shikhar Outdoor",
    role: "You lead Shikhar Outdoor, an Indian trekking and outdoor gear company, as its newly appointed chief executive.",
    brief:
      "Shikhar Outdoor, founded in Bengaluru two decades ago, sells durable trekking gear across India and to a small export market. Its culture prizes craftsmanship, repair over replacement and candour: engineers can halt production over quality concerns, and the founder still answers customer letters. Margins are healthy but growth has slowed, and the board, which now includes a private equity investor, wants faster expansion. A larger fast-fashion rival has launched cheaper look-alike products. You have twelve months to set a direction the organisation will actually follow.",
    rounds: [
      {
        situation:
          "The investor proposes a lower-priced line made by contract manufacturers, sold through a quick-commerce platform, with sales bonuses tied to unit volume. Long-serving engineers say the line breaks the repair promise. Sales staff are enthusiastic. You must decide before the annual plan is locked.",
        options: [
          {
            choice: "Approve the line as proposed, with volume-based bonuses for the sales team.",
            outcome:
              "Revenue rises quickly, but engineers read the decision as proof that the repair promise is negotiable. Returns increase, two senior engineers leave and customers notice uneven quality. The firm now runs two contradictory cultures under one brand.",
            points: 0,
            principle: "Incentives reveal the real values more than statements do.",
          },
          {
            choice: "Reject the growth plan and publicly reaffirm the founder’s values.",
            outcome:
              "Engineers are reassured, but the board loses confidence and the cheaper rival takes first-time trekkers. Protecting culture by refusing to choose leaves the strategic problem unsolved and weakens your authority to lead change later.",
            points: 1,
            principle: "Leadership copes with change; preserving culture is not a strategy.",
          },
          {
            choice:
              "Design growth that fits the culture: a durable entry line repairable in Shikhar’s network, with bonuses tied to customer lifetime value.",
            outcome:
              "Growth is slower than the investor wanted but credible. Engineers help design the line, sales staff gain a story rivals cannot copy, and incentives reward behaviour consistent with the brand. Direction, incentives and culture now point the same way.",
            points: 3,
            principle:
              "Align strategy, incentives and culture rather than forcing one over another.",
          },
        ],
      },
      {
        situation:
          "Six months in, your top regional sales manager, who delivers the largest numbers, is found to have pressured dealers into misleading customers about repair coverage. Several managers privately argue he is too valuable to lose. Employees across the firm are watching how you respond.",
        options: [
          {
            choice: "Give him a private warning and keep him in post, given his results.",
            outcome:
              "Results hold for a quarter, but word spreads. Employees conclude that candour does not apply to high performers, and similar behaviour appears elsewhere. The values lose credibility at exactly the moment you need them.",
            points: 0,
            principle: "Tolerated violations define culture more than espoused values.",
          },
          {
            choice: "Launch a company-wide ethics training programme without acting on his case.",
            outcome:
              "The training is well produced, but employees notice that nothing happened to the manager. A programme without consequences reads as theatre and slightly lowers trust in whatever leadership says next time.",
            points: 1,
            principle: "Stated values without matching action are discounted.",
          },
          {
            choice:
              "Remove him from the role, explain why openly, and fix the dealer incentives that encouraged the behaviour.",
            outcome:
              "You lose short-term revenue in his region. Employees see that the values bind everyone, and fixing the incentives addresses the system rather than only the individual. Trust in leadership rises and dealers recalibrate.",
            points: 3,
            principle: "Costly, visible signals and system fixes shape culture.",
          },
        ],
      },
      {
        situation:
          "European buyers now want Shikhar products, but they require certified supply-chain data and fast, standardised delivery. Your craft culture handles bespoke quality well and resists rigid process. Engineers warn that standardisation will kill the spirit of the company. You must decide how to pursue the opportunity.",
        options: [
          {
            choice:
              "Build an export unit with process and compliance norms, led by a respected engineer, while keeping craft autonomy in product development.",
            outcome:
              "The export unit meets buyer standards and gains legitimacy because its leader carries the organisation’s trust. Product teams keep their autonomy. You matched culture to task and changed it only where the strategy demanded.",
            points: 3,
            principle:
              "Judge cultural fit by activity; change culture only where strategy requires.",
          },
          {
            choice:
              "Impose a strict process manual across the whole firm to meet export standards.",
            outcome:
              "Compliance improves on paper, but engineers feel overruled and creative problem solving declines in domestic lines too. You traded a fitting culture for a generic one without asking where each norm was needed.",
            points: 1,
            principle: "Culture change by decree breeds resistance and destroys strengths.",
          },
          {
            choice: "Decline the export opportunity because it does not fit who Shikhar is.",
            outcome:
              "The culture is preserved, but you let today’s norms veto a strategic opportunity without testing whether a fit was possible. A culture that cannot adapt turns from asset into constraint as markets move.",
            points: 0,
            principle: "Future fit matters; culture should not veto strategy unexamined.",
          },
        ],
      },
    ],
    debrief:
      "Each round tested whether direction, incentives and culture point the same way. In the first, growth that contradicted the culture split the firm, while growth designed around it was credible. In the second, your response to a high-performing violator defined the real values more than any statement could. In the third, the question was not whether to keep or change the culture but where each norm fits. Strong strategic leadership meant reading the culture accurately, sending costly signals and changing culture selectively, following Kotter’s alignment logic and Groysberg’s logic of fit.",
  },
  quiz: [
    {
      stem: "A well-run manufacturer meets every budget target but misses a shift to digital channels that rivals exploit. In Kotter’s terms, what best describes its problem?",
      options: [
        "It lacks management discipline in planning and control",
        "It is well managed but under-led: no one set a new direction",
        "Its culture is too weak to support any strategy",
        "Its industry structure has become unattractive",
      ],
      answer: 1,
      explanation:
        "Meeting budgets shows management is coping with complexity. Missing a shift in the environment is a failure to cope with change, which Kotter assigns to leadership. The tempting distractor blames management, but tighter control would only sharpen execution of the old plan rather than set a new direction.",
    },
    {
      stem: "A bank’s stated value is “customer first”, yet branch staff are paid on products sold per customer and managers publicly praise top sellers. Which evidence best reveals its actual culture?",
      options: [
        "The stated value, since it is the official position",
        "Employee survey responses about company values",
        "The strategy section of the annual report",
        "The incentive system and whom managers praise",
      ],
      answer: 3,
      explanation:
        "Culture lives in underlying assumptions, which people infer from costly signals such as pay and praise. Here those signals reward volume, so behaviour will follow volume. Survey answers are tempting but often echo espoused values, telling you what people think they should say rather than what governs behaviour under pressure.",
    },
    {
      stem: "Why can a culture that fits a firm’s strategy sustain advantage even when rivals understand it well?",
      options: [
        "It is socially complex and path-dependent, so understanding it does not enable copying it",
        "It is legally protected in the way a patent is",
        "It reduces the bargaining power of suppliers",
        "It guarantees employee loyalty whatever the pay",
      ],
      answer: 0,
      explanation:
        "Imitability depends on whether a rival can reproduce a resource, not whether it can describe it. Culture is built over time and embedded in many relationships and routines. The loyalty option tempts but overstates the case: culture influences commitment without guaranteeing it, and its value lies in coordinated behaviour.",
    },
    {
      stem: "A utility with a strong safety-and-order culture in its stable, regulated core wants to start a small rooftop-solar venture that must experiment quickly. What is the soundest approach for its new chief executive?",
      options: [
        "Transform the whole firm into a learning culture",
        "Abandon the venture as culturally incompatible",
        "Keep the core culture and give the venture distinct norms, leaders and metrics",
        "Make the venture adopt the core culture to keep the firm unified",
      ],
      answer: 2,
      explanation:
        "Fit is judged by activity. The core benefits from safety and order; the venture needs flexibility and learning. Transforming the whole firm is tempting but risks the reliability the core depends on and is slow and costly. Separating norms where strategy demands captures both fits.",
    },
    {
      stem: "According to upper echelons theory, how is a top team drawn entirely from finance most likely to respond to an ambiguous technological shift?",
      options: [
        "Interpret it neutrally, because executives analyse data objectively",
        "Frame it in financial terms and may underweight technical signals",
        "Delegate the decision entirely to engineers",
        "Ignore it, because finance executives avoid all risk",
      ],
      answer: 1,
      explanation:
        "Hambrick and Mason argue that executives interpret ambiguous situations through their experience and values, so a finance-heavy team will tend to see the shift in financial terms. The neutral option is tempting but contradicts the theory’s central claim; the last overstates it, since the bias lies in framing, not blanket risk avoidance.",
    },
  ],
  badge: {
    name: "Culture Cartographer",
    description:
      "Shows you can read a culture from behaviour and judge whether it will carry a strategy.",
  },
} satisfies InteractivePack;
