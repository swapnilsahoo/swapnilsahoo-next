import type { SessionGuide } from "../sessionGuideTypes";

export const session20Guide = {
  number: "20",
  question:
    "As AI cheapens coordination and creation, how should firms redesign organisations, managerial work and scaling paths?",
  summary:
    "AI lowers the cost of processing information, which shifts the economics of hierarchy, span of control and firm size. This session asks what that means for organisational design, for what managers are paid to do, and for how new ventures scale, using Amazon in 2026 to integrate the course.",
  hook: "Structure is a bet on what coordination costs.",
  provocations: [
    "If software can route information faster than any middle manager, what exactly is the second layer of a hierarchy still for?",
    "When every rival can rent the same AI models, where can an AI-era advantage actually come from?",
  ],
  whyItMatters: [
    "Every structure you have studied in the implementation sessions answers one problem: people with partial information must act together. Layers, rules and reporting lines exist because gathering, filtering and passing information is costly. AI attacks that cost directly. When it falls, the right number of layers, the right span of control and even the right size of firm can change.",
    "That makes AI an implementation question, not only a technology question. Firms that bolt AI onto an old design often gain little, because the old design was built for the old cost. Founders face the mirror image: small teams can now attempt what once needed a large organisation, and so can their rivals.",
  ],
  objectives: [
    "Explain how falling information-processing costs change the case for hierarchy, span of control and formalisation.",
    "Diagnose organisational inertia that prevents a successful firm from redesigning around AI.",
    "Distinguish managerial work that AI can absorb from judgement, accountability and coordination that remain human.",
    "Evaluate when AI lets a start-up scale with a small team, and when advantage still needs scarce complementary assets.",
  ],
  coreIdeas: [
    {
      title: "Redesigning organisations when coordination gets cheaper",
      paragraphs: [
        "Structure rests on four building blocks: specialisation, formalisation, centralisation and hierarchy. Each is partly a response to information cost. Layers exist because a manager can only absorb, check and relay so much; rules exist because writing a procedure once is cheaper than deciding every case afresh. If AI can summarise, monitor and route information at near-zero marginal cost, the economics behind each block shift, and wider spans and flatter hierarchies become feasible.",
        "The shift is not automatic. Successful firms suffer inertia: the structure that won one era hardens into routines, incentives and identities that resist change, as Kodak and Nokia showed in earlier technology shifts. Redesign means changing strategy, structure, systems and culture together. Adding AI tools to an unchanged design usually automates yesterday’s workflow rather than building tomorrow’s organisation.",
      ],
      inPractice:
        "Amazon’s small teams with single-threaded owners already rely on decentralised ownership, with written narratives as the coordination device. Ask whether AI-generated analysis strengthens that design by giving each team more information, or erodes it by letting the centre watch everything.",
    },
    {
      title: "The changing role of managers",
      paragraphs: [
        "Split what managers do into three bundles: information processing (collecting, summarising, reporting), coordination (allocating work, resolving conflicts between units) and judgement (choosing under ambiguity, owning consequences, developing people). AI is strongest on the first bundle and growing on the second. The third stays costly to delegate, because accountability cannot be assigned to software and because many choices involve values, trade-offs and trust.",
        "So the manager’s job does not vanish; its mix changes. Fewer layers mean wider spans, so each manager coaches more people and checks fewer reports. Control systems move from input controls, which steer behaviour in advance through rules, budgets and approvals, towards output controls, which judge results, because AI makes results easier to measure continuously. The danger is a manager who supervises dashboards and stops exercising judgement.",
      ],
      inPractice:
        "Amazon’s leadership has said publicly that it wants more individual contributors per manager and fewer layers. Test the logic: which managerial tasks were removed, which were concentrated on the managers who remain, and who now owns the judgement calls?",
    },
    {
      title: "AI-enabled entrepreneurship and scaling",
      paragraphs: [
        "Coase and Williamson explain firm boundaries by comparing the cost of organising inside a firm with the cost of using markets. AI lowers both. A founder can produce code, content and analysis without hiring, and can contract specialised work through platforms. The minimum team needed to build and test a product shrinks, so experiments become cheaper and faster, and scaling needs fewer people per unit of output. Seidel, Greenstein and Davenport call this abundance entrepreneurship: when building is cheap, the scarce resource becomes the founder’s attention, and the hard part is choosing what to build.",
        "Cheap creation cuts both ways. If any founder can build the same thing quickly, the product becomes easy to imitate, and Barney’s VRIO test says a resource every rival can access yields only parity. Durable advantage then shifts to what AI does not commoditise: proprietary data, distribution, customer trust, regulatory position and the organisational capability to keep learning as the firm grows.",
      ],
      inPractice:
        "A two-person Bengaluru start-up builds a legal-drafting tool on a rented foundation model within weeks. The prototype is easy to copy; the defensible assets are relationships with law firms, feedback data from real use and the workflow knowledge to embed the tool in practice.",
    },
  ],
  framework: {
    title: "The AI-Era Design Audit",
    intro:
      "Use it to test whether a firm’s structure, managerial roles and scaling path still match the new cost of coordination.",
    columns: ["Design element", "What AI changes", "Question to ask"],
    rows: [
      [
        "Specialisation",
        "AI widens what one person can do across tasks",
        "Which roles can merge without losing the depth that creates value?",
      ],
      [
        "Formalisation",
        "Rules can be encoded and enforced in software",
        "Does codifying this process speed it up or freeze an obsolete workflow?",
      ],
      [
        "Centralisation",
        "The centre can see more; the edge can act faster",
        "Who has the context and accountability to make this decision well?",
      ],
      [
        "Hierarchy and span of control",
        "Monitoring and reporting cost less, so spans can widen",
        "Which layer exists only to relay information?",
      ],
      [
        "Control and rewards",
        "Outputs can be measured continuously",
        "Are you rewarding results and learning, or activity that is easy to watch?",
      ],
      [
        "Managerial role",
        "Information processing shifts to tools",
        "Where does the manager now add judgement, coaching or coordination?",
      ],
      [
        "Scaling path",
        "Small teams build fast; rivals copy fast",
        "Which complementary asset will still be scarce when rivals use the same models?",
      ],
    ],
  },
  caseLens: {
    title: "Amazon in 2026",
    context: [
      "Amazon spans online retail, third-party marketplace services, logistics, advertising and Amazon Web Services, and it is both a heavy user of AI and a seller of AI infrastructure. Its management system is widely documented: small teams with single-threaded owners, written narratives instead of slide decks, and a stated aim of acting like a start-up at scale. Its leadership has said publicly that generative AI will change how many corporate roles are done and that it wants fewer layers. As the course’s closing case, it lets you apply analysis, formulation and implementation to one firm.",
    ],
    prepare: [
      "Map Amazon’s businesses on the AFI frame: where does each one’s competitive advantage come from, and which sources does AI strengthen or weaken?",
      "Which of the four structural building blocks would you change first at Amazon, and what would you deliberately leave alone?",
      "What should an Amazon manager with a wider span of control stop doing, keep doing and start doing?",
      "Amazon sells AI infrastructure to start-ups that may compete with its own businesses. Is that a contradiction or a coherent corporate strategy?",
    ],
  },
  readingGuide: [
    {
      reading: 2,
      keyIdea:
        "The authors describe abundance entrepreneurship as a successor to the lean start-up. AI collapses the cost of information and of much labour, so a founder’s binding constraint shifts from capital and resources to attention and the choice of what to pursue.",
      readFor:
        "Ask which lean start-up habits still hold when building is cheap, what becomes scarce instead, and whether large firms such as Amazon can adopt the same logic.",
    },
    {
      reading: 3,
      keyIdea:
        "Drawing on Global Entrepreneurship Monitor survey data on US entrepreneurs, the authors find that founders with stronger growth ambitions see AI as more essential. They advise starting with one well-chosen use case and note that enthusiasm and apprehension coexist.",
      readFor:
        "Compare growth-oriented and lifestyle founders. Which first use case would you choose for a start-up you know, and what evidence would justify extending AI to the next activity?",
    },
  ],
  discussion: [
    "Which of Amazon’s structural features were built for the coordination costs that existed before generative AI, and which would it design differently today?",
    "If AI lets one manager oversee far more people, is the efficiency gain worth the loss of coaching and of the bench of future leaders?",
    "Should a firm redesign its structure before AI tools mature, or wait and risk being outpaced by rivals already redesigning?",
    "When AI makes building cheap for everyone, are start-ups or incumbents more advantaged, and what evidence would change your mind?",
    "Is a flatter, AI-monitored organisation genuinely more decentralised, or does it quietly recentralise power in whoever controls the data?",
  ],
  pitfalls: [
    {
      trap: "Treating AI adoption as a tool purchase while leaving structure, incentives and roles unchanged.",
      better:
        "Redesign strategy, structure, systems and culture together, starting from the coordination problem the tool changes.",
    },
    {
      trap: "Assuming fewer managers is always better because AI now handles reporting.",
      better:
        "Separate information processing from judgement and development; remove the first, and protect and concentrate the second.",
    },
    {
      trap: "Calling a fast AI-built product a competitive advantage.",
      better:
        "Apply VRIO: if rivals can replicate it with the same models, seek advantage in data, distribution, trust or learning capability.",
    },
  ],
  takeaways: [
    "Organisational structure is a response to the cost of processing information, so cheaper information changes the right design.",
    "Inertia, not technology, is usually what stops a successful firm from redesigning in time.",
    "AI absorbs managers’ information work; judgement, accountability and developing people become the core of the role.",
    "AI shrinks the team needed to start and scale, but also shrinks the time rivals need to copy.",
    "Durable advantage in the AI era rests on complementary assets and the organisational capability to keep learning.",
  ],
  bridge: {
    from: "Session 19 examined how industries evolve and how emerging multinationals manage strategic change. This session asks how AI is changing the organisation that must execute any strategy, and closes the analysis–formulation–implementation arc begun in Session 01.",
    to: "Next comes the field project, where you apply the full AFI toolkit to a real firm, and then the end-term examination. Prepare by tracing how the tools of Sessions 01–20 connect into one argument.",
  },
} satisfies SessionGuide;
