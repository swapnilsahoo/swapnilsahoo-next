import type { InteractivePack } from "./interactiveTypes";

export const session12Pack = {
  number: "12",
  firstPrinciples: [
    {
      premise:
        "A firm earns returns abroad only by doing something local rivals cannot do as cheaply or as well.",
      implication:
        "Before expanding, identify the firm-specific advantage that survives transfer and outweighs the cost of being foreign.",
    },
    {
      premise:
        "Transaction and coordination costs rise with differences in language, law, physical distance and income.",
      implication:
        "Market attractiveness must be discounted by distance, and the size of the discount varies by industry.",
    },
    {
      premise:
        "Scale economies reward sameness, while customers and regulators reward fit to local conditions.",
      implication:
        "Every multinational trades integration against responsiveness; the right balance depends on which pressure is stronger in each activity.",
    },
    {
      premise: "Organisations have limited attention and coordination capacity.",
      implication:
        "Pursuing adaptation, aggregation and arbitrage all at once overloads the firm; emphasise the one or two that matter most.",
    },
  ],
  socratic: [
    {
      question:
        "A retailer dominates its home market. Why might it lose abroad to a smaller local firm with weaker technology?",
      hint: "Think about what the local firm already has that the entrant must build or buy.",
      reasoning:
        "The local firm holds location-bound assets: supplier and regulator relationships, knowledge of tastes, a trusted brand, distribution access. The entrant pays a liability of foreignness to replicate them. Superior technology wins only if its value exceeds that penalty. Advantage abroad is relative to local rivals, so the entrant must carry something firm-specific and transferable that the local firm cannot easily copy.",
    },
    {
      question:
        "If two countries have similar market size, what makes one cheaper to serve than the other?",
      hint: "List everything that differs between your home country and each target, beyond miles.",
      reasoning:
        "Shared language and norms, common legal heritage or trade agreements, physical proximity and infrastructure, and similar incomes all reduce the cost of transferring products and routines. These are Ghemawat’s CAGE dimensions. Two equally large markets can differ sharply in effective size once distance is priced in, which is why rankings by GDP alone mislead.",
    },
    {
      question:
        "Why does cultural distance hurt a television producer badly but barely affect a cement maker?",
      hint: "Ask what each product is sensitive to: identity and language, or weight and transport cost.",
      reasoning:
        "Distance matters through the product’s economics. Media content carries language and identity, so cultural distance cuts its value directly. Cement is heavy and cheap relative to its weight, so geographic distance dominates and culture matters little. The analyst must ask which CAGE dimension bites for this industry, not simply how distant a country is overall.",
    },
    {
      question:
        "A firm’s products sell well everywhere, but regulators in several countries demand domestic data storage. Should it standardise or adapt?",
      hint: "Is the choice really for the whole firm, or for a specific activity?",
      reasoning:
        "Neither wholesale. The product and most operations can stay integrated for scale, while data infrastructure is localised to meet administrative requirements. Integration and responsiveness are decided activity by activity. This is transnational logic: integrate where scale and learning pay, adapt where regulators, channels or customers notice. One answer for the whole firm wastes either scale or relevance.",
    },
    {
      question:
        "When would pursuing adaptation, aggregation and arbitrage simultaneously destroy value rather than create it?",
      hint: "Consider what each A demands of structure, product variety and coordination.",
      reasoning:
        "Adaptation multiplies variants and local autonomy; aggregation needs standard platforms and central control; arbitrage splits activities across distant locations and demands tight coordination. Doing all three stretches management attention and creates conflicting incentives. Unless the firm has exceptional coordination capacity and an industry that rewards all three, it should emphasise one or two. The boundary condition is organisational, not analytical.",
    },
  ],
  simulation: {
    title: "Tarang Goes Abroad",
    role: "You lead international strategy at Tarang Appliances, a fictional Pune-based maker of energy-efficient fans and air coolers.",
    brief:
      "Tarang has built a strong position in India through a low-cost shared motor platform, a dense dealer network across small towns and products designed for heat, dust and unstable voltage. Domestic growth is slowing and the board wants a much larger share of revenue from abroad within five years. Capital and management bandwidth allow one serious market entry at a time. Rivals include global appliance brands, Chinese manufacturers selling on price and well-connected local distributors in every target market. You must decide where to go, how to configure the offer and how to organise for it.",
    rounds: [
      {
        situation:
          "The shortlist has three candidates. Germany is the largest appliance market on the list, with high incomes. Bangladesh is smaller, hot and humid, with frequent voltage fluctuation and small-town retail much like India’s. The Gulf states are hot, wealthy and home to a large South Asian diaspora. The board favours Germany for its size and prestige.",
        options: [
          {
            choice: "Enter Germany first; its size and incomes make it the most attractive market.",
            outcome:
              "Germany is economically and geographically distant from Tarang’s advantages: customers seldom need high-heat cooling, expect premium design and enforce strict certification. The voltage-tolerant, low-cost platform is worth little there. Tarang spends heavily on compliance and marketing and gains only a sliver of share.",
            points: 0,
            principle: "CAGE: discount market size by industry-specific distance.",
          },
          {
            choice:
              "Enter Bangladesh first, where climate, power quality, incomes and distribution resemble India.",
            outcome:
              "Tarang’s transferable advantages, heat-tolerant design and voltage resilience at low cost, are worth most where conditions resemble home. Low economic and geographic distance keeps adaptation cheap, and dealers grasp the product quickly. Margins are thin, but the entry builds a cross-border operating routine.",
            points: 3,
            principle: "Enter where the transferable advantage is worth most and distance least.",
          },
          {
            choice:
              "Enter the Gulf, relying on the diaspora to carry the brand into a wealthy, hot market.",
            outcome:
              "Heat suits the products and the diaspora supplies early customers, but stable power blunts the voltage advantage, and wealthier buyers compare Tarang with premium global brands. Sales start well among diaspora households, then plateau as the brand struggles to reach beyond them.",
            points: 2,
            principle: "Partial cultural proximity does not offset weak advantage fit.",
          },
        ],
      },
      {
        situation:
          "Bangladesh succeeds and Tarang enters Indonesia and Nigeria. Country managers now ask for separate product lines, motors and brands for each market, arguing that local fit wins. Engineering warns that the shared motor platform drives most of Tarang’s cost advantage, and that splitting it would multiply tooling, testing and sourcing costs.",
        options: [
          {
            choice: "Grant full autonomy: each country designs its own range on its own motor.",
            outcome:
              "Products fit local tastes, but Tarang duplicates engineering and loses volume on its core component. Unit costs rise towards those of local rivals, who know their markets better. The firm has adapted away the scale advantage that justified going abroad in the first place.",
            points: 1,
            principle: "Multidomestic duplication can erase the transferable advantage.",
          },
          {
            choice:
              "Keep one global motor platform and shared sourcing; let countries adapt blade size, styling, pricing and channels.",
            outcome:
              "Scale stays where it drives cost, while customers see products tuned to their homes and budgets. Country managers keep real authority over the front end. Coordination is harder, but the configuration matches the pressures: strong integration upstream, strong responsiveness downstream.",
            points: 3,
            principle: "Integrate or adapt activity by activity.",
          },
          {
            choice: "Standardise everything: one range, one design and one price band worldwide.",
            outcome:
              "Costs fall further, but Indonesian and Nigerian buyers differ in incomes, retail formats and taste. Distributors resist, local rivals tailor quickly and share stalls outside Bangladesh. Global standardisation fits only when customer needs genuinely converge, and here they do not.",
            points: 1,
            principle: "Global standardisation fails when responsiveness pressure is high.",
          },
        ],
      },
      {
        situation:
          "Three proposals compete for this year’s attention. A Chinese contract manufacturer offers to make Tarang’s motors more cheaply. A Vietnamese design studio pitches a premium export range. The regional team proposes a shared dealer-financing platform across all markets. Management bandwidth allows one major initiative this year.",
        options: [
          {
            choice:
              "Pursue all three at once to capture adaptation, aggregation and arbitrage together.",
            outcome:
              "Each initiative needs different structures and leaders: arbitrage needs tight supply coordination, the premium range needs new marketing, the platform needs central systems. Teams compete for attention and none is delivered well. Spreading across all three As overloads a mid-sized multinational.",
            points: 0,
            principle: "The three As conflict; emphasise one or two.",
          },
          {
            choice:
              "Prioritise the shared dealer-financing platform, aggregating a capability that strengthens Tarang’s distribution advantage across markets.",
            outcome:
              "Dealer networks are Tarang’s most distinctive asset, and a shared platform spreads fixed cost across countries while reinforcing what rivals struggle to copy. It deepens aggregation, consistent with the integrated motor platform. Other moves can follow once the platform is stable.",
            points: 3,
            principle: "Emphasise the A that reinforces the core advantage.",
          },
          {
            choice: "Outsource motors to the Chinese manufacturer to capture cost arbitrage.",
            outcome:
              "Costs drop at once, but the motor platform was Tarang’s firm-specific advantage. Rivals can buy from the same supplier, so the edge becomes imitable, and supply now depends on a distant partner. Arbitrage helps only when it exploits differences without surrendering what makes you distinctive.",
            points: 1,
            principle: "Arbitrage must not surrender the firm-specific advantage.",
          },
        ],
      },
    ],
    debrief:
      "Strong play followed the session’s logic. First, choose markets where Tarang’s transferable advantage is worth most and distance is lowest, rather than where the market is largest. Second, configure by activity: integrate the motor platform where scale drives cost and adapt the front end where customers, channels and incomes differ. Third, recognise that adaptation, aggregation and arbitrage compete for scarce attention, and emphasise the one that reinforces the core advantage. Weak play chased size, adapted away scale, or bought cost savings by giving up the asset that justified going abroad.",
  },
  quiz: [
    {
      stem: "An Indian payments app with strong technology considers entering a large European market with strict data rules and entrenched incumbent banks. Which CAGE dimension most likely dominates the decision?",
      options: [
        "Geographic, because of the physical distance from India",
        "Cultural, because of language differences",
        "Administrative, because financial services are heavily regulated and politically sensitive",
        "Economic, because European incomes are higher",
      ],
      answer: 2,
      explanation:
        "Ghemawat argues administrative distance bites hardest where governments treat an industry as strategic, such as finance. Data and licensing rules decide what the app may do at all. Geographic distance is tempting because the countries are far apart, but it matters little for a digital service with no physical goods to ship.",
    },
    {
      stem: "A firm makes industrial bearings for global machinery makers that want identical specifications in every plant, and costs fall sharply with volume. Which configuration fits best?",
      options: [
        "Global standardisation",
        "Multidomestic, with autonomous country units",
        "Transnational, with extensive local product variety",
        "Separate national brands for each market",
      ],
      answer: 0,
      explanation:
        "Global customers demanding identical specifications and scale-driven costs create high integration pressure and low responsiveness pressure, so global standardisation fits. The transnational option is tempting because it sounds sophisticated, but adding local variety imposes coordination costs that these customers do not reward.",
    },
    {
      stem: "Amazon runs AWS as a largely common service worldwide but adapts its retail offer through local payments, languages and seller programmes. What best explains the difference?",
      options: [
        "AWS faces no serious competition abroad",
        "Retail customers everywhere have identical needs",
        "Headquarters controls retail tightly but not AWS",
        "Cloud services face strong integration pressure; retail faces stronger local responsiveness pressure",
      ],
      answer: 3,
      explanation:
        "Configuration follows each business’s pressure profile. Cloud infrastructure rewards scale and standard interfaces, while retail depends on local payment habits, addresses, sellers and regulation. The first option is tempting but wrong: AWS faces strong rivals, and the level of competition does not explain why the two businesses are configured differently.",
    },
    {
      stem: "A garment company sources fabric in one country, sews in another with lower labour costs and sells in high-income markets. Which of Ghemawat’s AAA strategies is it primarily using?",
      options: ["Adaptation", "Arbitrage", "Aggregation", "Multidomestic responsiveness"],
      answer: 1,
      explanation:
        "Arbitrage exploits differences in costs and capabilities across countries, placing each activity where it is cheapest or best. Aggregation is tempting because the firm operates in many countries, but aggregation groups markets to capture scale through standardisation; it does not depend on exploiting cross-border cost differences.",
    },
    {
      stem: "A firm with a celebrated home brand invests heavily abroad, yet its products sell poorly against smaller local rivals. Which diagnosis best fits the logic of international advantage?",
      options: [
        "The foreign market was simply too small",
        "It should have entered more countries at once to gain scale",
        "Its advantage may be location-bound or smaller than the liability of foreignness",
        "It needed a larger advertising budget",
      ],
      answer: 2,
      explanation:
        "Going abroad pays only if the firm carries a transferable advantage that exceeds the cost of being foreign. A home brand may rest on local heritage or relationships that do not travel. Entering more countries is tempting as a scale fix, but it multiplies the same penalty without supplying the missing advantage.",
    },
  ],
  badge: {
    name: "Border-Crossing Strategist",
    description:
      "Shows you can judge which advantages travel, price distance and configure a multinational activity by activity.",
  },
} satisfies InteractivePack;
