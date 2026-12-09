import type { InteractivePack } from "./interactiveTypes";

export const session13Pack = {
  number: "13",
  firstPrinciples: [
    {
      premise:
        "Investors can spread risk across many companies more cheaply and flexibly than a firm can by acquiring businesses.",
      implication:
        "Corporate diversification must create value that a portfolio of independent firms cannot, not merely smooth earnings.",
    },
    {
      premise:
        "Firms accumulate knowledge, data and capabilities with spare capacity that are hard to sell or rent through contracts.",
      implication:
        "Using these resources in new businesses can create economies of scope that only common ownership captures.",
    },
    {
      premise:
        "Managers’ pay, status and job security often rise with firm size rather than returns.",
      implication:
        "Diversification proposals need scrutiny for empire building, especially when free cash flow is plentiful.",
    },
    {
      premise:
        "Every additional business adds coordination, attention and complexity costs at the centre.",
      implication:
        "Benefits from linking businesses must exceed those costs, so too much diversification erodes value.",
    },
  ],
  socratic: [
    {
      question:
        "A firm buys a business whose profits rise when its own fall. Earnings become steadier. Who gains that shareholders could not obtain on their own?",
      hint: "Consider what it costs an investor to hold both companies’ shares directly.",
      reasoning:
        "Shareholders can hold both companies’ shares at little cost and without paying an acquisition premium, so smoother corporate earnings add little for them. Managers gain more, because their income and careers depend on one firm. Unless steadier cash flows reduce real distress costs or fill a missing market, risk reduction mainly transfers value to the seller through the premium rather than creating new value.",
    },
    {
      question:
        "So what must be true for two businesses to be worth more under one owner than as separate firms?",
      hint: "Think about something both use that a specialist could not simply buy.",
      reasoning:
        "They must share a resource or activity that lowers cost or raises willingness to pay, and that resource must be hard to obtain through a contract. Tacit know-how, customer data and integrated networks fit; a commodity input does not. If a contract could supply the benefit, a specialist could buy it and common ownership would add nothing. Economies of scope then justify combining the businesses.",
    },
    {
      question:
        "How would you turn that condition into a test a board could apply before approving an entry?",
      hint: "Separate the industry, the price of getting in and the link itself.",
      reasoning:
        "Porter’s three tests do this. The industry must be structurally attractive; the cost of entry must not absorb the expected profits; and either the new unit or the corporation must gain a real competitive advantage from the link. The third test applies the scope-economies condition directly. Attractive industries alone do not justify entry, because rivals see the same attraction and bid up entry costs.",
    },
    {
      question:
        "Apply the better-off test to AWS and to Amazon’s satellite broadband. Which link is stronger, and what would have to happen for the weaker one to pass?",
      hint: "Ask which assets each business actually draws from the rest of Amazon.",
      reasoning:
        "AWS grew from infrastructure and operating skills Amazon built for its own retail operations, so the link is strong and was tested internally first. Amazon Leo draws on capital, a large customer base and possibly AWS for connectivity, but the shared assets are thinner. It passes if bundling with Prime or AWS gives customers value rivals cannot match, or if Amazon’s scale lowers its costs.",
    },
    {
      question:
        "Tata and other Indian groups span unrelated industries yet have endured. Does this contradict the case against unrelated diversification?",
      hint: "Ask what independent firms could buy from markets in each setting.",
      reasoning:
        "Not necessarily. Where capital, talent and contract-enforcement markets are weak, a group can provide finance, managers and reputation that independent firms cannot easily buy. Khanna and Palepu call these institutional voids. The group’s advantage substitutes for missing markets, so it should shrink as those markets mature. The case against unrelated diversification holds best in economies with deep capital markets.",
    },
  ],
  simulation: {
    title: "Koravi Fresh: grow, link or narrow?",
    role: "You lead corporate strategy at Koravi Fresh, a listed grocery chain in South India.",
    brief:
      "Koravi Fresh runs over a hundred grocery stores across Tamil Nadu, Karnataka and Kerala. It built its own cold-chain warehouses and refrigerated fleet, and its loyalty programme holds years of household purchase data. Store growth is slowing as quick-commerce rivals expand. The board wants a new growth engine within three years. The company has cash on hand, a strong local brand and an experienced logistics team. Investors are watching whether management can grow without diluting returns.",
    rounds: [
      {
        situation:
          "Three proposals reach you. One uses the cold chain, one uses the loyalty data and one uses cash. Each promises revenue growth. You can back only one in the first year, and the board will judge your choice by the advantage it creates, not only its size.",
        options: [
          {
            choice:
              "Offer cold-chain warehousing and refrigerated transport to dairy, pharma and frozen-food brands in the region.",
            outcome:
              "Your fleet and warehouses now run fuller, lowering cost per delivery for both your stores and new clients. Specialists struggle to match your regional network density. The new business grows steadily and makes the grocery business cheaper to run.",
            points: 3,
            principle: "Economies of scope from a hard-to-trade shared asset",
          },
          {
            choice:
              "Launch consumer lending to loyalty members, using purchase data to assess credit.",
            outcome:
              "The data helps a little, but lending requires regulatory licences, risk skills and capital you lack. Fintech specialists price better and default losses rise. The business consumes management attention without strengthening the stores.",
            points: 1,
            principle: "A related-looking asset is not a transferable competence",
          },
          {
            choice:
              "Acquire a profitable regional hotel chain to balance earnings against grocery cycles.",
            outcome:
              "Earnings smooth slightly, but you paid a control premium for hotels that share nothing with grocery. Analysts note that investors could have bought hotel shares themselves. The share price falls relative to grocery peers.",
            points: 0,
            principle: "Risk reduction does not create value for shareholders",
          },
        ],
      },
      {
        situation:
          "The logistics business works. Pharmaceutical distribution in the region looks attractive: margins are healthy and demand is growing. A leading regional pharma distributor is for sale, and two private-equity bidders are interested. Your team could also build pharma-grade capability on your existing network.",
        options: [
          {
            choice:
              "Win the auction for the distributor, outbidding private equity to secure scale immediately.",
            outcome:
              "You win, but the price assumes every synergy is delivered. Integration is slow and much of the profit you expected flows to the seller through the premium. The attractive industry did not protect you from an expensive entry.",
            points: 1,
            principle: "Cost-of-entry test: entry price can absorb future profits",
          },
          {
            choice:
              "Upgrade selected warehouses to pharma-grade standards and pilot with two drug makers before expanding.",
            outcome:
              "Entry costs stay modest because you reuse existing assets and routes. The pilot shows where your network adds value and where it does not. You expand on evidence, keeping most of the gains rather than paying them to a seller.",
            points: 3,
            principle: "Pass attractiveness, cost-of-entry and better-off tests together",
          },
          {
            choice: "Stay out of pharma entirely and focus only on grocery clients.",
            outcome:
              "You avoid entry risk, but your network has spare capacity that pharma clients would value. A rival logistics firm enters instead, wins those clients and gains the density advantage you could have built.",
            points: 1,
            principle: "Unused resources with scope potential are a missed opportunity",
          },
        ],
      },
      {
        situation:
          "Five years later Koravi Fresh runs grocery, cold-chain logistics, pharma distribution and a small home-furnishings chain bought by a previous CEO. An activist investor argues the group trades at a discount to specialists and demands a full break-up at the next annual meeting.",
        options: [
          {
            choice:
              "Reject the activist and point to the group’s total revenue growth as proof the strategy works.",
            outcome:
              "Revenue growth does not answer the activist’s charge that the parts are worth more apart. The activist gains support from other shareholders, the discount persists and the board loses credibility on capital allocation.",
            points: 0,
            principle: "Growth is not evidence of corporate value added",
          },
          {
            choice: "Split into three independent companies as the activist demands.",
            outcome:
              "Separation removes the discount on furnishings, but grocery and logistics lose the shared fleet and density that lowered both businesses’ costs. Each company now pays for capacity it once shared.",
            points: 1,
            principle: "Breaking linked businesses destroys real scope economies",
          },
          {
            choice:
              "Apply the better-off test to each unit: keep grocery, logistics and pharma together, and sell home furnishings.",
            outcome:
              "You show investors which activities are shared and what they save. Selling furnishings removes the unit with no link and narrows the discount. The activist accepts a partial win and the core advantage stays intact.",
            points: 3,
            principle: "Judge the portfolio business by business with the better-off test",
          },
        ],
      },
    ],
    debrief:
      "The strongest choices tied each move to a resource that was hard to trade and worth sharing: the cold chain first, then the pharma pilot built on it. Lending and hotels relied on weak motives, a superficially related asset and risk reduction. The pharma auction showed that an attractive industry can still fail the cost-of-entry test. In the final round, neither defending growth nor a full break-up answered the real question: which businesses are better off together. Diversification creates value only where the corporate link adds more than it costs.",
  },
  quiz: [
    {
      stem: "A cement company with stable cash flows acquires a software firm to reduce the volatility of group earnings. Its shareholders already hold diversified portfolios. What is the strongest objection?",
      options: [
        "Software is a less attractive industry than cement",
        "Shareholders could reduce risk more cheaply themselves, so the premium transfers value to the seller",
        "Smoother earnings always lower the firm’s cost of capital",
        "Related diversification is illegal in regulated industries",
      ],
      answer: 1,
      explanation:
        "Investors can hold both companies’ shares at low cost, so the acquirer pays a premium for something shareholders already have. The tempting distractor, that smoother earnings lower the cost of capital, holds only when distress costs are significant; for a stable cement firm they are not, so it does not rescue the deal.",
    },
    {
      stem: "Which condition most clearly allows a shared resource to justify related diversification rather than a contract between independent firms?",
      options: [
        "The resource is a widely available input with many suppliers",
        "Both businesses are in growing industries",
        "The corporate parent has excess cash",
        "The resource is tacit know-how or data that is hard to sell or license",
      ],
      answer: 3,
      explanation:
        "If a resource could be bought or licensed through a contract, specialists could obtain it too and common ownership would add nothing. Tacit knowledge and proprietary data resist contracting. Growth in both industries is tempting but speaks only to attractiveness, not to the link between businesses.",
    },
    {
      stem: "A firm enters a highly profitable industry by acquiring its leader after a bidding war. Three years later returns on the acquisition are below its cost of capital. Which of Porter’s tests did it most likely fail?",
      options: [
        "The cost-of-entry test",
        "The attractiveness test",
        "The better-off test only",
        "None; the result reflects bad luck",
      ],
      answer: 0,
      explanation:
        "The industry was attractive, but a bidding war set a price that capitalised the future profits, leaving little for the buyer. That is a cost-of-entry failure. The better-off test may also be relevant, but the bidding war points most directly to an entry price that absorbed the gains.",
    },
    {
      stem: "An Indian business group operates in steel, telecoms, hotels and consumer goods. Which argument best explains how such unrelated diversification could still create value?",
      options: [
        "Unrelated businesses always share core competences",
        "Group size guarantees bargaining power with every supplier",
        "Weak capital and talent markets let the group supply finance, managers and reputation that independent firms lack",
        "Diversified firms are taxed at lower rates",
      ],
      answer: 2,
      explanation:
        "Khanna and Palepu argue that business groups fill institutional voids by acting as internal markets for capital, talent and trust. The tempting first option overstates the case: unrelated businesses rarely share competences, which is why the institutional explanation, not synergy, carries the argument.",
    },
    {
      stem: "Studies often find diversified firms trade at a discount to comparable specialists. Which interpretation is most defensible?",
      options: [
        "Diversification always destroys value, so firms should focus on one business",
        "Part of the discount may reflect which firms choose to diversify, so the cause is debated",
        "The discount proves investors misunderstand conglomerates",
        "The discount disappears once firms exceed a certain size",
      ],
      answer: 1,
      explanation:
        "Firms that diversify may already have weaker prospects, so the discount partly reflects selection rather than diversification itself. The tempting first option ignores this and the evidence that moderate, related diversification can outperform focus. The finding warns against unrelated sprawl, not against all diversification.",
    },
  ],
  badge: {
    name: "Portfolio Prosecutor",
    description:
      "You can test any diversification move for real value added, separating synergy from growth for its own sake.",
  },
} satisfies InteractivePack;
