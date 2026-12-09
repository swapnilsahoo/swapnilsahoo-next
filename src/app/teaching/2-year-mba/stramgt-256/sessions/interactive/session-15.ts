import type { InteractivePack } from "./interactiveTypes";

export const session15Pack = {
  number: "15",
  firstPrinciples: [
    {
      premise:
        "Managers act on what they are measured, funded and rewarded for, not on what strategy documents say.",
      implication:
        "A strategy must be translated into budgets, targets and incentives, or it will not shape behaviour.",
    },
    {
      premise:
        "Knowledge about each market sits mostly with the people running that business, not with head office.",
      implication:
        "The centre should delegate decisions where local knowledge dominates and keep those with cross-business effects or capital trade-offs.",
    },
    {
      premise:
        "Capital spent on one business cannot be spent on another; every allocation carries an opportunity cost.",
      implication:
        "Portfolio management compares businesses against each other and against exit, not against their own funding history.",
    },
    {
      premise:
        "Errors detected late are expensive to fix; errors detected early are cheap to correct.",
      implication:
        "Performance reviews should test the plan’s assumptions often enough to change course before resources are sunk.",
    },
  ],
  socratic: [
    {
      question:
        "If a strategy is sound but results disappoint, where between the boardroom and the front line could the value have gone?",
      hint: "Trace the path from plan to customer: who must fund, staff, decide and act?",
      reasoning:
        "Value can leak at every hand-off: the plan may rest on unrealistic assumptions, resources may arrive late or not at all, priorities may be unclear, ownership diffuse and shortfalls detected slowly. Mankins and Steele call this the strategy-to-performance gap. Execution is not a single act but a chain, and the weakest link sets the result.",
    },
    {
      question:
        "In a firm with many businesses, why can’t head office simply make all the important decisions itself?",
      hint: "Consider who knows each market best and how many decisions the centre can process.",
      reasoning:
        "The centre has limited attention and less market knowledge than unit leaders, so centralising everything slows responses and pushes poor information upwards. The centre must choose what to keep: typically capital allocation, senior appointments and decisions with cross-business effects. Goold and Campbell’s styles, from strategic planning to financial control, are different answers to this division of labour.",
    },
    {
      question:
        "Given limited capital, what should decide whether a business receives more investment next year than last?",
      hint: "Last year’s budget is a history, not a reason.",
      reasoning:
        "Investment should follow expected returns relative to the cost of capital, the business’s value to the portfolio, and whether the centre adds value to it. Incremental budgeting fails these tests because it funds the past. Strong portfolio managers compare businesses against each other and against selling or closing them, so capital moves to the best opportunities rather than the loudest units.",
    },
    {
      question:
        "Should a cloud business and a new healthcare venture inside the same company be judged by the same performance measures?",
      hint: "Ask what each business can credibly deliver at its stage.",
      reasoning:
        "No. A mature, profitable business can be held to margins, cash and return on capital. A new venture cannot yet earn such returns, so it needs milestones that measure learning: adoption, unit economics, technical progress. Uniform measures either kill promising bets early or excuse mature units. The centre should vary measures but set a clear rule for when a venture must start earning.",
    },
    {
      question:
        "When might a hands-off, financial-control style outperform close strategic involvement, even for a sophisticated corporate centre?",
      hint: "Consider how related the businesses are and what the centre actually knows.",
      reasoning:
        "When businesses share few resources and the centre lacks deep knowledge of their markets, close involvement adds cost and delay without insight. Financial control lets capable managers act quickly while the centre disciplines capital. The boundary condition is relatedness: where businesses depend on shared technology, customers or infrastructure, hands-off governance misses the linkages that justify owning them together.",
    },
  ],
  simulation: {
    title: "Steering the Navrang Group Portfolio",
    role: "You lead the corporate strategy office of Navrang Group, a diversified Indian company.",
    brief:
      "Navrang Group, based in Pune, owns three businesses: a mature packaged-foods company that generates most of the group’s cash, a fast-growing logistics platform serving e-commerce sellers, and a two-year-old digital health venture that has not yet found a profitable model. Last year the board approved a strategy to become the operating backbone of India’s consumer economy, but two of the three units are behind plan. The chief executive has asked you to recommend how the centre should govern, fund and measure the businesses over the next three years.",
    rounds: [
      {
        situation:
          "The logistics platform missed its revenue target by a wide margin. Its head says customer demand was strong but the warehouse expansion approved in the plan was delayed by group procurement rules. The foods head argues the logistics plan was over-ambitious from the start. The board wants to know what went wrong before the next budget.",
        options: [
          {
            choice: "Replace the logistics head and set a lower, achievable target for next year.",
            outcome:
              "The new target is met, but nobody learns whether the shortfall came from the plan’s assumptions or the delayed warehouses. If procurement rules caused it, the same bottleneck will slow the next initiative, and the new head inherits the problem.",
            points: 1,
            principle: "Diagnose the strategy-to-performance gap before acting on it.",
          },
          {
            choice:
              "Review results against the plan’s specific assumptions on demand, capacity timing and resource delivery to separate assumption errors from execution failures.",
            outcome:
              "The review shows demand was close to plan but capacity arrived late because of central approval delays. The board fixes the approval process and keeps the strategy. The next plan includes resource-delivery milestones tracked quarterly, so leaks surface early.",
            points: 3,
            principle: "Track results against assumptions to locate value leakage.",
          },
          {
            choice:
              "Accept the foods head’s view and cut logistics investment to protect group margins.",
            outcome:
              "Group margins improve briefly, but a growing business loses capacity just as demand is strong, and rivals win sellers Navrang could have served. The decision rewarded the most persuasive internal voice, not evidence about where the gap arose.",
            points: 0,
            principle: "Allocate by evidence, not internal politics.",
          },
        ],
      },
      {
        situation:
          "The centre must set next year’s capital budget. The foods business asks for its usual allocation to refresh plants. Logistics wants a large increase for warehouses. The health venture wants enough to run for two more years. Total requests exceed available capital, and the board will not take on new debt.",
        options: [
          {
            choice:
              "Cut every unit’s request by the same percentage so all heads share the pain equally.",
            outcome:
              "The process feels fair and avoids conflict, but it underfunds the highest-return opportunity and keeps marginal projects alive. Capital follows requests and history rather than value, the very inertia portfolio management is meant to break.",
            points: 0,
            principle: "Reallocate capital by expected value, not equal shares.",
          },
          {
            choice:
              "Rank projects across units by expected return and strategic fit, fund logistics capacity and foods maintenance, and stage health funding against milestones.",
            outcome:
              "Capital moves to the clearest returns while the venture keeps the chance to prove itself. Foods retains essential investment. The health team knows the next tranche depends on evidence of adoption and unit economics, which sharpens its focus.",
            points: 3,
            principle: "Portfolio management means deliberate reallocation and staged funding.",
          },
          {
            choice:
              "Fund the health venture fully for two years, since long-horizon bets need patient capital, and trim logistics.",
            outcome:
              "The venture gains runway but faces no checkpoints, so weak assumptions can persist for two years. Logistics, the business with proven demand, is starved. Patient capital has value, but without milestones it becomes unmonitored capital.",
            points: 1,
            principle: "Patient capital still needs milestones and review.",
          },
        ],
      },
      {
        situation:
          "The chief executive wants one governance model for the group. The foods business is mature and largely independent. Logistics shares customers and data with foods. The health venture is early and uncertain. Every unit head wants more autonomy, and the board wants clearer accountability.",
        options: [
          {
            choice:
              "Adopt tight strategic planning for all three units, with the centre approving major operating decisions.",
            outcome:
              "Coordination between foods and logistics improves, but decisions in health slow down and the foods team resents oversight it does not need. The centre becomes a bottleneck, repeating the approval delays that hurt logistics last year.",
            points: 1,
            principle: "Over-control turns the centre into a bottleneck.",
          },
          {
            choice:
              "Use financial control for foods, active oversight of the foods–logistics linkage, and milestone-based governance with clear decision rights for health.",
            outcome:
              "Each business gets the involvement its economics justify. The centre concentrates attention where linkages create value and where capital is most at risk, while foods runs against financial targets. Accountability rises because each head knows what the centre will and will not decide.",
            points: 3,
            principle: "Match governance style to relatedness and maturity.",
          },
          {
            choice:
              "Give all units full autonomy with group-wide profit targets and let results decide future funding.",
            outcome:
              "Unit heads move quickly, but the health venture cannot meet profit targets at its stage and is cut prematurely, while foods and logistics stop sharing data because no one owns the linkage. Simple targets ignore what each business is for.",
            points: 0,
            principle: "Uniform financial targets misread businesses at different stages.",
          },
        ],
      },
    ],
    debrief:
      "Each round tested a different implementation lever. In the first, the best move diagnosed the strategy-to-performance gap by tracking assumptions rather than punishing a person. In the second, the strongest answer reallocated capital across units and staged funding for an uncertain bet, rather than letting history or equal shares decide. In the third, governance worked best when matched to each business’s maturity and links with others. Together they define the centre’s job: decide what to control, move resources deliberately and measure each business by what it can deliver.",
  },
  quiz: [
    {
      stem: "A conglomerate’s businesses share no customers, technology or channels, and head office has little industry expertise in most of them. Which governance style is most defensible?",
      options: [
        "Strategic planning, with the centre shaping each business strategy",
        "Financial control, with targets set centrally and strategy delegated",
        "Full centralisation of operating decisions at head office",
        "Rotating unit heads every year to prevent capture",
      ],
      answer: 1,
      explanation:
        "With unrelated businesses and limited central knowledge, close involvement adds delay without insight; financial control lets informed managers decide while the centre disciplines capital. Strategic planning tempts because it sounds rigorous, but it adds value only where the centre understands the markets and the linkages between businesses.",
    },
    {
      stem: "A division missed its plan. Demand matched forecasts, but engineers promised in the plan were reassigned elsewhere mid-year. What does this pattern most suggest?",
      options: [
        "The strategy rested on wrong market assumptions",
        "The division head lacks capability",
        "Value leaked through resource deployment, an execution gap",
        "The target should simply be lowered next year",
      ],
      answer: 2,
      explanation:
        "Demand matched the plan, so the market assumption held. The shortfall came from resources not deployed as planned, a leak Mankins and Steele highlight. Blaming the division head is tempting, but nothing shows the person, rather than the allocation process, caused the gap.",
    },
    {
      stem: "A firm funds each unit at last year’s budget plus inflation. Its fastest-growing unit is capacity-constrained while a declining unit holds surplus cash. What is the core problem?",
      options: [
        "Capital follows history rather than expected returns across the portfolio",
        "The growing unit should be spun off immediately",
        "The inflation adjustment is too generous",
        "The declining unit needs a new marketing strategy",
      ],
      answer: 0,
      explanation:
        "Incremental budgeting preserves past allocations, so capital stays where it was instead of moving to the best opportunities. Spinning off the growing unit tempts as decisive action, but it gives the opportunity away rather than fixing the allocation process that starved it.",
    },
    {
      stem: "A corporation judges a two-year-old venture by return on capital, exactly as it judges its mature units. What is the most likely consequence?",
      options: [
        "The venture will be managed more efficiently",
        "Mature units will lose motivation",
        "Corporate overhead will fall",
        "Promising ventures will be cut before they can prove their model",
      ],
      answer: 3,
      explanation:
        "A young venture cannot yet earn mature-unit returns, so a uniform measure makes it look like a failure whatever its progress; learning milestones fit better. The efficiency option tempts because discipline sounds healthy, but the wrong measure disciplines the wrong behaviour.",
    },
    {
      stem: "Which situation most strongly justifies close strategic involvement by a corporate centre in its businesses?",
      options: [
        "Businesses are unrelated and the centre lacks industry knowledge",
        "Businesses share infrastructure and customers, and the centre understands those linkages",
        "Each business is profitable and growing on its own",
        "The board wants to reduce head-office cost",
      ],
      answer: 1,
      explanation:
        "Close involvement pays when linkages exist that no single unit will manage alone and the centre has the knowledge to manage them. Independently profitable businesses tempt as candidates for attention, but without linkages, central involvement adds cost and delay without adding value.",
    },
  ],
  badge: {
    name: "Execution Architect",
    description:
      "Shows you can turn corporate strategy into governance, capital allocation and measures that deliver it.",
  },
} satisfies InteractivePack;
