import type { InteractivePack } from "./interactiveTypes";

export const session20Pack = {
  number: "20",
  firstPrinciples: [
    {
      premise:
        "People with partial information must coordinate, and gathering, checking and passing information costs time and attention.",
      implication:
        "Structure, layers and rules are designs for economising on that cost; change the cost and the best design changes.",
    },
    {
      premise:
        "Routines and identities that produced past success are costly to unlearn, and those who benefit from them resist change.",
      implication:
        "Redesign needs deliberate leadership action; better technology alone will not move a successful firm.",
    },
    {
      premise:
        "Accountability and trust attach to people, not software, and many choices involve trade-offs between values.",
      implication:
        "Managers remain responsible for judgement and development even as AI absorbs monitoring and reporting.",
    },
    {
      premise: "Anything cheap for one firm to acquire is cheap for its rivals too.",
      implication:
        "Widely available AI yields parity; advantage comes from scarce complementary assets and the ability to learn faster.",
    },
  ],
  socratic: [
    {
      question:
        "Why does a large firm have middle managers at all, rather than everyone reporting to the chief executive?",
      hint: "Think about how much information one person can absorb and act on.",
      reasoning:
        "One person’s attention is limited, so a firm builds layers to filter, aggregate and relay information and to coordinate across units. Middle managers are partly an information-processing device. The number of layers reflects how much each manager can handle, which sets the span of control. Hierarchy is therefore a response to a cost, not an end in itself.",
    },
    {
      question:
        "If AI can summarise reports and monitor performance continuously, what happens to the optimal span of control?",
      hint: "Which part of the manager’s workload does that remove, and which part remains?",
      reasoning:
        "If monitoring and reporting cost less per subordinate, a manager can oversee more people, so spans widen and some layers become redundant. The limit shifts to tasks that do not get cheaper: coaching, resolving conflicts and making judgement calls. The new optimum depends on how much of each manager’s job was information relay rather than judgement, which varies by unit.",
    },
    {
      question:
        "Why might a highly successful firm fail to make this redesign even when its leaders understand the logic?",
      hint: "Consider whose power, routines and rewards are tied to the current structure.",
      reasoning:
        "Inertia. Existing layers embody careers, incentives and identities, and people whose roles depend on relaying information have reasons to resist. Profitable routines also make change look risky. Understanding is not enough: redesign requires deliberate leadership action across strategy, structure, systems and culture together, often before declining performance makes the need obvious.",
    },
    {
      question: "For a start-up, does cheaper AI-driven building create a competitive advantage?",
      hint: "Apply VRIO to a capability every founder can rent.",
      reasoning:
        "It lowers the cost of entry and experimentation, which helps a founder start and test fast. But a capability rented from the same models by every rival is valuable without being rare, so it delivers parity. Advantage must come from what stays scarce: proprietary data, customer relationships, distribution, regulatory position, or organisational learning that compounds as the firm scales.",
    },
    {
      question: "When could flattening with AI make an organisation worse rather than better?",
      hint: "Think about tacit knowledge, novel situations and the pipeline of future leaders.",
      reasoning:
        "Where work depends on tacit knowledge, novel problems or high-stakes judgement, removing layers removes capacity for coaching and exception handling. Wider spans can thin out apprenticeship and weaken the future leadership bench. Continuous monitoring can also recentralise control and discourage initiative. Flattening fits routine, measurable work best; elsewhere a firm should keep managers and redirect their time to judgement.",
    },
  ],
  simulation: {
    title: "Redesigning Sanchar Logistics for AI",
    role: "You lead Sanchar Logistics as its newly appointed chief executive.",
    brief:
      "Sanchar Logistics is a fictional mid-sized Indian third-party logistics firm serving e-commerce sellers and manufacturers from warehouses across several states. It grew by building a tall regional hierarchy: area managers compile daily reports, regional heads approve exceptions and a central planning team allocates trucks. Rivals and well-funded start-ups now use AI for route planning, demand forecasting and automated customer updates. The board wants faster decisions and lower overheads without damaging service quality or losing the experienced managers who know key customers. You have three decisions to make over the next year.",
    rounds: [
      {
        situation:
          "An internal review finds that area managers spend most of their day compiling reports that an AI system could generate automatically. Regional heads argue for keeping the structure and simply giving everyone AI tools. A consultant proposes cutting the entire area-manager layer within one quarter.",
        options: [
          {
            choice:
              "Give everyone AI tools and keep the existing structure and reporting lines unchanged.",
            outcome:
              "Reports arrive faster, but approvals still pass through the same layers, so decision speed barely improves. Managers fill freed time with more reporting. Costs fall little, and the firm has automated its old workflow instead of redesigning around the new cost of coordination.",
            points: 1,
            principle: "Adding AI without redesign automates yesterday’s workflow.",
          },
          {
            choice:
              "Map which managerial tasks are information relay and which are judgement, then redesign roles and spans around that map.",
            outcome:
              "The map shows relay work concentrated in reporting, while customer escalations and crew development need judgement. Sanchar merges some area roles, widens spans and redirects remaining managers to exceptions and coaching. Decisions speed up without losing key customer knowledge.",
            points: 3,
            principle: "Separate information processing from judgement before redesigning.",
          },
          {
            choice:
              "Remove the entire area-manager layer within one quarter and route all decisions through AI dashboards to regional heads.",
            outcome:
              "Overheads drop quickly, but regional heads are swamped by exceptions the dashboards cannot resolve. Experienced managers who held key customer relationships leave, service failures rise and the firm quietly rehires. The cut removed judgement along with relay work.",
            points: 0,
            principle: "Flattening that removes judgement capacity backfires.",
          },
        ],
      },
      {
        situation:
          "Six months on, spans of control have widened. Regional heads now see real-time dashboards for every warehouse. Some want to use them to approve every truck allocation centrally. Warehouse leads complain that their initiative is being second-guessed and that local conditions, such as road closures, never appear in the data.",
        options: [
          {
            choice:
              "Centralise all allocation decisions, since headquarters now has better data than the warehouses.",
            outcome:
              "Allocations look optimal on paper, but local disruptions are missed and warehouse leads stop raising problems. Response times worsen. The dashboards gave the centre visibility, not context, and recentralisation drained initiative at the edge of the organisation.",
            points: 0,
            principle: "More data at the centre does not justify recentralising.",
          },
          {
            choice:
              "Push decision rights to warehouse leads, set clear output targets, and use dashboards to review results and flag exceptions.",
            outcome:
              "Leads decide with local context, the centre judges outcomes rather than activity, and exceptions are escalated quickly. Output controls fit the new measurement capacity, and wide spans stay workable because managers coach on results rather than approving each move.",
            points: 3,
            principle: "Match decision rights to context; shift to output controls.",
          },
          {
            choice:
              "Let each region choose its own approach and compare results at the end of the year.",
            outcome:
              "Some regions do well and others drift. Without shared design principles the comparisons are hard to interpret, and customers see inconsistent service. Learning is slow because the firm waits a year before looking at what worked.",
            points: 1,
            principle: "Experimentation needs design principles and fast feedback.",
          },
        ],
      },
      {
        situation:
          "Sanchar’s planning team has built an AI routing tool that performs well. A board member proposes selling it as a software product to other logistics firms. Meanwhile, a start-up is offering Sanchar’s customers a comparable tool, built on the same publicly available models, at a low price.",
        options: [
          {
            choice:
              "Launch the tool as a standalone software business, betting that the routing algorithm itself is the advantage.",
            outcome:
              "The start-up and others match features quickly because they use the same models. Price competition erodes margins, and the software venture distracts managers from core operations. The algorithm was valuable but neither rare nor hard to imitate.",
            points: 0,
            principle: "Widely available AI capability yields parity, not advantage.",
          },
          {
            choice: "Abandon internal development and license the start-up’s tool to save cost.",
            outcome:
              "Costs fall, but Sanchar now uses the same tool as its rivals, and its operational data improves someone else’s product. The firm reaches parity at best and gives up a learning capability it had begun to build.",
            points: 1,
            principle: "Outsourcing a learning capability surrenders a potential advantage.",
          },
          {
            choice:
              "Invest in what rivals cannot rent: proprietary delivery data, integration with customers’ systems and routines that keep improving the tool.",
            outcome:
              "The tool keeps improving on Sanchar’s own operational data, and customers who integrate deeply face higher switching costs. The start-up can copy features but not the data or relationships. Advantage rests on complementary assets organised to keep learning.",
            points: 3,
            principle: "Advantage shifts to scarce complementary assets and learning.",
          },
        ],
      },
    ],
    debrief:
      "Each round tested one idea from the session. In round one, the strong move separated information relay from judgement before redesigning, avoiding both inertia and blind flattening. In round two, better data at the centre did not justify recentralising; decision rights belong where context sits, governed by output controls. In round three, a capability built on widely available models offered parity, so advantage had to come from proprietary data, customer integration and learning routines. AI changes the cost of coordination; strategy still decides what to do with the savings.",
  },
  quiz: [
    {
      stem: "A bank introduces AI that drafts all branch performance reports. Nothing else changes. Twelve months later, decision speed is unchanged. What is the most likely explanation?",
      options: [
        "The AI tool was poorly chosen",
        "Approval layers and decision rights stayed the same, so only reporting got faster",
        "Staff lacked training in using AI",
        "Branch managers had too few direct reports",
      ],
      answer: 1,
      explanation:
        "Structure determines how decisions travel. If the same layers still approve every action, faster reports do not change decision speed. Training is the tempting answer, but even well-trained staff cannot bypass unchanged approval routes; the binding constraint is the organisational design, not how well people use the tool.",
    },
    {
      stem: "In a firm that has flattened its hierarchy with AI support, which managerial task is least likely to be absorbed by AI?",
      options: [
        "Consolidating weekly sales data",
        "Flagging deviations from targets",
        "Drafting status summaries for leadership",
        "Choosing between two units’ conflicting priorities and owning the outcome",
      ],
      answer: 3,
      explanation:
        "Resolving conflicts between units involves trade-offs, values and accountability that cannot be assigned to software. Flagging deviations is tempting because it looks like judgement, but it is pattern detection against a defined target, which AI handles well.",
    },
    {
      stem: "A start-up builds a product within weeks on a widely available foundation model. Rivals can access the same model. Under Barney’s VRIO framework, what does the product alone most likely provide?",
      options: [
        "Competitive parity",
        "Temporary competitive advantage",
        "Sustained competitive advantage",
        "Competitive disadvantage",
      ],
      answer: 0,
      explanation:
        "A capability rivals can reach through the same models is valuable but not rare, which VRIO associates with parity. Temporary advantage is tempting because the start-up moved first, but when building is equally fast for rivals, any lead is too short to count as advantage.",
    },
    {
      stem: "After adopting AI monitoring, a firm widens every manager’s span of control substantially across all units. Where is this most likely to backfire?",
      options: [
        "A team processing standard invoices",
        "A call centre using scripted responses",
        "A research team developing novel products with junior scientists",
        "A warehouse picking team with clear output metrics",
      ],
      answer: 2,
      explanation:
        "Novel work and inexperienced staff need coaching and judgement, which monitoring does not make cheaper. The call centre is tempting because it employs many people, but scripted, measurable work is exactly where AI-supported wide spans fit best.",
    },
    {
      stem: "A market leader’s executives agree that AI should reshape their structure, yet two years later nothing has changed, while rivals using the same tools have redesigned. Which explanation best fits?",
      options: [
        "The technology is still immature",
        "Organisational inertia: routines, incentives and roles tied to the current structure resist redesign",
        "Customers do not want the firm to change",
        "The firm lacks the capital to invest",
      ],
      answer: 1,
      explanation:
        "Agreement on the logic does not move a firm whose careers, rewards and routines depend on the current design; that is inertia. Immature technology is tempting, but rivals redesigning with the same tools show the binding constraint is internal, not technical.",
    },
  ],
  badge: {
    name: "Organisation Architect",
    description:
      "Shows you can redesign structure, managerial roles and scaling paths around the economics of AI-era coordination.",
  },
} satisfies InteractivePack;
