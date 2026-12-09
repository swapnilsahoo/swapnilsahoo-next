import type { InteractivePack } from "./interactiveTypes";

export const session01Pack = {
  number: "01",
  firstPrinciples: [
    {
      premise:
        "Practices that improve efficiency spread: suppliers, consultants and mobile employees carry them from firm to firm.",
      implication:
        "Advantage built only on doing the same things better erodes; lasting advantage requires doing different things, or doing them differently.",
    },
    {
      premise:
        "Resources, attention and capital are finite, and many activities interfere with one another when combined.",
      implication:
        "Every real position requires trade-offs; a firm that refuses to choose becomes mediocre everywhere.",
    },
    {
      premise:
        "Imitating one activity is far easier than imitating a system of activities that reinforce one another.",
      implication:
        "Fit across activities, not any single capability, is what makes a position hard to copy.",
    },
    {
      premise:
        "Managers act under uncertainty and learn from the results of their actions faster than they can forecast them.",
      implication:
        "Realised strategy will partly emerge; leaders must set direction, then recognise and steer the patterns that form.",
    },
  ],
  socratic: [
    {
      question:
        "If two airlines adopt the same best practices in maintenance, scheduling and pricing, which earns higher returns, and why?",
      hint: "Think about what happens to the gap between them, and to the prices customers pay.",
      reasoning:
        "Neither, in relative terms. When both improve together their positions do not change; competition converges on the same practices and much of the gain passes to customers. Operational effectiveness raises the productivity frontier but does not create a distinctive position. This is Porter’s point: being better at the same activities is needed to stay in the game, but it cannot sustain superior returns, because best practices diffuse.",
    },
    {
      question:
        "What would a firm have to do so that a rival copying it is forced to give something up?",
      hint: "Look for choices where doing more of one thing means doing less of another.",
      reasoning:
        "It must make trade-offs: choices whose activities are incompatible with alternatives, such as a single aircraft type rather than serving every route, or direct sales rather than a dealer network. A rival that imitates must abandon its existing position or straddle two and become incoherent. Trade-offs turn a preference into a commitment, which is why strategy is as much about what not to do.",
    },
    {
      question:
        "Why is a system of mutually reinforcing activities harder to imitate than the best single activity within it?",
      hint: "Consider the odds of copying every piece correctly, and in the right combination.",
      reasoning:
        "If a rival must match many linked activities and each copy is imperfect, the chance of reproducing the whole system falls sharply as the links multiply. Fit also means each activity’s value depends on the others, so copying one piece in isolation yields little. Porter therefore locates sustainability in the system rather than its parts, which is why an activity map tells you more than a list of strengths.",
    },
    {
      question:
        "Tesla published a plan early, then changed manufacturing approaches, products and timelines repeatedly. Was its strategy designed, or did it emerge?",
      hint: "Separate the broad direction from the specifics, and ask what was knowable at each point.",
      reasoning:
        "Both. The broad direction, a premium car first and then more affordable ones, was deliberate and fairly stable. Much of the how, from factory methods to charging infrastructure, emerged as the company learned, often through crisis. Mintzberg would describe the realised strategy as a blend: a deliberate umbrella with emergent content. Calling it purely designed rewrites history; calling it purely emergent ignores the commitments that shaped what could be learned.",
    },
    {
      question:
        "When should a firm resist emergence and hold its designed position, even as attractive opportunities appear that do not fit?",
      hint: "Ask what each opportunity would do to the trade-offs and fit that define the current position.",
      reasoning:
        "When an opportunity would blur the trade-offs that make the position defensible, the firm should usually decline, because straddling invites imitation and confuses customers and staff. Emergence deserves room when the environment is genuinely uncertain or a pattern reveals a better position, not merely more revenue. The boundary is learning versus drift: adopt patterns that sharpen a coherent system and refuse those that only add activity.",
    },
  ],
  simulation: {
    title: "Voltaro’s Next Move",
    role: "You lead strategy at Voltaro Mobility, an Indian electric scooter maker preparing its next three-year plan.",
    brief:
      "Voltaro Mobility is a fictional electric two-wheeler maker based in Pune. It has built a loyal base among urban commuters in two dense cities with a sturdy scooter designed around swappable batteries, its own network of swap stations in crowded neighbourhoods, and company-owned service hubs. Larger rivals, including established petrol two-wheeler makers moving into electric models, are cutting prices and spending heavily on advertising. The board wants growth, investors want a clear story, and the sales team wants more products to sell. Each round, choose the move that best builds a defensible strategy.",
    rounds: [
      {
        situation:
          "A benchmarking study shows that rivals have adopted the same lean assembly methods and digital marketing tools Voltaro uses. Margins are narrowing across the industry and the board asks how Voltaro will stay ahead over the next three years.",
        options: [
          {
            choice:
              "Launch a cost programme to match the most efficient rival’s assembly and marketing practices.",
            outcome:
              "Costs fall, but rivals keep improving at the same pace and the gap never opens. Customers gain lower prices; Voltaro’s relative position is unchanged and margins keep narrowing, because nothing it does is hard to copy.",
            points: 1,
            principle: "Operational effectiveness is not strategy.",
          },
          {
            choice:
              "Commit to dense-city commuters: concentrate swap stations, design every model for swapping, and decline low-density markets.",
            outcome:
              "Swap density makes the scooter more convenient than plug-in rivals in Voltaro’s cities. Rivals selling everywhere cannot match station density without giving up their national reach, so the position holds even as prices fall.",
            points: 3,
            principle: "Trade-offs make a position defensible.",
          },
          {
            choice:
              "Add a premium sports model, a budget rural model and an export line to cover every segment.",
            outcome:
              "Engineering, service and marketing are spread thin. Rural buyers lack swap stations, premium buyers see a commuter brand, and the firm ends up with neither a cost advantage nor a distinctive offer.",
            points: 0,
            principle: "Serving everyone leaves a firm stuck in the middle.",
          },
        ],
      },
      {
        situation:
          "A national dealer chain offers to sell Voltaro scooters across hundreds of towns. Voltaro’s swap stations cover only its core cities, so the chain asks for a cheaper plug-in variant sold and serviced through its own workshops. The deal would roughly double unit volume.",
        options: [
          {
            choice:
              "Accept, and develop a plug-in variant sold and serviced through the dealer chain.",
            outcome:
              "Volume rises, but Voltaro now runs two product architectures and two service models. Engineering focus splits and the brand no longer means effortless swapping. Rivals with larger dealer networks compete directly on the new terms.",
            points: 1,
            principle: "Straddling blurs the trade-offs behind a position.",
          },
          {
            choice:
              "Accept, but sell the existing swappable model through dealers and let them arrange battery swapping locally.",
            outcome:
              "Riders in towns without stations cannot swap, and dealers improvise poor workarounds. Complaints spread to social media and damage the brand in core cities too. One activity has been copied without the system that made it valuable.",
            points: 0,
            principle: "Activities create value through fit, not in isolation.",
          },
          {
            choice:
              "Decline, and enter one more dense city only once station density there can match the core cities.",
            outcome:
              "Growth is slower but each new city reinforces the system: denser stations raise convenience, utilisation lowers cost per swap, and service hubs stay close to riders. The advantage compounds rather than dilutes.",
            points: 3,
            principle: "Fit: activities that reinforce one another.",
          },
        ],
      },
      {
        situation:
          "An unplanned pattern appears: delivery-fleet operators have become the fastest-growing users of Voltaro’s stations, renting batteries for scooters they own, some of them other brands. The sales team calls it a distraction from selling scooters to individual commuters.",
        options: [
          {
            choice: "Ignore it and keep the plan to sell scooters to individual commuters.",
            outcome:
              "Voltaro misses a source of demand that would raise station utilisation and density in its own cities. A rival battery-swap operator signs up the fleets and starts building a competing network on Voltaro’s home ground.",
            points: 1,
            principle: "Realised strategy includes emergent patterns worth noticing.",
          },
          {
            choice:
              "Run a fleet-subscription pilot in core cities and scale it only if it strengthens station density and utilisation.",
            outcome:
              "The pilot shows fleet demand fills stations at off-peak hours, cutting cost per swap and justifying denser coverage that commuters also value. Voltaro adopts the pattern because it reinforces the existing system.",
            points: 3,
            principle: "Recognise emergent strategy and steer it deliberately.",
          },
          {
            choice:
              "Pivot at once to a nationwide battery-swapping utility for all brands and wind down scooter manufacturing.",
            outcome:
              "The firm abandons its tested position on one early signal, spreads stations thinly across the country and enters a capital-heavy business where it has no advantage. Cash runs short before the new model proves itself.",
            points: 0,
            principle: "Emergence is not a licence to drift.",
          },
        ],
      },
    ],
    debrief:
      "The strongest path treats strategy as choice, not activity. Matching rivals’ efficiency kept Voltaro in the game but could not open a gap, because best practices spread. Committing to dense-city swapping created trade-offs rivals could not copy without giving something up, and refusing the dealer deal protected the fit among stations, scooters and service. The fleet pattern was emergent: the right response was neither denial nor a leap, but a test of whether the pattern reinforced the system. That is Porter and Mintzberg working together.",
  },
  quiz: [
    {
      stem: "A hotel chain installs the same revenue-management software its main rivals use and raises occupancy. In Porter’s terms, this is mainly:",
      options: [
        "A differentiated strategic position",
        "A trade-off that creates a defensible position",
        "Operational effectiveness that rivals can match",
        "An emergent strategy",
      ],
      answer: 2,
      explanation:
        "Rivals already use the same software, so the gain improves how well the chain performs similar activities, not what it does differently. That is operational effectiveness. The tempting answer is a differentiated position, but nothing here is unique or requires giving anything up, so it cannot sustain an advantage.",
    },
    {
      stem: "Which of these choices best illustrates a strategic trade-off?",
      options: [
        "A grocer refuses home delivery to keep stores small, low-cost and limited in range",
        "A bank buys faster software to reduce processing errors",
        "A retailer extends opening hours to match a rival",
        "A manufacturer adopts lean production in every plant",
      ],
      answer: 0,
      explanation:
        "The grocer gives up a service some customers want in order to protect a low-cost, limited-range model; a rival copying it must also give something up. The other options are improvements any firm could adopt. Lean production is tempting because it feels strategic, but it is a diffusible best practice.",
    },
    {
      stem: "A firm intended to sell enterprise software to large banks. Two years later most revenue comes from small lenders who found the product themselves. In Mintzberg’s terms, the small-lender business is:",
      options: [
        "Unrealised strategy",
        "Deliberate strategy",
        "Operational effectiveness",
        "Emergent strategy that managers may choose to reinforce",
      ],
      answer: 3,
      explanation:
        "The small-lender business is a pattern in action that nobody intended, which is emergent strategy. Managers now decide whether to reinforce it. Unrealised strategy is tempting, but that label belongs to the intended large-bank plan that did not happen, not to the business that did.",
    },
    {
      stem: "Why does Porter argue that fit among activities makes a strategic position more sustainable?",
      options: [
        "Fit lowers costs in every activity",
        "Rivals must match many interdependent activities at once, not just one",
        "Fit removes the need for trade-offs",
        "Customers prefer firms with consistent branding",
      ],
      answer: 1,
      explanation:
        "Fit makes each activity’s value depend on the others, so an imitator must reproduce the whole system, and the odds of doing so fall as links multiply. Lowering costs is tempting, but fit can raise some costs; its defensive power comes from interdependence, not from efficiency in each activity.",
    },
    {
      stem: "A start-up enters a new market where customer needs are unclear. Its founders ask how to make strategy. Which advice best reflects this session?",
      options: [
        "Complete a detailed five-year plan before launching anything",
        "Make no commitments until the market is fully understood",
        "Set broad direction and limits, act, and reinforce patterns that build a coherent position",
        "Copy the practices of the most successful incumbent",
      ],
      answer: 2,
      explanation:
        "Under uncertainty, analysis cannot settle everything in advance, so the firm should fix direction and boundaries while learning from action and backing patterns that strengthen fit. Avoiding commitments is tempting, but it is drift: without commitments there are no trade-offs and nothing to learn from.",
    },
  ],
  badge: {
    name: "Position and Pattern",
    description:
      "Shows you can tell strategy from operational effectiveness and read how deliberate and emergent choices combine.",
  },
} satisfies InteractivePack;
