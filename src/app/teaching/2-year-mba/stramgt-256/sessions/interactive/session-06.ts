import type { InteractivePack } from "./interactiveTypes";

export const session06Pack = {
  number: "06",
  firstPrinciples: [
    {
      premise:
        "A customer buys only if the value received exceeds the price, and a supplier sells only if the price covers its opportunity cost.",
      implication:
        "Value created is willingness to pay minus cost; advantage needs a wider gap than rivals, not merely a good product.",
    },
    {
      premise:
        "Returns above the competitive level attract imitators, and anyone with bargaining power over a scarce input seeks a share.",
      implication:
        "An advantage must be defended against imitation, substitution and holdup, or competition and bargaining will dissipate it.",
    },
    {
      premise:
        "Rivals act on expected profits, judged from what they can observe about your likely future behaviour.",
      implication:
        "Visible, hard-to-reverse commitments change rivals’ calculations before they move; cheap promises do not.",
    },
    {
      premise: "People and organisations relax effort when performance pressure eases.",
      implication:
        "Comfortable profits breed slack, so sustaining advantage needs internal discipline as well as external defence.",
    },
  ],
  socratic: [
    {
      question:
        "Two jacket brands charge the same price, yet one earns far more over time. What must differ between them?",
      hint: "Price is identical. Look at what sits above it and below it.",
      reasoning:
        "Either its costs are lower, or customers would pay more for it, so it sells more at full price and discounts less. Equal prices hide the difference. The right comparison is the whole wedge between willingness to pay and cost. Advantage is a wider wedge than the best rival’s, and price only decides how that wedge is shared with customers.",
    },
    {
      question: "Is that wider wedge something the firm owns, or something it occupies?",
      hint: "Would the gap survive if a better-run company stood in exactly the same spot?",
      reasoning:
        "Some wedges come from position: scarce locations, licences, scale in a market with room for few players, network effects. Any competent occupant would enjoy them. Others come from inside the firm: resources, capabilities and activities that fit together. The distinction matters because positions can be bought or stranded by market shifts, while internal sources depend on what the organisation keeps doing well.",
    },
    {
      question: "If a rival can see your wedge, why does it not simply copy it?",
      hint: "Think about time, knowledge and the rest of the rival’s own system.",
      reasoning:
        "Copying may need years of accumulated learning, the source may be causally ambiguous, or it may sit in a web of fitting activities the rival would have to rebuild while abandoning its own. Barriers to imitation are what turn a temporary gap into a sustained one. Without them, imitation closes the wedge as fast as rivals can act.",
    },
    {
      question: "Suppose no rival can copy you. Can you still lose the profit?",
      hint: "Who else besides competitors touches the value you create?",
      reasoning:
        "Yes. A substitute can meet the same need differently. Suppliers or key employees who control critical inputs can hold you up and bargain the surplus away. And the firm itself can drift into slack, letting costs rise because profits feel safe. Sustaining advantage means guarding against all four leaks, not imitation alone.",
    },
    {
      question: "Could you make rivals decide not to try at all?",
      hint: "What would they need to believe about your next move, and why would they believe it?",
      reasoning:
        "Deterrence works when a visible, irreversible commitment, such as sunk capacity or a scarce site already occupied, makes entry look unprofitable. Pre-emption takes limited positions first. Credibility comes from the cost of reversal: a rival believes you will fight because backing down would waste what you have already sunk.",
    },
    {
      question: "When does an irreversible commitment become a liability rather than a defence?",
      hint: "Consider what you know about the market, not just what rivals know about you.",
      reasoning:
        "Commitments lock you in. If the market is ambiguous, so nobody knows which positions will matter, a heavy early commitment may defend the wrong ground. Under volatility, buffers and modular investments help; under ambiguity, small experiments should come before large commitments. The value of irreversibility depends on the predictability of demand and the scarcity of the position.",
    },
  ],
  simulation: {
    title: "Defending the Repair Premium",
    role: "You lead strategy at Kestrel Ridge Outfitters, a Bengaluru-based outdoor apparel brand.",
    brief:
      "Kestrel Ridge sells technical jackets, packs and trekking wear to India’s growing community of hikers and travellers. Its prices sit well above mass-market brands and its margins are healthy. It offers a lifetime repair service from two workshops, buys recycled fabric from a single mill in Tiruppur, and has a loyal following of trekkers who post their repaired gear online. A large national sportswear retailer has noticed the growth of premium outdoor clothing and is weighing entry. The board wants to know whether Kestrel’s advantage is real and how to protect it.",
    rounds: [
      {
        situation:
          "The board asks you to explain the margin. Customers pay a clear premium over mass brands, but unit costs are also higher because of better fabric and the repair service. A consultant proposes ending free repairs to lift margins this year, arguing that customers buy the brand, not the service.",
        options: [
          {
            choice: "End free repairs and redirect the savings into advertising.",
            outcome:
              "Costs fall, but the feature that raised willingness to pay disappears. Repeat buyers drift to cheaper brands over the next few seasons, and the wedge narrows from the top. A durable source of willingness to pay was traded for a one-off saving.",
            points: 0,
            principle: "Advantage is the whole wedge, not the cost line alone.",
          },
          {
            choice:
              "Measure the repair-driven price premium against repair costs, and keep the service where it widens the wedge.",
            outcome:
              "The analysis shows repair customers buy more often and rarely wait for discounts; their premium exceeds the service’s cost. You keep repairs, drop low-value variants and give the board a wedge-based account of the margin it can defend.",
            points: 3,
            principle: "Value created equals willingness to pay minus cost.",
          },
          {
            choice: "Raise prices across the range, since customers already accept a premium.",
            outcome:
              "Some loyal buyers absorb the increase, but marginal buyers defect, and the wider price gap gives the retailer an easy opening. Margin rises briefly while the underlying wedge is unchanged, because price divides value rather than creating it.",
            points: 1,
            principle: "Pricing captures value; it does not create advantage.",
          },
        ],
      },
      {
        situation:
          "The retailer launches a private-label outdoor line at lower prices, advertising a repair promise and recycled fabric. It also approaches your Tiruppur mill for supply. The mill owner hints that your fabric prices will rise next year. Your community is watching how you respond.",
        options: [
          {
            choice: "Cut prices on core jackets to match the retailer and protect volume.",
            outcome:
              "You enter a price war with a rival that has greater scale and lower costs. Margins collapse, and the comparison shifts to price, where you have no edge. Funding the repair network and better fabric becomes harder each quarter.",
            points: 0,
            principle: "Do not fight on the rival’s strongest dimension.",
          },
          {
            choice:
              "Sign a multi-year exclusive contract with the mill, qualify a second supplier, and expand repair workshops and technician training.",
            outcome:
              "The contract and second source blunt the mill’s holdup threat and deny the retailer easy access to your fabric. More workshops deepen a capability that improves with use; the retailer’s repair promise lacks the skills and track record behind yours. The wedge holds.",
            points: 3,
            principle: "Commitments and compounding capabilities answer holdup and imitation.",
          },
          {
            choice: "Spend heavily on publicising your sustainability story to stand apart.",
            outcome:
              "Messaging helps at the margin, but claims are cheap for the retailer to copy, and the supply exposure remains open. You defended the most imitable part of the advantage while leaving the holdup threat untouched.",
            points: 1,
            principle: "Claims are imitable; underlying activity systems are harder to copy.",
          },
        ],
      },
      {
        situation:
          "Trekking traffic is growing in two Himalayan towns where only a handful of retail sites sit near the main trailheads. You could commit capital now to repair-and-retail hubs there. The long-run trend looks steady, but year-to-year visitor numbers swing with weather and travel conditions.",
        options: [
          {
            choice: "Wait two years until demand is proven, then decide.",
            outcome:
              "Waiting avoids risk but surrenders the scarce sites. The retailer takes the best trailhead locations, and when you arrive the positions that mattered are gone. You preserved flexibility in a market where the key positions were limited.",
            points: 1,
            principle: "Pre-emption matters when positions are scarce.",
          },
          {
            choice:
              "Lease the best trailhead sites now with modest, modular hubs that can expand as traffic grows.",
            outcome:
              "You pre-empt the scarce positions while limiting irreversible spend. Your visible presence makes a second outdoor store look uneconomic in towns this size. Modular design absorbs the swings in yearly traffic without stranding capital.",
            points: 3,
            principle: "Pre-empt scarce positions; size commitments to the uncertainty.",
          },
          {
            choice: "Build large flagship stores in both towns at once to overwhelm any entrant.",
            outcome:
              "The commitment deters, but it is oversized. A weak season leaves expensive stores half-empty and drains cash the core business needs. A smaller commitment would have secured the same sites at far lower risk.",
            points: 1,
            principle: "Irreversibility is a liability when demand is volatile.",
          },
        ],
      },
    ],
    debrief:
      "Round 1 tested whether you saw advantage as a wedge between willingness to pay and cost, rather than a margin to raise by cutting or pricing. Round 2 tested sustainability: the retailer threatened imitation and the mill threatened holdup, and only commitments plus a compounding capability answered both. Round 3 tested pre-emption under volatility: scarce positions reward early movers, but the size of the commitment should match what you know about demand. The strongest choices protected the source of value, not this year’s profit.",
  },
  quiz: [
    {
      stem: "Two firms sell similar backpacks at the same price. Customers would pay more for Firm A’s, but A’s unit costs are higher by the same amount. What follows?",
      options: [
        "Firm A has a differentiation advantage",
        "Firm B has a cost advantage",
        "Neither has an advantage, because their wedges are equal",
        "Firm A has an advantage because customers prefer it",
      ],
      answer: 2,
      explanation:
        "Advantage is a wider wedge between willingness to pay and cost than rivals achieve. A’s higher willingness to pay is exactly offset by higher cost, so the wedges match. The tempting answer, a differentiation advantage for A, looks only at the willingness-to-pay side and ignores what the premium costs.",
    },
    {
      stem: "A firm earns superior margins from a patented process. A start-up launches a different technology that meets the same customer need more cheaply without touching the patent. Which threat is this?",
      options: ["Imitation", "Holdup", "Slack", "Substitution"],
      answer: 3,
      explanation:
        "Substitution means a different offering meets the same need, bypassing the source of advantage rather than copying it. Imitation is the tempting distractor, but imitation replicates the source itself, which the patent blocks. The patent offers no defence against a substitute.",
    },
    {
      stem: "An incumbent wants to discourage a rival from entering its regional market. Which move is most likely to deter entry?",
      options: [
        "A large, visible, sunk capacity investment that would be costly to reverse",
        "A press statement promising to cut prices if anyone enters",
        "A flexible lease on new capacity that can be cancelled at short notice",
        "A confidential plan to expand next year",
      ],
      answer: 0,
      explanation:
        "Deterrence needs a commitment rivals can see and believe. Sunk, visible capacity is credible because reversing it is expensive. The press statement is tempting but cheap talk: a rival expects the incumbent to back down once entry happens, because the threat costs nothing to abandon.",
    },
    {
      stem: "Star engineers at a software firm know they are essential and negotiate pay that absorbs most of the firm’s above-average profits. In Ghemawat and Pisano’s terms, what is happening?",
      options: ["Imitation", "Slack", "Holdup", "Substitution"],
      answer: 2,
      explanation:
        "Holdup occurs when a party controlling a critical input bargains away the surplus the firm creates. The value still exists, but the firm does not keep it. Slack is tempting, yet slack is internal drift in cost or effort, not deliberate bargaining by a stakeholder with power.",
    },
    {
      stem: "A retailer could lock up sites in a new product category where nobody yet knows what customers will want or which locations will matter. Following Bennett and Lemoine, what is the best approach?",
      options: [
        "Commit heavily now to secure every attractive site",
        "Run small experiments to learn which positions matter before committing",
        "Build inventory buffers to absorb swings in demand",
        "Restructure the organisation and hire more specialists",
      ],
      answer: 1,
      explanation:
        "This is ambiguity: cause and effect are unclear, so experimentation is the fitting response. Heavy pre-emption is tempting, but committing before learning which positions matter risks locking in the wrong ground. Buffers suit volatility and specialists suit complexity, not ambiguity.",
    },
  ],
  badge: {
    name: "Moat Architect",
    description:
      "Shows you can trace an advantage to its source and judge what will stop rivals eroding it.",
  },
} satisfies InteractivePack;
