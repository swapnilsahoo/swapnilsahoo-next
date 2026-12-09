import type { InteractivePack } from "./interactiveTypes";

export const session14Pack = {
  number: "14",
  firstPrinciples: [
    {
      premise:
        "Shareholders can diversify their own portfolios cheaply by buying shares in separate firms.",
      implication:
        "A corporation earns no reward for spreading risk; it must create value that investors cannot replicate on their own.",
    },
    {
      premise:
        "Every layer of management consumes resources and slows decisions in the units below it.",
      implication:
        "Parenting has a cost, so a parent must add enough value to more than cover its overhead and interference.",
    },
    {
      premise:
        "Markets for capital, talent and trust work only as well as the institutions behind them.",
      implication:
        "Where institutions are weak, internal markets inside a group can outperform external ones.",
    },
    {
      premise:
        "Independent firms trade with one another whenever a deal is mutually profitable and enforceable.",
      implication:
        "A parent adds value through linkages only where contracts, trust or information fail between separate firms.",
    },
  ],
  socratic: [
    {
      question:
        "If investors can buy shares in a cloud firm and a retailer separately, why should one company own both?",
      hint: "Think about what an investor cannot do from outside the firms.",
      reasoning:
        "Spreading risk is not a reason, because investors do it themselves at almost no cost. Common ownership is justified only if it changes how the businesses perform: better decisions, shared assets, transferred skills or capital that would otherwise not flow. The burden of proof sits with the parent, which must show value that an investor holding both shares separately could not capture.",
    },
    {
      question: "Suppose a parent does improve a business. Is that enough to justify owning it?",
      hint: "Compare the improvement with the head office’s cost and with other possible owners.",
      reasoning:
        "No. The improvement must exceed what the parent costs in overhead, delay and misdirected influence, and it must exceed what another owner could achieve. That is parenting advantage. A parent that adds some value, but less than a private equity firm or a rival corporation would, is the wrong owner, and the business should go to the better parent.",
    },
    {
      question:
        "Retail and cloud computing share Amazon’s infrastructure. Why not let them contract with each other as separate firms?",
      hint: "What would each side fear when committing heavily to the other?",
      reasoning:
        "If contracts were easy to write and enforce, separate firms could share infrastructure through the market and the parent would add nothing. Common ownership helps where investments are specific, information is hard to share or one side could hold the other up. Even then, the parent should test the internal service against outside customers, as selling AWS externally does, to keep it efficient.",
    },
    {
      question:
        "Why might the same internal capital and talent markets be valuable for an Indian group but worth little to a US conglomerate?",
      hint: "Ask what the external markets in each country already provide.",
      reasoning:
        "The value of internal markets depends on how poorly external ones work. Where venture capital, bond markets, executive search and contract enforcement are thin, a credible group allocates capital and managers better than outsiders can. In deep markets the external alternative is strong, so the group’s internal versions add little while its overhead and cross-subsidies weigh more, producing a conglomerate discount.",
    },
    {
      question:
        "If Indian institutions keep improving, what happens to a group whose advantage rests on filling institutional voids?",
      hint: "Consider the moving benchmark against which the parent is judged.",
      reasoning:
        "The benchmark rises. As outside markets supply capital, talent and credibility, affiliates can obtain them without the group, so the parent’s advantage shrinks. The group must shift to other sources of parenting value, such as genuine linkages, distinctive capabilities or disciplined corporate development, or restructure by demerging units that no longer gain from membership. The advantage is contingent, not permanent.",
    },
  ],
  simulation: {
    title: "Rethinking the Aranya Group Parent",
    role: "You lead the holding company of the Aranya Group, a diversified Indian business group.",
    brief:
      "Aranya Group is a family-controlled Indian business group with four listed affiliates: a speciality chemicals maker, a consumer electronics brand, a home-appliances retail chain and a fast-growing software services firm. The holding company funds affiliates, rotates senior managers and licenses the Aranya name. Analysts apply a holding-company discount, and the software affiliate’s managers argue that the group slows them down. As Indian capital and talent markets deepen, you must decide where the parent genuinely adds value and where it should step back.",
    rounds: [
      {
        situation:
          "The software affiliate wants to raise capital from outside investors and hire leaders from the open market rather than through group rotation. Its managers say the group’s capital review cycle is too slow and that rotated executives lack software experience. The holding company fears losing influence over its most valuable affiliate.",
        options: [
          {
            choice:
              "Require the software affiliate to keep using group capital and rotated managers to preserve group unity.",
            outcome:
              "The affiliate loses senior hires to rivals and misses growth because group processes were built for industrial businesses. The parent imposes controls designed for a different business, destroying value. Minority shareholders notice and the discount widens.",
            points: 0,
            principle: "Stand-alone influence can destroy value",
          },
          {
            choice:
              "Let it raise outside capital and hire externally, while the parent keeps board oversight and offers services only where they beat the market.",
            outcome:
              "The affiliate moves faster, and the parent’s role narrows to governance and services that pass a market test. Software capital and talent markets in India are deep, so the parent no longer needs to substitute for them here.",
            points: 3,
            principle: "The parent must beat the alternative, business by business",
          },
          {
            choice:
              "Spin off the software affiliate entirely and use the proceeds to fund the chemicals business.",
            outcome:
              "Separation removes friction but may be premature: the parent may still add value through governance and the Aranya name with enterprise clients. Selling before testing what the parent contributes risks giving away value the group could have kept.",
            points: 1,
            principle: "Separation is a decision, not a default",
          },
        ],
      },
      {
        situation:
          "The electronics managers propose that the group’s retail chain give Aranya products the best shelf space and drop two rival brands. The retail chain’s managers warn that customers come for choice and that its margins depend on selling rival brands too. Both units report to the holding company.",
        options: [
          {
            choice: "Mandate exclusive placement for Aranya products across the retail chain.",
            outcome:
              "Electronics sales rise briefly, but customers shift to retailers offering choice, and the chain’s traffic and margins fall. A forced linkage transfers value from one affiliate to another while shrinking the total.",
            points: 0,
            principle: "Forced synergy versus real linkage",
          },
          {
            choice: "Keep the two units at arm’s length with no coordination of any kind.",
            outcome:
              "Each unit stays accountable, but the group forgoes linkages independent firms would struggle to arrange, such as sharing demand data under group-level confidentiality. Nothing is destroyed, but value is left on the table.",
            points: 1,
            principle: "Linkages create value where markets fail",
          },
          {
            choice:
              "Let the chain set placement commercially, while the parent brokers shared demand data and joint after-sales service that independent firms could not easily contract for.",
            outcome:
              "The chain keeps customer choice and accountability for its margins. The parent adds value where contracting is hard, through trusted data sharing and service, the kind of linkage separate firms would struggle to arrange. Both units gain without one subsidising the other.",
            points: 3,
            principle: "The parent adds value where contracts fail",
          },
        ],
      },
      {
        situation:
          "A board member proposes launching an insurance distribution venture under the Aranya name, funded by the holding company. Supporters argue that the name will win customer trust quickly. Critics note that the group has no insurance capability and that the name’s value depends on every affiliate keeping its promises.",
        options: [
          {
            choice:
              "Launch only if the group can show a capability or linkage beyond the name, and protect the brand with strict licensing standards.",
            outcome:
              "The venture must prove what the parent contributes beyond reputation, and licensing standards protect the name every affiliate relies on. Corporate development is held to the same parenting test as the existing businesses.",
            points: 3,
            principle: "Reputation as collateral must be protected",
          },
          {
            choice: "Launch immediately, relying on the Aranya name to win trust.",
            outcome:
              "Early customers arrive because of the name, but without capability the venture misprices risk and handles claims poorly. Complaints damage the brand that other affiliates depend on, so one weak unit imposes costs on the whole group.",
            points: 0,
            principle: "A shared reputation can be spent",
          },
          {
            choice: "Reject the venture and freeze all new business creation indefinitely.",
            outcome:
              "The group avoids this risk but abandons corporate development as a source of parenting value. Without new ventures or exits, the portfolio drifts as institutional voids close and older advantages fade.",
            points: 1,
            principle: "Corporate development is a parenting role",
          },
        ],
      },
    ],
    debrief:
      "Each round asked whether the parent added more value than it cost and more than another owner would. For the software affiliate, deep external markets meant the parent’s best role was governance plus services that pass a market test. In retail, value came from linkages that contracts struggle to deliver, not from forcing one affiliate to subsidise another. In the new venture, the group name was collateral shared by every affiliate, so corporate development had to meet the same parenting test as any existing business.",
  },
  quiz: [
    {
      stem: "A diversified firm’s units are each profitable, but analysts estimate the separated units would be worth more than the combined firm. What is the most direct implication?",
      options: [
        "The units operate in unattractive industries",
        "The firm should diversify further to reduce risk",
        "The parent is not adding enough value to justify owning these units",
        "Analysts cannot see the firm’s internal synergies",
      ],
      answer: 2,
      explanation:
        "Profitable units that are worth more apart suggest the parent’s costs and interference exceed its contributions, so it is not the best owner. Hidden synergies are the tempting distractor, but they must be demonstrated; the default inference from a sum-of-parts gap is a missing parenting advantage.",
    },
    {
      stem: "Two units of a group share a logistics network. Which condition most strongly justifies common ownership rather than a contract between independent firms?",
      options: [
        "Investments in the network are specific and each side fears hold-up by the other",
        "Both units serve customers in the same cities",
        "Sharing the network lowers each unit’s reported costs",
        "The group chairman favours closer coordination",
      ],
      answer: 0,
      explanation:
        "Common ownership adds value where contracting fails, for example when specific investments create hold-up risk. Lower costs are tempting, but independent firms could capture those savings through a market contract; cost savings alone do not show that a parent is needed.",
    },
    {
      stem: "Under the institutional-voids logic, which change would most reduce the advantage of an Indian diversified business group?",
      options: [
        "Faster growth in the group’s largest affiliate",
        "A new affiliate entering a high-growth industry",
        "Rising consumer awareness of the group brand",
        "Deeper venture capital markets and a more liquid market for experienced managers",
      ],
      answer: 3,
      explanation:
        "A group’s internal capital and labour markets are valuable because external ones are thin. When outside capital and managerial talent become easy to obtain, affiliates need the group less. Brand awareness is tempting, but a stronger reputation reinforces the group’s advantage rather than eroding it.",
    },
    {
      stem: "Amazon sells its own private-label products on a marketplace that also hosts independent sellers. Which risk does this go-to-market choice most directly create?",
      options: [
        "Higher logistics costs for Prime deliveries",
        "Channel conflict and doubts about whether rival sellers are treated fairly",
        "Lost economies of scale in cloud computing",
        "A conglomerate discount from unrelated diversification",
      ],
      answer: 1,
      explanation:
        "When a platform owner competes with the sellers it hosts, sellers and regulators may suspect it uses data or placement to favour itself: classic channel conflict. A conglomerate discount is tempting, but it concerns portfolio valuation, not the specific tension of a shared channel.",
    },
    {
      stem: "A corporate centre applies the same tight quarterly cost targets to its mature cement unit and its early-stage software unit. Using the parenting framework, what is the most likely problem?",
      options: [
        "The centre offers too few central services",
        "The units have no linkages to share",
        "Stand-alone influence suited to one business destroys value in another",
        "Corporate development is too aggressive",
      ],
      answer: 2,
      explanation:
        "Parenting adds value only when the parent’s approach fits a unit’s critical success factors. Tight cost targets may suit cement but starve an early-stage software unit of needed investment. Missing linkages is tempting, but the problem lies in how the centre manages each unit, not in sharing.",
    },
  ],
  badge: {
    name: "Parenting Advantage Judge",
    description:
      "Shows you can judge whether a corporate parent makes each business worth more than it would be elsewhere.",
  },
} satisfies InteractivePack;
