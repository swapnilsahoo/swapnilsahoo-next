import type { SessionGuide } from "../sessionGuideTypes";

export const session13Guide = {
  number: "13",
  question:
    "Why do firms diversify, and when does entering a new business create advantage rather than mere size?",
  summary:
    "Firms diversify for many reasons, but only some of them create value that shareholders could not create for themselves. This session separates value-creating motives from managerial ones and tests when related or unrelated diversification produces a lasting corporate advantage.",
  hook: "Growth is a motive; value creation is a test.",
  provocations: [
    "If an investor can spread risk across a hundred companies for almost nothing, why should a CEO be rewarded for spreading it across ten businesses?",
    "Amazon sells groceries, cloud computing and advertising, and is building satellite broadband. Which of these businesses would be worse off if it were sold tomorrow, and why?",
  ],
  whyItMatters: [
    "Diversification is the corporate decision most often justified by the wrong argument. Boards approve entries because a market is growing, because cash is idle or because earnings will look steadier. None of these reasons, on its own, gives the new business an advantage over specialists who are already there.",
    "As a manager, investor or adviser, you will be asked to back or challenge such moves. The useful skill is not listing motives but asking what the corporate owner adds that the market cannot supply, and what the extra complexity costs. Amazon makes the question unavoidable: its range looks unfocused, yet several of its businesses clearly depend on one another.",
  ],
  objectives: [
    "Distinguish value-creating motives for diversification from managerial and risk-reduction motives that rarely benefit shareholders.",
    "Explain how economies of scope, shared resources and core competences create advantage across related businesses.",
    "Apply Porter’s attractiveness, cost-of-entry and better-off tests to a proposed diversification move.",
    "Evaluate when unrelated diversification can add value, including in markets with weak institutions.",
    "Judge whether each Amazon business is stronger inside the corporation than it would be on its own.",
  ],
  coreIdeas: [
    {
      title: "Motives: whose interest does growth serve?",
      paragraphs: [
        "Firms diversify to grow, to use spare resources, to gain market power, to reduce risk or to escape a declining core. Some motives create economic value; others mainly serve managers. Larger firms tend to pay their executives more and give them more status, so agency theory predicts more diversification than owners would choose, especially when free cash flow is high.",
        "Edith Penrose offered a more generous account: firms accumulate knowledge, people and capabilities that are not fully used, and spare capacity pushes them to grow. That explains why firms diversify, but not whether doing so pays. A motive becomes a strategy only when it is tied to an advantage in the new market.",
      ],
      inPractice:
        "Amazon’s Fire Phone drew on the company’s cash, brand and engineering talent, yet it gave buyers no clear reason to prefer it over established handsets. Spare resources made the entry possible, but they did not make it advantageous.",
    },
    {
      title: "Why risk reduction is a weak argument",
      paragraphs: [
        "Combining businesses whose cash flows move differently makes corporate earnings smoother. Shareholders, however, can diversify their own portfolios cheaply and can choose the mix they want. A firm that buys unrelated businesses to reduce risk is selling investors something they already have, usually after paying an acquisition premium.",
        "The argument has limits. Smoother cash flows can lower the chance of financial distress, protect specific investments by employees and suppliers, and ease borrowing. Where capital and labour markets work poorly, a diversified group can supply finance, talent and reputation that independent firms cannot easily buy. Khanna and Palepu’s institutional voids explain why business groups remain common in India.",
      ],
      inPractice:
        "A conglomerate that buys a hotel chain because hotel demand moves differently from its cement business steadies its earnings. An investor holding both listed companies already had that protection and paid no premium for it.",
    },
    {
      title: "Where advantage across businesses comes from",
      paragraphs: [
        "Related diversification can create value through economies of scope: two businesses sharing a resource produce more cheaply or better than two separate firms. The resource must be hard to sell or rent through a contract, such as tacit knowledge, customer data or an integrated logistics network; otherwise a specialist could buy it too. This is where transaction-cost reasoning returns.",
        "Prahalad and Hamel’s core competence offers a deeper version: collective know-how that gives access to many markets and is hard to imitate. Unrelated firms rely instead on general management, restructuring skill or an internal capital market that allocates cash better than outside investors would. Each source must outweigh the coordination costs it adds.",
      ],
      inPractice:
        "Disney’s characters move from films into theme parks, merchandise and streaming, and a successful film raises demand in each of the others. Disney licenses much of its merchandise to other firms but runs most of its parks itself, where the experience depends on close control of how the characters appear.",
    },
    {
      title: "Three tests and the diversification discount",
      paragraphs: [
        "Porter set three tests for any diversification move. The attractiveness test asks whether the industry is structurally profitable. The cost-of-entry test asks whether entry costs will absorb the future profits. The better-off test asks whether the new unit or the existing corporation gains a real advantage from the link. Most failed moves pass the first and ignore the third.",
        "Studies of listed firms have often found that diversified companies trade below the combined value of comparable specialists, although some of this discount reflects which firms choose to diversify. A common reading is an inverted U: moderate, related diversification tends to outperform both a single business and a sprawling conglomerate.",
      ],
      inPractice:
        "Buying Whole Foods gave Amazon physical stores and a grocery supply chain. The better-off test asks whether Prime, delivery and grocery operations improved one another, not whether grocery was a large market.",
    },
  ],
  framework: {
    title: "Diversification motive screen",
    intro:
      "For each motive, ask what creates value and what signal shows it is only serving growth for its own sake.",
    columns: ["Motive", "Source of value", "Creates value when", "Warning sign"],
    rows: [
      [
        "Economies of scope",
        "Shared activities or assets lower cost or raise willingness to pay",
        "The shared resource is hard to obtain through contracts",
        "Synergies stated but no activity actually shared",
      ],
      [
        "Core competence transfer",
        "Know-how improves performance in a new market",
        "The competence matters to customers in that market",
        "The competence is generic, such as “good management”",
      ],
      [
        "Internal capital market",
        "Head office allocates cash and talent better than outside investors",
        "External capital and talent markets are weak or poorly informed",
        "Strong businesses subsidise weak ones indefinitely",
      ],
      [
        "Market power",
        "Bundling or cross-subsidy across markets",
        "Customers value the bundle and competition law permits it",
        "Gains depend on behaviour regulators are likely to challenge",
      ],
      [
        "Risk reduction",
        "Smoother corporate cash flows",
        "Distress costs or institutional voids are significant",
        "Shareholders could diversify more cheaply themselves",
      ],
      [
        "Growth and size",
        "None by itself",
        "Linked to one of the sources above",
        "Executive pay and status rise with size, not returns",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon began as an online bookseller and now spans general retail, third-party marketplace services, Prime subscriptions, cloud computing through AWS, advertising, grocery through Whole Foods, devices, streaming, healthcare through One Medical, custom chip design and the Amazon Leo satellite broadband network (formerly Project Kuiper). Critics see an unfocused conglomerate; supporters see businesses built on shared infrastructure, data and customer relationships.",
      "Amazon has also exited moves that did not work, including the Fire Phone and its physical bookstores. The case asks whether the company’s range reflects a coherent corporate advantage or growth that outruns the logic connecting its businesses.",
    ],
    prepare: [
      "Classify each major Amazon business as related or unrelated to the core, and name the specific resource or activity it shares, if any.",
      "Apply Porter’s better-off test to AWS, advertising, Whole Foods, One Medical and Amazon Leo. Which pass most clearly?",
      "Identify which motives, value-creating or managerial, best explain the healthcare and satellite moves.",
      "Argue whether investors would value Amazon more if AWS were a separate company, and what that separation would cost both sides.",
      "Propose one business Amazon should exit and justify your choice with the session’s tests.",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "The dominant rationale for diversification has shifted over the decades, from general management skill to portfolio planning, restructuring, synergy and core competence. Each rationale proved incomplete in practice; lasting value depends on the fit between the corporate parent and its businesses.",
      readFor:
        "Trace each era’s logic and why it failed. Then judge which rationale fits Amazon best, and ask which current orthodoxy might look wrong in hindsight.",
    },
  ],
  discussion: [
    "Which Amazon businesses would be worth more as independent companies, and what evidence would convince you?",
    "Is healthcare a related diversification for Amazon because it shares customers and logistics, or unrelated because its core capabilities differ?",
    "Should Amazon keep funding a long-horizon bet such as Amazon Leo if it means lower returns to shareholders for years? What are you trading off?",
    "When institutions in India mature, should diversified business groups narrow their scope, or have they built advantages that outlast the voids?",
    "Is the diversification discount evidence that diversification destroys value, or evidence of which firms choose to diversify?",
  ],
  pitfalls: [
    {
      trap: "Treating a growing, profitable industry as reason enough to enter it.",
      better:
        "Apply the cost-of-entry and better-off tests; attractive industries draw entrants whose costs absorb the profits.",
    },
    {
      trap: "Calling any shared brand or customer base a synergy.",
      better:
        "Name the specific activity or asset shared, show it is hard to contract for, and estimate the coordination cost.",
    },
    {
      trap: "Defending unrelated diversification as risk reduction for shareholders.",
      better:
        "Ask whether investors could diversify more cheaply themselves, and whether institutional voids or distress costs change the answer.",
    },
  ],
  takeaways: [
    "Diversification creates value only when the corporation adds something the market cannot supply to each business.",
    "Risk reduction and growth are weak motives unless weak institutions or distress costs make them matter.",
    "Related diversification works when shared resources are hard to trade and worth more than the coordination they require.",
    "Porter’s better-off test is the hardest and most often ignored of the three.",
    "Judge Amazon business by business, not by asking whether the whole looks focused.",
  ],
  bridge: {
    from: "Sessions 11 and 12 extended the firm’s boundaries along the value chain and across borders, using transaction costs and the integration–responsiveness trade-off.",
    to: "Session 14 asks how a corporate parent manages many businesses and their linkages, and why business groups persist where markets are imperfect.",
  },
} satisfies SessionGuide;
