import type { InteractivePack } from "./interactiveTypes";

export const session05Pack = {
  number: "05",
  firstPrinciples: [
    {
      premise:
        "In a competitive market, any input that can be bought freely at a fair price earns no more than a normal return for its buyer.",
      implication:
        "Sustained advantage must rest on something rivals cannot simply purchase, so look for resources built inside the firm.",
    },
    {
      premise:
        "Firms accumulate resources through past choices, and history cannot be rerun quickly or cheaply.",
      implication:
        "Assets built over long periods, such as reputation and culture, are hard to copy even when rivals see them clearly.",
    },
    {
      premise:
        "Value depends on what customers will pay relative to what activities cost, compared with rivals’ alternatives.",
      implication:
        "A resource matters only through the activities that turn it into lower cost or higher willingness to pay.",
    },
    {
      premise: "Whoever controls a scarce input can bargain for the value it creates.",
      implication:
        "Even a genuine advantage may enrich employees, suppliers or partners instead of the firm unless it is organised for capture.",
    },
  ],
  socratic: [
    {
      question:
        "Two apparel firms face identical customers, suppliers and rivals, yet one earns far higher returns for years. What must differ?",
      hint: "If the environment is the same, look at what each firm brings to it.",
      reasoning:
        "The difference must lie inside the firms: their resources, capabilities and how they use them. Industry analysis cannot explain it because the industry is held constant. This is the starting point of the resource-based view: firms are heterogeneous bundles of resources, and those differences can persist because resources do not move freely between firms.",
    },
    {
      question:
        "Both firms list “strong brand” as a strength. Does that tell you which one will outperform?",
      hint: "Is a strength meaningful in absolute terms or relative to someone?",
      reasoning:
        "No. A strength that every competitor claims is at best parity. SWOT records claims without testing them against rivals or against specific opportunities. To learn anything, you must ask what the brand consists of, whether it is rarer than competitors’ equivalents and whether it raises willingness to pay. SWOT gives the hypothesis; resource tests give the verdict.",
    },
    {
      question:
        "Suppose one firm’s brand does raise willingness to pay and no rival has a match. Why might the advantage still fade within a few years?",
      hint: "Think about what rivals do once they see the returns.",
      reasoning:
        "Valuable and rare resources attract imitation. If rivals can copy the resource or find a substitute that delivers the same value, the advantage is temporary. Durability requires costly imitation, often because the resource was built through path-dependent history, rests on causally ambiguous routines or is embedded in socially complex relationships such as trust and culture.",
    },
    {
      question:
        "How does an inimitable resource actually turn into something customers will pay more for, or cost less to serve?",
      hint: "Resources sit on a balance sheet or in people; customers buy outputs.",
      reasoning:
        "Through activities. The value chain shows where a resource changes cost or willingness to pay: design, operations, service, marketing. Advantage is strongest when activities fit together, because a rival must copy the whole system, not one piece. Patagonia’s durable design, repair service and anti-consumption marketing reinforce one another, which makes each harder to imitate in isolation.",
    },
    {
      question:
        "Patagonia’s reputation passes the value, rarity and imitability tests. When might it still fail to deliver superior returns to the firm?",
      hint: "Consider Barney’s fourth question and Collis and Montgomery’s appropriability test.",
      reasoning:
        "If the firm is not organised to exploit it, or if others capture its value. Employees who embody the culture could bargain for more, and a commitment that limits growth or pricing may cap profits. Under its new ownership, profits beyond reinvestment go to environmental causes by design, so the relevant question shifts to whether the advantage still funds the mission and its own renewal.",
    },
  ],
  simulation: {
    title: "Defending Himvat Outdoors’ hidden advantage",
    role: "You lead strategy at Himvat Outdoors, an Indian outdoor apparel brand.",
    brief:
      "Himvat Outdoors, based in Bengaluru, sells jackets, packs and trekking wear to Himalayan trekkers and urban buyers. Founded by mountaineers, it built a reputation for gear that lasts, backed by a network of repair partners in hill towns and a guide community that tests prototypes. Returns are higher than rivals’, but a large private-equity-backed competitor has entered with lower prices and sustainability claims. The board wants a plan. You must decide what Himvat’s advantage rests on and where to invest to keep it.",
    rounds: [
      {
        situation:
          "The board’s SWOT lists four strengths: “premium brand”, “sustainable materials”, “experienced team” and “loyal customers”. A director proposes doubling marketing spend behind all four. The competitor already advertises sustainable materials and has hired experienced managers. You have a month before the budget is set.",
        options: [
          {
            choice: "Approve the plan: the strengths are real, so amplify all four equally.",
            outcome:
              "Spend rises behind claims the competitor can match. Sustainable materials and an experienced team are available on the market, so the extra marketing buys parity at best while margins fall.",
            points: 0,
            principle: "SWOT strengths are claims, not tested advantages.",
          },
          {
            choice:
              "Test each strength against rivals and VRIO, then concentrate spending on the ones the competitor cannot readily buy or copy.",
            outcome:
              "The analysis shows materials and hires are purchasable, while the guide community and repair-backed reputation are rare and path dependent. Spending shifts to these, sharpening a message rivals cannot credibly echo.",
            points: 3,
            principle: "Move from SWOT list to VRIO test.",
          },
          {
            choice: "Cut marketing and compete on price to hold share against the entrant.",
            outcome:
              "Share holds briefly, but Himvat’s cost base is higher and its customers did not buy on price. The move abandons the source of willingness to pay and invites a price war you are likely to lose.",
            points: 1,
            principle: "Advantage must match the firm’s resources and position.",
          },
        ],
      },
      {
        situation:
          "Operations proposes closing the hill-town repair network and replacing it with a national courier-based warranty service run by a third party. It would reduce service cost noticeably. Repair partners also feed product defects back to design and host guide-community events.",
        options: [
          {
            choice:
              "Outsource: repair is a support cost, and the warranty still protects customers.",
            outcome:
              "Service cost falls, but defect feedback slows, guide events lapse and the durability reputation weakens. The value chain has lost a link that tied design, service and marketing together, and the courier service is something any rival can buy.",
            points: 0,
            principle: "Value chain fit, not activity-by-activity cost.",
          },
          {
            choice: "Keep the network but cut events and design feedback to reduce its cost.",
            outcome:
              "Some saving, and repairs continue. But the activities that made the network valuable beyond repair are removed, so Himvat keeps most of the cost while weakening the linkages that rivals found hardest to copy.",
            points: 1,
            principle: "Linkages create value across activities.",
          },
          {
            choice:
              "Keep and strengthen the network, measuring its effect on design quality, loyalty and pricing as well as service cost.",
            outcome:
              "The network’s value appears across the chain: fewer defects, higher repeat purchase and price premium. Rivals would need years of local relationships to copy it, so its cost is a defence, not waste.",
            points: 3,
            principle: "Activities that reinforce each other are hard to imitate.",
          },
        ],
      },
      {
        situation:
          "The competitor offers senior designers and the head of the guide community large pay rises to join. The founders want to keep the team but are reluctant to change pay structures. Analysts note that much of Himvat’s product insight sits with these few people.",
        options: [
          {
            choice:
              "Embed the knowledge in routines and community ties beyond individuals, while adjusting pay and ownership to retain key people.",
            outcome:
              "Insight becomes organisational, not personal, and retention improves. Some value goes to employees, but the firm keeps most of the advantage and reduces the risk of it walking out of the door.",
            points: 3,
            principle: "Organise to capture value; manage appropriability.",
          },
          {
            choice: "Match every offer in cash to keep the team at any cost.",
            outcome:
              "The team stays, but bargaining power has shifted to individuals. Future raises absorb much of the profit the advantage produces, and others learn they can extract more by threatening to leave.",
            points: 1,
            principle: "Scarce resource holders can appropriate rents.",
          },
          {
            choice: "Let them go: culture and brand will carry the firm.",
            outcome:
              "Key product insight leaves with them, and the competitor gains part of Himvat’s causally ambiguous know-how. The brand persists for a while, but the capabilities that kept renewing it steadily erode.",
            points: 0,
            principle: "Valuable resources need organisation to sustain them.",
          },
        ],
      },
    ],
    debrief:
      "Each round tested a step from list to advantage. The board’s SWOT named strengths but could not tell parity from advantage; VRIO could. The repair network looked like a cost line in isolation, yet value chain analysis showed it linked design, service and marketing, which is why rivals would struggle to copy it. The talent round showed the final test: an inimitable resource still needs organisation to keep it and to ensure the firm, not only those who hold it, captures the value.",
  },
  quiz: [
    {
      stem: "A consultant’s SWOT for a mid-sized bank lists “strong customer relationships” as the top strength. Every rival bank in the region makes the same claim. What is the best next step?",
      options: [
        "Accept the strength since many banks agree",
        "Move it to Opportunities because it is market facing",
        "Test whether the bank’s relationships are rarer and harder to copy than rivals’",
        "Drop it because relationships cannot be measured",
      ],
      answer: 2,
      explanation:
        "A strength claimed by all rivals is at best parity until shown otherwise, so it must be tested against competitors for rarity and imitability. Accepting it because many agree is tempting but confuses consensus with advantage; widespread claims are a reason for scepticism, not confidence.",
    },
    {
      stem: "A firm’s proprietary software is valuable and rare, but a rival can license comparable software from a vendor within a year. In VRIO terms, what does the firm hold?",
      options: [
        "A temporary competitive advantage",
        "A sustained competitive advantage",
        "Competitive parity",
        "A competitive disadvantage",
      ],
      answer: 0,
      explanation:
        "Valuable and rare but easily imitated or substituted resources give a temporary advantage that erodes once rivals copy them. Sustained advantage is the tempting distractor, because the software is genuinely valuable and rare today, but it fails the costly-to-imitate test, which is what durability requires.",
    },
    {
      stem: "A retailer considers outsourcing its in-store service team to cut costs. The team also gathers customer feedback that shapes buying decisions. What does value chain analysis suggest?",
      options: [
        "Outsource, because service is a support activity",
        "Keep it only if its cost is below the industry average",
        "Outsource and buy customer data separately",
        "Assess the linkage to buying before treating service as a stand-alone cost",
      ],
      answer: 3,
      explanation:
        "Value chain analysis looks at linkages: an activity may create value elsewhere in the chain, here in merchandising decisions. Calling service a support activity is wrong in Porter’s scheme, where after-sales service is primary, and in any case the classification matters less than the linkage it may break.",
    },
    {
      stem: "Rivals have studied a company’s celebrated culture for years and hired its former managers, yet still cannot reproduce its results. Which isolating mechanism best explains this?",
      options: [
        "Patents and legal protection",
        "Social complexity and causal ambiguity",
        "Economies of scale",
        "Switching costs for customers",
      ],
      answer: 1,
      explanation:
        "Culture lives in many interacting relationships and routines, and even insiders cannot fully say which elements cause performance, so hiring individuals does not transfer it. Economies of scale is the tempting answer for a large firm, but scale can be bought or built and would not explain why departing managers cannot recreate the results.",
    },
    {
      stem: "A consulting firm’s advantage rests on a handful of star partners who could leave for rivals. According to Collis and Montgomery, which test is the firm most at risk of failing?",
      options: ["Inimitability", "Durability", "Appropriability", "Competitive superiority"],
      answer: 2,
      explanation:
        "Appropriability asks who captures the value a resource creates. When the resource is embodied in mobile people, they can bargain for most of the profit or leave with it. Inimitability is tempting, since stars are hard to copy, but the firm’s problem is not rivals imitating them; it is the partners themselves capturing the value.",
    },
  ],
  badge: {
    name: "Inside the Black Box",
    description:
      "Shows you can test claimed strengths with VRIO and value chain logic to find advantages that last.",
  },
} satisfies InteractivePack;
