import type { InteractivePack } from "./interactiveTypes";

export const session02Pack = {
  number: "02",
  firstPrinciples: [
    {
      premise:
        "People commit scarce effort and capital over long horizons only when they share a reason that outlasts any single plan.",
      implication:
        "A firm needs a stable purpose to hold its people and backers through setbacks that no forecast predicted.",
    },
    {
      premise: "A firm survives only if customers value its offer above the cost of producing it.",
      implication:
        "Purpose must connect to value creation and capture, or the firm cannot fund its own mission.",
    },
    {
      premise:
        "Organisations drift towards their current trajectory unless a measured target exposes the shortfall.",
      implication:
        "Ambition must be quantified as a value gap so that effort can be directed at closing it.",
    },
    {
      premise: "The future of a long-horizon goal cannot be forecast with confidence.",
      implication:
        "Fix the ends and values, keep the means flexible, and re-estimate the gap as evidence arrives.",
    },
  ],
  socratic: [
    {
      question:
        "Why might a founder keep funding a venture after the numbers say it should be closed?",
      hint: "Think about what the founder believes the venture is for, not only what it earns.",
      reasoning:
        "Because the commitment rests on purpose, not only on expected return. A founder who believes the venture exists to change an industry treats losses as the cost of a climb rather than a verdict. Purpose supplies the reason to persist that no spreadsheet can, which is why it sits upstream of positioning and planning.",
    },
    {
      question: "If purpose stays fixed, what must change for the firm to make progress?",
      hint: "Separate why the firm exists from where it is going next.",
      reasoning:
        "The envisioned future and the strategy must change. Collins and Porras separate a fixed core ideology from an envisioned future that is reached and replaced. Strategy, the choices that move the firm forward, changes even more often. Progress comes from stretching goals and revising means while the core stays put.",
    },
    {
      question: "How do you know whether a stated value is real?",
      hint: "Look for a moment when holding the value was expensive.",
      reasoning:
        "A value is real when the firm keeps it at a cost: it refuses a profitable option, accepts a slower path or bears a risk others avoid. If a value never forces a refusal, it describes nothing. Testing values against costly decisions separates working ideology from decoration.",
    },
    {
      question: "How does a purpose become something a board can manage against?",
      hint: "Compare where the firm promises to be with where it is heading now.",
      reasoning:
        "Translate the vision into a stretch target, project the business-as-usual trajectory, and measure the difference: the value gap. Break that gap into strategic themes with owners and measures. Kaplan, Norton and Barrows use this logic so that ambition becomes a set of accountable targets without being scaled down.",
    },
    {
      question:
        "When conditions shift sharply and forecasts fail, what should a firm hold constant, and what should it revise?",
      hint: "Ask which layer was never meant to depend on a forecast.",
      reasoning:
        "Hold purpose and values, which never relied on prediction. Revise the strategy and re-estimate the value gap, because both rested on assumptions that have now changed. The boundary condition is that a gap computed once and defended rigidly becomes a fiction; its value lies in honest re-measurement against a stable destination.",
    },
  ],
  simulation: {
    title: "Holding the Purpose, Closing the Gap",
    role: "You lead Prakriti Mobility, an Indian maker of electric three-wheelers for last-mile transport.",
    brief:
      "Prakriti Mobility builds electric cargo and passenger three-wheelers sold mainly to owner-drivers in mid-sized Indian cities. Its founders started the firm to make clean transport affordable for people who earn their living on the road. The firm is growing but still loses money on each vehicle once financing support and service costs are counted. A new investor has joined the board and wants a clear statement of what the firm is trying to achieve, a measurable target and a plan to reach it.",
    rounds: [
      {
        situation:
          "The board asks you to anchor the firm’s direction in a single statement before the next funding round. Three drafts are on the table. Whichever you choose will shape hiring, product decisions and the measures investors use to judge whether the firm is making progress.",
        options: [
          {
            choice: "Become India’s best electric three-wheeler manufacturer.",
            outcome:
              "The statement is easy to agree on but is bound to one product. It gives no reason to pursue battery swapping or driver financing, and it will date quickly as the category and its technology change.",
            points: 1,
            principle: "Product-bound visions limit strategic freedom.",
          },
          {
            choice:
              "Make clean transport affordable for every driver who earns a living on the road, with a ten-year target for drivers served.",
            outcome:
              "The purpose is anchored in a customer need and paired with a time-bound goal. It justifies moves beyond vehicles, such as financing and charging, and gives the board a destination it can measure.",
            points: 3,
            principle: "Enduring purpose plus a measurable BHAG.",
          },
          {
            choice: "Grow revenue as fast as possible to attract the next funding round.",
            outcome:
              "The goal is measurable but has no purpose behind it. Teams chase any sale, including fleet deals that undercut the driver-owners the founders set out to serve, and the firm’s identity blurs.",
            points: 0,
            principle: "Value pursued without purpose drifts.",
          },
        ],
      },
      {
        situation:
          "Projections show that at its current pace Prakriti will serve well under half of the drivers named in its ten-year target. The new investor wants to know, before approving the annual budget, how you intend to deal with the shortfall and who will be accountable for it.",
        options: [
          {
            choice: "Lower the target to match the current trajectory so the plan looks credible.",
            outcome:
              "The plan now looks safe, but the stretch is gone and nobody is asked to do anything differently. The firm settles into business as usual, and the founding ambition quietly disappears from board discussions.",
            points: 0,
            principle: "Shrinking the vision erases the value gap.",
          },
          {
            choice: "Ask every department to grow its own output by the same percentage.",
            outcome:
              "Effort rises everywhere but without focus. Some units cannot move the drivers-served number at all, nobody owns the biggest sources of shortfall, and resources are spread thin across low-impact work.",
            points: 1,
            principle: "Undifferentiated targets do not close a gap.",
          },
          {
            choice:
              "Break the gap into themes such as driver financing, battery-swap cost and new cities, each with an owner and a target.",
            outcome:
              "Each part of the shortfall now has an accountable team and a measure. The board can see which themes are closing, which are lagging and where to shift people and capital next.",
            points: 3,
            principle: "Decompose the value gap into owned strategic themes.",
          },
        ],
      },
      {
        situation:
          "Two years in, a sudden cut in purchase subsidies raises the effective price of a vehicle for drivers, and battery prices turn volatile. Your financing theme is now far behind plan, and the board asks what the firm should hold constant and what it should change.",
        options: [
          {
            choice:
              "Keep the purpose and values, redesign the financing and service model, and re-estimate the value gap with the board.",
            outcome:
              "The firm stays true to its reason for existing while changing its means. An honest new gap estimate keeps investors informed, shows which themes need more resources and preserves trust in management.",
            points: 3,
            principle: "Fix the ends, flex the means, re-measure the gap.",
          },
          {
            choice: "Hold the original plan unchanged and wait for conditions to return to normal.",
            outcome:
              "The plan no longer matches reality. Losses grow while the board receives figures that everyone knows are out of date, trust in management erodes, and the gap widens without anyone acting on it.",
            points: 1,
            principle: "Rigid plans fail under radical uncertainty.",
          },
          {
            choice: "Drop driver-owners and sell only to large fleet operators with better credit.",
            outcome:
              "Short-term cash improves, but the firm abandons the people its purpose names. Staff and early backers question what the company now stands for, and its distinctive position among drivers fades.",
            points: 0,
            principle: "Abandoning purpose to escape short-term pressure.",
          },
        ],
      },
    ],
    debrief:
      "The strongest choices kept two things apart: a purpose that stays fixed and the targets and means that move. A customer-anchored purpose with a time-bound goal gave Prakriti room to act beyond its product. Measuring the shortfall and breaking it into owned themes turned ambition into accountable work. When conditions shifted, holding the purpose while redesigning the means and re-estimating the gap preserved both credibility and direction. The weaker choices either diluted the ambition, spread effort without focus or traded purpose for short-term cash.",
  },
  quiz: [
    {
      stem: "A firm’s values list includes “customer trust above revenue”, yet it has never turned down a profitable deal on those grounds. What is the most reasonable conclusion?",
      options: [
        "The value is working because no conflict has arisen",
        "The firm should add more values to the list",
        "The value is untested and may be decorative",
        "Values matter only for marketing",
      ],
      answer: 2,
      explanation:
        "A value proves itself when the firm keeps it at a cost. Without a costly refusal there is no evidence it constrains behaviour. The tempting distractor, that no conflict has arisen, is possible but unproven: a value never tested against a profitable deal cannot yet be shown to constrain anything, so examine it rather than assume it works.",
    },
    {
      stem: "Which change is most consistent with keeping a core purpose fixed while making progress?",
      options: [
        "Replacing a reached ten-year goal with a new, harder one",
        "Rewriting the core purpose after a poor year",
        "Dropping a core value that slowed growth",
        "Choosing a vision tied to one product line",
      ],
      answer: 0,
      explanation:
        "Collins and Porras treat the envisioned future as something to reach and replace, while core purpose and values endure. Rewriting purpose after one bad year confuses the fixed core with the changing goals, which is the most tempting error because it feels responsive.",
    },
    {
      stem: "Customers will pay up to 100 units for a product that costs 60 to make. The firm charges 90. How is the value split?",
      options: [
        "Firm captures 40; customer captures nothing",
        "Firm captures 10; customer captures 30",
        "Total value is 90; firm captures 90",
        "Firm captures 30; customer captures 10",
      ],
      answer: 3,
      explanation:
        "Value created is willingness to pay minus cost, 40. The firm captures price minus cost, 30, and the customer keeps willingness to pay minus price, 10. The tempting reversal swaps the two shares; remember price divides value between buyer and seller.",
    },
    {
      stem: "A firm’s vision targets revenue three times today’s within ten years; its current trajectory reaches twice today’s. What should strategy work do first?",
      options: [
        "Lower the target to twice today’s revenue",
        "Break the shortfall into themes with owners and measures",
        "Ask all units to grow by the same rate",
        "Ignore the projection because the future is uncertain",
      ],
      answer: 1,
      explanation:
        "The shortfall is the value gap. Decomposing it into strategic themes, each owned and measured, lets the firm direct effort where it can close the gap. Uniform growth targets are tempting because they feel fair, but they ignore where the shortfall actually lies.",
    },
    {
      stem: "Under radical uncertainty, a firm’s long-range plan rests on forecasts that keep failing. Which response best fits this session’s logic?",
      options: [
        "Abandon the purpose and pursue whatever is profitable now",
        "Defend the original plan to signal commitment",
        "Hold purpose and values; revise strategy and re-estimate the gap",
        "Stop setting targets because nothing can be measured",
      ],
      answer: 2,
      explanation:
        "Purpose and values never depended on forecasts, so they hold; strategy and the value gap did, so they are revised. Defending the plan is tempting because it looks committed, but it confuses commitment to ends with rigidity about means.",
    },
  ],
  badge: {
    name: "Purpose to Value Gap",
    description:
      "Shows you can link a firm’s purpose to value creation and quantify the gap strategy must close.",
  },
} satisfies InteractivePack;
