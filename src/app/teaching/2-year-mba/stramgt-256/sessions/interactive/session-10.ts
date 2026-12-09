import type { InteractivePack } from "./interactiveTypes";

export const session10Pack = {
  number: "10",
  firstPrinciples: [
    {
      premise:
        "Investors can spread risk by holding shares in many firms, at far lower cost than a corporation buying whole companies at a premium.",
      implication:
        "Diversification for risk reduction alone rarely creates value; the parent must offer something shareholders cannot replicate themselves.",
    },
    {
      premise:
        "Know-how, brands and infrastructure can often serve several uses without being used up.",
      implication:
        "Economies of scope are possible, but only if the shared resource is significant and coordination costs stay below the savings.",
    },
    {
      premise:
        "Contracts are incomplete, people are boundedly rational and some partners act opportunistically when they can.",
      implication:
        "Where investments are specific to a relationship, ownership or close alliances may govern exchange more cheaply than open markets.",
    },
    {
      premise:
        "Hierarchy has its own costs: weaker incentives, bureaucracy and overloaded decision-makers.",
      implication:
        "The firm’s boundary sits where the cost of organising one more activity internally matches the cost of using the market.",
    },
  ],
  socratic: [
    {
      question:
        "Amazon’s retail business and a stand-alone cloud company could each be listed separately. Why might owning both under one roof be worth more than the two apart?",
      hint: "Ask what one business has that the other could use, and whether it could simply be bought on a market.",
      reasoning:
        "Value from joint ownership must come from something the businesses share or transfer that contracts cannot supply cheaply: infrastructure, know-how, customer data or a brand. If each could buy what it needs from the market at fair prices, combining them adds coordination costs without benefit, and investors could simply hold both shares.",
    },
    {
      question:
        "Suppose a corporation’s only argument is that its businesses’ profits move in different cycles, smoothing earnings. Who benefits, and could they get this more cheaply?",
      hint: "Compare an acquisition’s control premium with an investor’s cost of buying one more share.",
      reasoning:
        "Smoother earnings may comfort managers, but shareholders can diversify by holding several stocks at trivial cost. A firm buying whole companies pays a control premium and adds overhead. Pure portfolio logic therefore creates value only where the parent allocates capital or managerial talent better than external markets, for example where capital markets are thin or talent is scarce.",
    },
    {
      question:
        "If synergy is the justification, how would you test a specific synergy claim before an acquisition is approved?",
      hint: "Porter offers three tests: one about the industry, one about the price, one about the link.",
      reasoning:
        "Apply Porter’s three tests. Is the target industry structurally attractive? Does the cost of entry, including any premium, leave future profits for the buyer? Will the unit or the corporation gain competitive advantage through a named shared activity or transferred skill? A claim that fails any one test destroys value, even if the target is a good business.",
    },
    {
      question:
        "Why would a firm design its own custom chips or run its own logistics rather than buy from specialist suppliers with greater scale?",
      hint: "Consider what happens after you commit to an input built around your system that only one supplier can provide.",
      reasoning:
        "Specialists may be cheaper on paper, but when an input is specific to the buyer’s systems, needed frequently and subject to uncertain requirements, contracts cannot cover every contingency. Once the buyer commits, the supplier gains bargaining power and can hold it up. Internalising removes that hazard and protects proprietary knowledge, at the price of bureaucracy and lost market discipline. Transaction costs, not production costs alone, decide.",
    },
    {
      question:
        "Where does this logic stop? When should a firm with a strong core competence refuse to enter a market that competence could serve?",
      hint: "Revisit the costs of hierarchy and Porter’s attractiveness and cost-of-entry tests.",
      reasoning:
        "A competence that can reach a market does not make entry wise. If the industry is structurally unattractive, entry is priced to absorb future profits, or the new business needs a different operating model whose coordination costs swamp the shared benefit, the firm should license, ally or stay out. Administrative costs grow with scope, so each extension must earn its place.",
    },
  ],
  simulation: {
    title: "Kirana Cart draws its boundaries",
    role: "You lead corporate strategy at Kirana Cart, a fast-growing Indian online grocery platform.",
    brief:
      "Kirana Cart, a fictional company, delivers groceries within hours across fifteen Indian cities from dark stores it operates. Its strengths are demand forecasting for perishable goods and a dense last-mile delivery network. Cash flow in its largest cities is now positive, and the board wants growth. Bankers are pitching acquisitions, the founders want to enter adjacent businesses, and suppliers are uneasy about Kirana Cart’s growing bargaining power. Over three rounds you must decide which activities belong inside the company, which should be reached through contracts or alliances, and which should be left alone.",
    rounds: [
      {
        situation:
          "An investment bank proposes acquiring a profitable regional cement manufacturer at a substantial premium. Its earnings cycle differs from grocery, and the bank argues the combination would smooth Kirana Cart’s profits and reassure investors. The cement firm shares no customers, technology or logistics with grocery delivery.",
        options: [
          {
            choice:
              "Acquire the cement firm to diversify earnings and reduce overall corporate risk.",
            outcome:
              "Earnings become smoother, but shareholders could have diversified by buying cement shares themselves. The premium transfers value to the seller, management attention splits across an unfamiliar business, and investors mark the combined firm down for an acquisition that adds nothing to either unit.",
            points: 0,
            principle: "Portfolio logic fails where capital markets work",
          },
          {
            choice:
              "Decline: the deal fails the cost-of-entry and better-off tests because no activity or skill is shared.",
            outcome:
              "The board worries briefly about missing growth, but capital stays available for businesses where forecasting and delivery skills add value. Investors read the refusal as discipline, and the firm avoids paying a premium for diversification shareholders can obtain far more cheaply.",
            points: 3,
            principle: "Porter’s three tests of diversification",
          },
          {
            choice:
              "Take a minority financial stake in the cement firm to earn returns without operational involvement.",
            outcome:
              "Less capital is at risk than in a full acquisition, but the stake still offers nothing shareholders could not buy on the stock market. It ties up cash and board time while giving neither business any competitive advantage.",
            points: 1,
            principle: "Diversification needs a value-adding mechanism",
          },
        ],
      },
      {
        situation:
          "Kirana Cart’s private-label staples come from contract manufacturers. One supplier makes a fortified flour blend to Kirana Cart’s own specification on machinery adapted for it. Renewal talks are tense: the supplier knows switching would take months and is demanding a steep price rise. Quality complaints have also begun to appear.",
        options: [
          {
            choice:
              "Put the flour blend out to open tender each season and switch to the cheapest bidder.",
            outcome:
              "Prices fall briefly, but new suppliers lack the adapted machinery and specification know-how. Quality varies, complaints rise and every switch costs months of qualification. A highly specific input behaves badly as an arm’s-length market transaction.",
            points: 1,
            principle: "Asset specificity raises market contracting costs",
          },
          {
            choice:
              "Acquire or build dedicated capacity for the specific blend, while buying standard staples on the open market.",
            outcome:
              "Owning the specific asset removes the hold-up threat and gives control over quality and reformulation. Standard staples stay with the market, where competition keeps prices honest. Administrative costs rise modestly but are confined to the one exchange where contracting failed.",
            points: 3,
            principle: "Internalise where asset specificity invites hold-up",
          },
          {
            choice:
              "Integrate into manufacturing every private-label product, standard and specialised alike.",
            outcome:
              "Hold-up on the flour blend disappears, but the firm now runs plants making commodity goods that markets supplied efficiently. Fixed costs rise, flexibility falls and managers new to manufacturing struggle, eroding the cost position integration was meant to protect.",
            points: 1,
            principle: "Hierarchy carries its own costs",
          },
        ],
      },
      {
        situation:
          "Kirana Cart’s forecasting models and last-mile network now lead its cities. Three expansion proposals reach the board: delivering pharmacy products, launching a branded fashion label, or licensing its forecasting software widely to other retailers. Pharmacy is regulated but growing; fashion has thin margins and fast-changing trends unlike perishable groceries.",
        options: [
          {
            choice:
              "Enter pharmacy delivery through existing dark stores and riders, partnering with licensed pharmacists for regulated dispensing.",
            outcome:
              "Pharmacy orders share stores, riders and demand forecasting, so the activity-sharing benefit is real and entry costs are moderate. Partnering for dispensing avoids building regulated expertise where contracts work well. Delivery cost per order falls as baskets grow.",
            points: 3,
            principle: "Activity sharing, with ally-or-make judgement",
          },
          {
            choice:
              "Launch the fashion label, because the brand is well known and the board wants growth.",
            outcome:
              "Fashion needs design, trend-reading and returns handling the firm does not have, and its forecasting skill for perishables transfers poorly. Brand awareness alone does not make the unit better off. Losses mount and management attention drifts from the core.",
            points: 0,
            principle: "Relatedness must be operational, not cosmetic",
          },
          {
            choice: "License the forecasting software to other retailers for fee income.",
            outcome:
              "Fees arrive quickly, but rivals gain the capability that differentiates Kirana Cart. The competence that underpins future businesses becomes a commodity in the market, and the firm trades a durable advantage for modest income.",
            points: 1,
            principle: "Protect the core competence",
          },
        ],
      },
    ],
    debrief:
      "Each round tested one idea: scope must be earned. The cement deal offered only risk reduction, which shareholders can buy more cheaply, so it failed Porter’s tests. The flour blend showed that transaction costs, not a preference for ownership, set boundaries: internalise the specific, buy the standard. Pharmacy delivery passed because it shares significant activities and draws on a real competence, while an alliance handled the regulated part. Licensing the forecasting tool would have sold the competence that makes the firm distinctive.",
  },
  quiz: [
    {
      stem: "A diversified Indian firm argues that buying an unrelated business will lower the volatility of its earnings. Where investors can cheaply buy shares in both firms, what is the strongest objection?",
      options: [
        "Unrelated businesses are always less profitable than related ones",
        "Earnings volatility does not matter to lenders",
        "Shareholders can diversify themselves, so the premium buys nothing they cannot create",
        "The firm automatically loses its business-level strategy",
      ],
      answer: 2,
      explanation:
        "Risk reduction is a benefit shareholders can obtain through their own portfolios at very low cost, so paying a control premium for it transfers value to the seller. The tempting claim that unrelated businesses are always less profitable overstates the case: the objection concerns the missing value-adding mechanism, not a universal rule.",
    },
    {
      stem: "Which acquisition most clearly passes Porter’s better-off test?",
      options: [
        "A bank buys an insurer and sells policies through its branches using existing customer relationships",
        "A steel firm buys a hotel chain because hotel margins are high",
        "A software firm buys a rival at a large premium to grow revenue",
        "A conglomerate buys a firm whose earnings cycle offsets its own",
      ],
      answer: 0,
      explanation:
        "The bank–insurer deal names a shared activity, branches and customer relationships, through which at least one unit gains advantage. High hotel margins speak only to the attractiveness test; with no operating link to steel, the hotel chain is no better off under its new parent.",
    },
    {
      stem: "A carmaker needs a battery cell engineered around its own vehicle platform; after costly retooling, only one supplier can make it. What does transaction-cost logic predict?",
      options: [
        "Spot-market buying, because specialist suppliers enjoy scale",
        "Spreading orders across many suppliers to increase competition",
        "No concern, because contracts can specify every contingency",
        "Integration or a tightly governed long-term alliance to manage hold-up risk",
      ],
      answer: 3,
      explanation:
        "High asset specificity and a single capable supplier create hold-up risk once the carmaker commits, and contracts cannot anticipate every change. Integration or a close alliance governs this better. Spot buying tempts because suppliers have scale, but those savings are lost to renegotiation and supply risk.",
    },
    {
      stem: "Prahalad and Hamel would most likely warn a firm against which move?",
      options: [
        "Investing in a capability that feeds several product lines",
        "Outsourcing the design skills that underpin several of its future products",
        "Selling a business unrelated to any of its competences",
        "Allocating resources around shared capabilities rather than business units",
      ],
      answer: 1,
      explanation:
        "Core competences are collective learning that feeds many end products; outsourcing them may cut cost today but hollows out future options. Selling an unrelated business can look like a loss of scope, yet it is consistent with competence logic because that business draws on no shared capability.",
    },
    {
      stem: "Amazon’s advertising business sells placements on its retail site, drawing on shopper traffic and purchase behaviour. Which concept best explains why it may be worth more inside Amazon than as a stand-alone firm?",
      options: [
        "Portfolio management of uncorrelated cash flows",
        "Restructuring an undermanaged business",
        "Activity sharing of customer traffic and purchase data with retail",
        "Economies of scale in physical warehousing",
      ],
      answer: 2,
      explanation:
        "Advertising draws on traffic and purchase data generated by retail, a shared activity a stand-alone advertising firm could not easily obtain. Portfolio logic is the tempting alternative, but uncorrelated cash flows would not explain why joint ownership outperforms separate ownership; investors could hold both.",
    },
  ],
  badge: {
    name: "Boundary Architect",
    description:
      "Justifies each business in a portfolio by naming how the parent adds value, and where markets work better.",
  },
} satisfies InteractivePack;
