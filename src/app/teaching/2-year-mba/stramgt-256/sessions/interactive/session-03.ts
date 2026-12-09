import type { InteractivePack } from "./interactiveTypes";

export const session03Pack = {
  number: "03",
  firstPrinciples: [
    {
      premise:
        "Value created is the gap between customers’ willingness to pay and the costs of supplying them.",
      implication:
        "Profit depends on how much of that gap the firm keeps, not just how large it is.",
    },
    {
      premise:
        "Bargaining power comes from having alternatives: whoever can walk away more easily captures more value.",
      implication:
        "Buyer and supplier power follow from concentration, switching costs and the availability of substitutes.",
    },
    {
      premise: "Above-normal returns attract imitation and entry unless something blocks them.",
      implication:
        "Sustained profit requires barriers that make entry or imitation costly, slow or uncertain.",
    },
    {
      premise: "Firms with high fixed costs and idle capacity will cut prices to cover them.",
      implication:
        "Rivalry is fiercest where products look alike, capacity is lumpy and exit is costly.",
    },
  ],
  socratic: [
    {
      question:
        "Airline executives are not less capable than software executives, so why do airlines earn lower returns on average?",
      hint: "Look beyond the firms to who else claims a share of each fare.",
      reasoning:
        "The difference lies in structure. Airlines face rivals with similar products and high fixed costs, powerful suppliers of aircraft, fuel and labour, and buyers who compare fares instantly. Each pressure takes value away. Software firms often face lower marginal costs and higher switching costs for customers, so they keep more of what they create. Profitability reflects the arena as well as the player.",
    },
    {
      question:
        "If you had to list every party that can take value away from an industry’s incumbents, who would be on the list?",
      hint: "Think vertically along the value chain and horizontally across alternatives.",
      reasoning:
        "Vertically, buyers bargain prices down and suppliers push costs up. Horizontally, existing rivals compete margins away, potential entrants add capacity, and substitutes cap the price customers will pay. That list is Porter’s five forces. Adding complements, which raise or lower the value of the product, gives a sixth. The framework is a structured answer to who can claim the value created.",
    },
    {
      question: "What makes any one of these forces strong rather than weak?",
      hint: "Return to alternatives, imitation and fixed costs.",
      reasoning:
        "A force is strong when its holder has good alternatives or the incumbents have poor ones. Buyers gain power through concentration, standardised products and low switching costs. Suppliers gain it through concentration and unique inputs. Entry is easy when scale, capital and distribution barriers are low. Rivalry intensifies with similar products, high fixed costs and slow growth. Naming the mechanism turns a label into an analysis.",
    },
    {
      question:
        "Apply this to cars: which forces most constrain a mass-market carmaker, and how did Tesla’s choices change its exposure?",
      hint: "Consider dealers, battery suppliers, charging and the cost of building factories.",
      reasoning:
        "Mass-market carmakers face intense rivalry, high fixed costs and price-sensitive buyers. Tesla sold directly, bypassing dealers, invested in batteries to reduce dependence on suppliers, and built charging infrastructure that complemented its cars. These choices shifted its position within the forces, though heavy capital needs and rising electric competition mean the industry’s underlying structure still presses on its margins.",
    },
    {
      question: "When does five forces analysis mislead you?",
      hint: "Think about boundaries, timing and firms that cooperate as well as compete.",
      reasoning:
        "It misleads when the industry is defined wrongly, when the analysis is static while structure is shifting, or when complementors and partners matter as much as rivals. It also explains industry averages, not why one firm outperforms another within the same industry. Use it to diagnose the arena, then turn to ecosystems, competitor analysis and internal resources to explain firm-level differences.",
    },
  ],
  simulation: {
    title: "Charging Ahead in Electric Scooters",
    role: "You lead strategy at Anvaya Mobility, an Indian electric two-wheeler start-up preparing its national expansion.",
    brief:
      "Anvaya Mobility makes electric scooters in Pune and has built a loyal following in two cities. The Indian electric two-wheeler market is growing quickly, but dozens of brands now compete, imported battery cells dominate costs and government incentives have been reduced more than once. Your board wants growth without destroying margins. Over three rounds you must choose which customers to serve, how to manage battery suppliers and how to respond when rivals cut prices. Each decision tests whether you understand how industry structure shapes the profit available to you.",
    rounds: [
      {
        situation:
          "Anvaya can target one of three segments. Large delivery platforms want hundreds of scooters at a time and negotiate hard. Urban commuters want reliable, stylish scooters and value service. A third option is to serve every segment at once to maximise volume. Your capacity can support only one major push this year.",
        options: [
          {
            choice: "Sign a large contract with a delivery platform to fill the factory quickly.",
            outcome:
              "Volume rises, but a concentrated buyer with alternative suppliers demands steep discounts and service guarantees. Your margins shrink and the platform can switch brands at renewal, leaving you dependent on its terms.",
            points: 1,
            principle: "Concentrated, price-sensitive buyers capture value",
          },
          {
            choice:
              "Focus on urban commuters who value design, reliability and after-sales service.",
            outcome:
              "Individual buyers have little bargaining power and care about quality and service, so you can price above budget brands. Growth is slower, but margins hold and your service network becomes a reason to choose Anvaya.",
            points: 3,
            principle: "Position where buyer power is weakest",
          },
          {
            choice: "Serve all segments at once with a single model at a mid-range price.",
            outcome:
              "You face the full intensity of every buyer group without a distinctive offer for any of them. Fleet buyers squeeze price while commuters see little reason to pay more, and your costs rise from trying to serve everyone.",
            points: 0,
            principle: "Positioning requires choosing which forces to face",
          },
        ],
      },
      {
        situation:
          "Battery cells make up the largest share of your costs, and you buy them from a single overseas supplier. That supplier has raised prices twice and hinted at launching its own scooter brand. A second supplier offers a different cell format that would require redesigning your battery pack.",
        options: [
          {
            choice:
              "Sign a long-term exclusive contract with the current supplier in exchange for a modest discount.",
            outcome:
              "You win a short-term price cut but deepen your dependence on a supplier with credible forward integration. Your switching costs rise further and you lose bargaining power at the next renewal.",
            points: 0,
            principle: "Switching costs strengthen supplier power",
          },
          {
            choice:
              "Redesign the pack to accept both cell formats and qualify the second supplier.",
            outcome:
              "The redesign costs time and money, but you now have a credible alternative source of cells. Both suppliers know you can shift volumes, which improves your terms and reduces the risk of disruption.",
            points: 3,
            principle: "Reduce supplier power by creating alternatives",
          },
          {
            choice: "Build your own cell factory immediately to eliminate supplier power.",
            outcome:
              "Supplier dependence would fall eventually, but the capital required is far beyond your scale, and cell manufacturing has steep learning curves. The project strains your balance sheet before it produces a cell.",
            points: 1,
            principle: "Backward integration needs scale to pay off",
          },
        ],
      },
      {
        situation:
          "After another cut to government incentives, two well-funded rivals slash scooter prices to defend volume. Your dealers warn that commuters are comparing prices online and that showroom visits have slowed. The rivals’ scooters are broadly similar to yours in range and features. Your board asks whether to follow, hold or change the basis of competition.",
        options: [
          {
            choice: "Match the rivals’ price cuts across your range to protect market share.",
            outcome:
              "Prices fall industry-wide and no one gains share for long. With similar products and high fixed costs, price matching turns rivalry into a war of attrition that destroys margins for every player.",
            points: 0,
            principle: "Price rivalry erodes industry profitability",
          },
          {
            choice:
              "Hold prices and add bundled service, extended battery warranties and financing for commuters.",
            outcome:
              "You shift competition from price to dimensions your segment values and rivals cannot copy cheaply. Some price-focused buyers leave, but loyal commuters stay and switching costs to rivals rise because service and financing tie buyers to your network.",
            points: 3,
            principle: "Compete on non-price dimensions to soften rivalry",
          },
          {
            choice: "Hold prices and increase advertising spending to emphasise brand quality.",
            outcome:
              "Advertising helps awareness but does not give buyers a concrete reason to pay more. Without a substantive difference, many commuters choose the cheaper rival and your marketing costs rise without a matching gain in share.",
            points: 1,
            principle: "Differentiation must change what buyers value",
          },
        ],
      },
    ],
    debrief:
      "Each round tested how industry structure shapes the profit available to Anvaya. Choosing commuters over fleet buyers placed the firm where buyer power is weakest. Qualifying a second cell supplier reduced supplier power by creating alternatives rather than through costly integration. Shifting rivalry from price to service softened competition in a market with similar products and high fixed costs. The common thread is the session’s central idea: diagnose the forces, then choose where and how to compete so that more of the value you create stays with you.",
  },
  quiz: [
    {
      stem: "An industry is growing rapidly and attracting investors. A colleague argues it must therefore be structurally attractive. What is the strongest response?",
      options: [
        "Agree, because growth reduces rivalry for existing firms",
        "Agree, because growth raises buyers’ willingness to pay",
        "Growth matters only through the forces and may attract entry",
        "Disagree, because growth always lowers profitability",
      ],
      answer: 2,
      explanation:
        "Porter treats growth as a factor, not a force. Growth can temporarily ease rivalry, but it can also attract entrants and leave value with powerful suppliers or buyers. The tempting first option is incomplete because softer rivalry is only one possible effect of growth.",
    },
    {
      stem: "A component supplier is the only source of a part your product cannot work without, and switching would require redesigning your product. Which force is strongest here?",
      options: [
        "Supplier power, because of concentration and high switching costs",
        "Buyer power, because your customers depend on the part",
        "Threat of substitutes, because the part could be replaced",
        "Rivalry, because competitors also need the part",
      ],
      answer: 0,
      explanation:
        "A concentrated supplier of a unique input, combined with high switching costs, gives the supplier strong bargaining power. Substitutes are tempting, but substitutes describe alternatives to your product for your customers, not alternatives to an input you buy.",
    },
    {
      stem: "For business travel, high-quality video conferencing has become widely available. Which analysis best describes its effect on airlines?",
      options: [
        "It increases buyer power by concentrating corporate travel purchasing",
        "It raises entry barriers for new airlines",
        "It has no effect because it is in a different industry",
        "It is a substitute that caps what airlines can charge business travellers",
      ],
      answer: 3,
      explanation:
        "Substitutes meet the same need in a different way. Video conferencing performs the function of some business trips, so it limits the fares airlines can charge. Treating it as irrelevant because it comes from another industry is the classic mistake of defining competition by product rather than need.",
    },
    {
      stem: "A car rental company orders thousands of vehicles a year from several manufacturers, while an individual buys one car every few years. Why does the rental company have more bargaining power?",
      options: [
        "It values brand and design more than individuals",
        "It buys in large volumes and can switch between manufacturers",
        "It faces higher switching costs between manufacturers",
        "It is less sensitive to price than individuals",
      ],
      answer: 1,
      explanation:
        "Buyer power rises with purchase volume and the ability to switch suppliers. A rental company buys in bulk from multiple manufacturers and can shift orders. The third option sounds plausible but is reversed: high switching costs would weaken, not strengthen, the buyer’s position.",
    },
    {
      stem: "IBM’s open architecture for the personal computer helped the industry grow quickly. Which lesson does this case best illustrate?",
      options: [
        "Open standards always weaken a firm’s competitive position",
        "Growth guarantees profit for the firm that creates the industry",
        "Shaping structure can hand power to suppliers of scarce inputs",
        "Hardware is always less profitable than software",
      ],
      answer: 2,
      explanation:
        "IBM’s choice expanded the industry but placed control of scarce, hard-to-replace inputs with Microsoft and Intel, who captured much of the profit. The first option overgeneralises: open standards can help when the firm keeps control of critical elements. The lesson is about who captures value.",
    },
  ],
  badge: {
    name: "Industry X-Ray",
    description:
      "You can diagnose an industry’s forces, explain their mechanisms and judge where profit will flow.",
  },
} satisfies InteractivePack;
