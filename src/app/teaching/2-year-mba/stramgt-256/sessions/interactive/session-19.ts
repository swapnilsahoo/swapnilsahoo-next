import type { InteractivePack } from "./interactiveTypes";

export const session19Pack = {
  number: "19",
  firstPrinciples: [
    {
      premise:
        "Markets depend on intermediaries such as credit agencies, logistics networks and courts; where these are missing, transactions are costly and uncertain.",
      implication:
        "Firms that build substitutes for missing intermediaries gain capabilities rivals from mature markets lack, but only where those intermediaries remain missing.",
    },
    {
      premise:
        "Buyers and partners use observable signals, including country of origin and track record, to judge an unfamiliar firm’s quality and reliability.",
      implication:
        "A latecomer from an emerging market must build, borrow or buy credibility before its underlying capabilities are valued abroad.",
    },
    {
      premise:
        "Capabilities are learned through repeated practice in a specific context and are hard to transfer or copy quickly.",
      implication:
        "Expansion should follow contexts where existing capabilities apply, and acquisitions must be integrated in ways that protect embedded knowledge.",
    },
    {
      premise:
        "Technology, regulation and customer behaviour change what customers value as an industry evolves.",
      implication:
        "No advantage is permanent; incumbents and challengers alike must periodically reconfigure what they compete on.",
    },
  ],
  socratic: [
    {
      question:
        "Why might an Indian firm that built its own delivery network and cash-collection system outcompete a richer foreign entrant at home?",
      hint: "Think about what the foreign entrant assumed would already exist.",
      reasoning:
        "The entrant’s model assumed reliable third-party logistics, card payments and credit data. Where those intermediaries are missing, the local firm’s self-built substitutes are the real capability. They took years of practice to build, rest on local knowledge and cannot be bought off the shelf, so the entrant’s greater capital does not convert directly into advantage. The voids tilt the field towards whoever has learned to operate within them.",
    },
    {
      question:
        "If that firm expands into Germany, does its delivery and cash-collection capability keep the same value?",
      hint: "Ask what German customers and sellers already have.",
      reasoning:
        "Largely not. Germany has dense logistics providers, widespread electronic payment and enforceable contracts, so the capability substitutes for institutions that already work. Customers will not pay for a substitute they do not need. The firm would arrive with its main advantage neutralised and its liabilities intact: no brand, an origin discount and no local network. Void-filling capabilities are worth only as much as the voids they fill.",
    },
    {
      question:
        "Where, then, should the firm expand first, and what evidence would tell you the choice is sound?",
      hint: "Compare institutional conditions, not just market size or growth.",
      reasoning:
        "It should start with markets whose institutional voids resemble home, such as parts of Southeast Asia or Africa, where its capabilities fill comparable gaps and incumbents are weaker. Evidence would include similar payment and logistics gaps, comparable customer income patterns and manageable CAGE distance. The choice is sound if local unit economics approach home levels without building entirely new capabilities.",
    },
    {
      question:
        "Suppose the firm still wants a presence in Europe. How could it get there without the capabilities Europe rewards?",
      hint: "Consider what can be bought rather than built, and what buying puts at risk.",
      reasoning:
        "It can acquire a European firm with an established brand, technology or customer base and use the purchase to learn. Lenovo’s purchase of IBM’s PC business followed this logic. The risk is integration: imposing home routines can drive away the managers and engineers whose knowledge justified the price. Light-touch integration with deliberate knowledge transfer usually protects more of the value bought.",
    },
    {
      question: "When does the void-based advantage stop protecting the firm even at home?",
      hint: "What happens to a void as an economy develops?",
      reasoning:
        "As the home economy develops, intermediaries emerge: digital payments spread, logistics providers scale and regulation matures. Each filled void erodes the advantage of having filled it privately, and foreign entrants such as Amazon can then compete on scale and technology. The industry evolves underneath the firm. Lasting advantage requires converting void-filling skills into capabilities that matter after the voids close, such as customer data, brand or cost leadership.",
    },
  ],
  simulation: {
    title: "Taking Pravah Beyond India",
    role: "You lead Pravah Commerce, an Indian platform that provides logistics, payments and storefront software to small sellers.",
    brief:
      "Pravah Commerce is a fictional Bengaluru-based firm that helps small merchants in smaller Indian cities sell online. Over a decade it built a dense delivery network across small towns, cash-on-delivery reconciliation, vernacular seller tools and a credit-scoring model based on transaction histories rather than formal credit records. It is profitable at home, and its board wants international growth within three years. Meridian Retail, a large and equally fictional global e-commerce group, is also expanding in India. You must decide where to grow, how to defend home and how to build the capabilities Pravah lacks.",
    rounds: [
      {
        situation:
          "The board has three expansion proposals. Each would consume most of the capital set aside for international growth over the next two years. Investors favour the option with the largest addressable market; your operations team favours the option closest to what Pravah already does well.",
        options: [
          {
            choice:
              "Enter the United Kingdom, a large, high-spending online market, with Pravah’s full seller platform.",
            outcome:
              "UK sellers already use mature payment, logistics and credit services. Pravah’s core capabilities fill no gap, its brand is unknown and its origin draws doubt from merchants. Customer acquisition costs soar and the unit stalls, consuming capital without building a foothold.",
            points: 0,
            principle: "Void-filling capabilities lose value where institutions work.",
          },
          {
            choice:
              "Enter Indonesia and Bangladesh, where small sellers face cash-heavy payments, fragmented logistics and thin credit records.",
            outcome:
              "Pravah’s reconciliation, vernacular tools and alternative credit scoring address familiar gaps. Adaptation is still needed for regulation and language, but the core model works and unit economics approach home levels. Weaker incumbents give Pravah room to establish itself.",
            points: 3,
            principle: "Expand first where institutional voids resemble home.",
          },
          {
            choice:
              "Enter the United States through a marketing partnership with an Indian diaspora retailer.",
            outcome:
              "The partnership yields some orders from a niche community but tests nothing about Pravah’s core capabilities. The segment is small and the platform is underused. Pravah learns little about operating abroad, and the board questions the logic.",
            points: 1,
            principle: "Niche entry without capability fit builds little advantage.",
          },
        ],
      },
      {
        situation:
          "Meridian Retail announces heavy investment in India, including subsidised seller fees and its own delivery fleet in smaller cities. Several of Pravah’s larger merchants are approached. Your finance team warns that matching Meridian’s subsidies would wipe out profits for at least two years and delay international plans.",
        options: [
          {
            choice: "Match Meridian’s subsidies merchant by merchant to keep every account.",
            outcome:
              "Pravah keeps most accounts briefly but burns cash against a far richer rival that can sustain losses longer. Profit disappears, international plans stall and Pravah competes on the one dimension where Meridian’s scale is strongest.",
            points: 0,
            principle: "Do not fight a richer rival on its scale advantage.",
          },
          {
            choice:
              "Deepen capabilities Meridian lacks, such as transaction-based credit and vernacular support, while upgrading technology for maturing markets.",
            outcome:
              "Small merchants value working capital and local-language support more than modest fee cuts, so churn is contained where Meridian’s model fits poorly. Pravah also prepares for the day digital payments and logistics mature and its current edge narrows.",
            points: 3,
            principle: "Deepen local-knowledge advantages while preparing for voids to close.",
          },
          {
            choice:
              "Accept Meridian’s acquisition offer and fold Pravah into its Indian operations.",
            outcome:
              "Shareholders receive a premium, but Pravah’s independent path ends, and Meridian may dismantle the void-filling capabilities that made Pravah distinctive. The option is defensible financially yet abandons the strategy the board approved.",
            points: 1,
            principle: "Selling out forgoes building an emerging multinational.",
          },
        ],
      },
      {
        situation:
          "Pravah’s Southeast Asian units are growing, but larger merchants want warehouse automation software Pravah cannot build quickly. A Dutch software firm with strong technology and European clients is for sale. Its founders and engineers are the main asset, and they are wary of a little-known Indian buyer.",
        options: [
          {
            choice:
              "Acquire it and integrate fully, moving engineering to Bengaluru and replacing its management with Pravah executives.",
            outcome:
              "Integration costs fall on paper, but key engineers leave within months and European clients follow. Pravah owns code it cannot develop further. The integration destroys the knowledge that justified the price.",
            points: 0,
            principle: "Heavy integration can destroy acquired knowledge.",
          },
          {
            choice:
              "Acquire it, keep its management and brand, and build joint teams and rotations to transfer knowledge both ways.",
            outcome:
              "Founders stay because autonomy is preserved, and joint teams adapt the software for Southeast Asian merchants. Pravah gains technology, a European reference base and credibility that eases its origin discount. Integration is slower, but the capability transfers.",
            points: 3,
            principle: "Acquire to learn; integrate lightly to keep embedded knowledge.",
          },
          {
            choice: "Skip the deal and license comparable software from a large US vendor.",
            outcome:
              "Licensing meets the immediate need without integration risk, but Pravah gains no proprietary capability, no European presence and no learning. Rivals can license the same tool, so it offers parity rather than advantage.",
            points: 1,
            principle: "Licensing gives parity, not distinctive capability.",
          },
        ],
      },
    ],
    debrief:
      "The strongest path followed one logic. Pravah’s advantages were built to fill institutional voids, so they were worth most where similar voids existed and least in mature markets. At home, the right defence against a richer entrant was to deepen the local knowledge it lacked while preparing for voids to close as India’s market evolves. Abroad, missing technology and credibility were gaps to close through acquisition, but only light-touch integration could preserve the knowledge being bought. Emerging multinationals win by knowing exactly which advantages travel.",
  },
  quiz: [
    {
      stem: "An Indian firm’s main advantage is a network of agents who collect cash and verify customers in small towns. Which market is the most promising first international entry?",
      options: [
        "Germany, where online spending per head is high",
        "A market with cash-heavy payments and weak credit bureaus",
        "Japan, where logistics quality is exceptional",
        "Any market with a large Indian diaspora",
      ],
      answer: 1,
      explanation:
        "The capability substitutes for missing payment and credit institutions, so it is worth most where those institutions are also missing. Germany tempts because of spending, but there the capability fills no gap, and the firm would face foreignness and an origin discount with no offsetting advantage.",
    },
    {
      stem: "A Chinese appliance maker with strong engineering struggles to win European retailers despite lower prices and comparable results in independent quality tests. What is the most likely explanation?",
      options: [
        "Its products are technically inferior",
        "European demand for appliances is falling",
        "Its costs are too high to compete",
        "Buyers discount it based on origin and limited track record",
      ],
      answer: 3,
      explanation:
        "Comparable quality and lower prices rule out product and cost explanations. The remaining barrier is credibility: buyers use origin and track record as signals of reliability. Technical inferiority is the tempting distractor, but it contradicts the stem’s evidence that quality tests are comparable.",
    },
    {
      stem: "An emerging-market firm buys a respected Western brand mainly to gain design and engineering expertise. Which integration choice best protects the value it paid for?",
      options: [
        "Preserve local management and build structured knowledge-transfer teams",
        "Move all design work to the home country immediately",
        "Replace senior managers with home-country executives",
        "Merge the brand into the acquirer’s own brand",
      ],
      answer: 0,
      explanation:
        "The value lies in people and routines embedded in the target, and light-touch integration with deliberate transfer keeps them. Moving design work home looks efficient and is tempting, but it often triggers departures that destroy the very expertise being bought.",
    },
    {
      stem: "As India’s digital payments and third-party logistics mature, what happens to a local firm whose advantage came from building its own payment and delivery systems?",
      options: [
        "Its advantage grows because its systems are larger",
        "Nothing changes, since home advantage is permanent",
        "Its advantage erodes as the voids it filled close",
        "It must exit e-commerce entirely",
      ],
      answer: 2,
      explanation:
        "Advantages from filling voids depend on the voids persisting. As public intermediaries emerge, rivals can rent what the firm built privately. Larger systems seem to help, but scale in a capability others can now buy offers little protection; the firm must convert it into new advantages.",
    },
    {
      stem: "A global e-commerce leader finds its home-market model underperforming in an emerging market with restrictive foreign investment rules and strong local rivals. What is the best first diagnosis?",
      options: [
        "The local management team has executed poorly",
        "Which of its advantages rely on institutions and rules absent locally",
        "Prices must be cut until market share recovers",
        "The market is unattractive and should be exited",
      ],
      answer: 1,
      explanation:
        "Strategic change begins by identifying which advantages depend on conditions that differ abroad, such as inventory rules, payments or logistics. Blaming execution is tempting but premature: even excellent execution cannot restore advantages whose institutional foundations are missing.",
    },
  ],
  badge: {
    name: "Void Navigator",
    description:
      "Shows you can judge which emerging-market advantages travel abroad and how firms adapt as industries evolve.",
  },
} satisfies InteractivePack;
