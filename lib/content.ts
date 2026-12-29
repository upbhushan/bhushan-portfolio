/** All site copy lives here. Edit this file to update the portfolio. */

export const site = {
  name: "Bhushan Uparikar",
  role: "Software Development Engineer",
  company: "IndiaMART",
  title: "Bhushan Uparikar | Software Development Engineer",
  description:
    "Software Development Engineer at IndiaMART building LLM agents and the backend systems behind them: LangGraph, Python, Go and Redis.",
  location: "Noida, India",
  email: "upbhushan217@gmail.com",
  github: "https://github.com/upbhushan",
  linkedin: "https://www.linkedin.com/in/bhushan-uparikar217",
  resume: "/Bhushan-Uparikar-Resume.pdf",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const navItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Achievements", id: "achievements" },
  { label: "Contact", id: "contact" },
];

export const hero = {
  intro: "I build LLM agents and the backends that keep them reliable.",
  summary:
    "I work on IndiaMART's WhatsApp Buyer Bot, which helps buyers find products and sellers by chatting. My part is agent tools in LangGraph, search orchestration in Python and Go, and conversation state in Redis.",
};

/* ---------------------------------------------------------------- Traces */

export type TraceTag = "buyer" | "redis" | "agent" | "tool" | "guard" | "reply";
export type Trace = { id: string; label: string; lines: { tag: TraceTag; text: string }[] };

export const traces: Trace[] = [
  {
    id: "photo",
    label: "photo",
    lines: [
      { tag: "buyer", text: "[photo of a chair]" },
      { tag: "tool", text: "photo_search → similar products" },
      { tag: "reply", text: "Seller cards for office chairs" },
      { tag: "buyer", text: "“same, but in mesh”" },
      { tag: "redis", text: "load photo context" },
      { tag: "agent", text: "refinement, not a new product" },
      { tag: "tool", text: "photo_search(photo, “mesh”)" },
      { tag: "reply", text: "Mesh chairs, same conversation" },
    ],
  },
  {
    id: "burst",
    label: "burst",
    lines: [
      { tag: "buyer", text: "“need a tv”" },
      { tag: "redis", text: "lock session, start turn" },
      { tag: "buyer", text: "“led”" },
      { tag: "buyer", text: "“in noida”" },
      { tag: "redis", text: "buffer 2 messages" },
      { tag: "guard", text: "drain buffer before sending" },
      { tag: "agent", text: "merge and re-plan once" },
      { tag: "reply", text: "One answer: LED TVs in Noida" },
    ],
  },
  {
    id: "fallback",
    label: "fallback",
    lines: [
      { tag: "buyer", text: "“water pump 2 hp”" },
      { tag: "agent", text: "product: water pump, power: 2 hp" },
      { tag: "tool", text: "agentic_search → timeout" },
      { tag: "guard", text: "log failure, raise alert" },
      { tag: "tool", text: "existing_search → sellers" },
      { tag: "agent", text: "map to the same seller schema" },
      { tag: "reply", text: "Seller cards. Buyer sees no error" },
    ],
  },
];

/* ----------------------------------------------------------------- About */

export const about = {
  paragraphs: [
    "I joined IndiaMART as a software development intern in January 2026, while finishing my B.Tech in Computer Science (Data Science) at IIIT Nagpur. The internship led to a pre-placement offer, and I have been a full-time engineer since July 2026.",
    "Most of my work sits where a language model meets a real backend. The model decides what a buyer wants. Everything around it, such as state, retries, fallbacks, logging and response time, decides whether they get a useful answer.",
  ],
  principles: [
    {
      title: "Design the failure path first",
      text: "Every upstream call gets a timeout, a fallback and a log line before it reaches a buyer.",
    },
    {
      title: "Let the model decide, let code enforce",
      text: "Intent and phrasing belong to the LLM. Limits, state and delivery belong to code.",
    },
    {
      title: "Measure on real conversations",
      text: "I trace turns in Langfuse and Kibana, and compare new behaviour with the old before widening it.",
    },
  ],
};

/* ------------------------------------------------------------ Experience */

export const experience = [
  {
    position: "Software Development Engineer",
    company: "IndiaMART InterMESH Limited",
    duration: "Jul 2026 – Present",
    technologies: ["Python", "LangGraph", "Redis", "Langfuse", "Kibana", "Go"],
    points: [
      "Onboarded the Buyer App as a new platform on the LangGraph agent, with routing abstractions shared across WhatsApp, web and the app, and no change to the production WhatsApp flow.",
      "Reworked PhotoSearch into a tool the agent chooses, so a photo turn shares the same conversation context as a text turn.",
      "Built multi-message merging, so a buyer who sends several quick messages gets one combined reply.",
      "Integrated Curated and Agentic seller search into the bot, with the existing search kept as a fallback.",
    ],
  },
  {
    position: "Software Development Intern",
    company: "IndiaMART InterMESH Limited",
    duration: "Jan 2026 – Jul 2026",
    technologies: ["Python", "LangGraph", "Go", "PHP", "Redis", "Docker"],
    points: [
      "Designed and shipped the first version of PhotoSearch for the WhatsApp Buyer Bot. The feature contributed to a 15–20% CSAT improvement.",
      "Built a search service in Go that queries text, specification, web and image search in parallel, then ranks sellers with an LLM.",
      "Replaced Dialogflow for 9 high-frequency intents with a static CTA system, cutting latency from 2–5 s to 500 ms.",
      "Integrated a third-party AI assistant (Riafy) into the WhatsApp stack, covering webhook routing and saving buyer-shared media to the seller catalog.",
    ],
  },
];

/* -------------------------------------------------------------- Projects */

export type CaseStudy = {
  id: string;
  title: string;
  kind: string;
  duration: string;
  summary: string;
  impact: string;
  technologies: string[];
  /** Nodes of the architecture strip. An array is a set of parallel steps. */
  flow: (string | string[])[];
  problem: string;
  built: string;
  architecture: string;
  contribution: string[];
  challenges: string[];
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "buyer-bot",
    title: "WhatsApp Buyer Bot",
    kind: "LLM agent platform",
    duration: "Jan 2026 – Present",
    summary:
      "An LLM agent that helps buyers find products and sellers in a chat. I extended it from WhatsApp to IndiaMART's Buyer App.",
    impact: "One agent serving WhatsApp, web and the Buyer App",
    technologies: ["Python", "LangGraph", "Redis", "LiteLLM", "Langfuse"],
    flow: [["WhatsApp", "Web", "Buyer App"], "Platform router", "LangGraph agent", "Channel renderer"],
    problem:
      "Buyers describe what they need in fragments, in several languages, and across different channels. The agent was built around WhatsApp, so its reply formats and assumptions did not carry over to an app.",
    built:
      "A platform layer that lets the same LangGraph agent serve a new channel. Each platform gets its own response rendering, LLM gateway key and telemetry, while the reasoning stays shared.",
    architecture:
      "A message enters with its platform attached. Routing picks the prompt, gateway key and Langfuse project for that platform. The agent runs the same graph, and the last step renders the reply in the channel's own format.",
    contribution: [
      "Introduced the platform-routing abstractions and onboarded the Buyer App.",
      "Separated LLM gateway and Langfuse telemetry by platform.",
      "Extended PhotoSearch to the app, with context stored against the buyer's account.",
    ],
    challenges: [
      "Adding a platform without changing behaviour for buyers already on WhatsApp.",
      "Finding every place where the code had assumed WhatsApp.",
    ],
    outcome:
      "The Buyer App runs on the same agent as WhatsApp and web, and the production WhatsApp workflow was not affected.",
  },
  {
    id: "photosearch",
    title: "PhotoSearch",
    kind: "Multimodal search",
    duration: "2026",
    summary:
      "Buyers send a photo and get matching sellers, then refine the result in plain words without starting again.",
    impact: "Contributed to a 15–20% CSAT improvement",
    technologies: ["LangGraph", "CAPS-VL", "Redis", "asyncio", "Langfuse"],
    flow: ["Photo + text", "Agent picks tool", "CAPS-VL search", "Enrich sellers", "Seller cards"],
    problem:
      "Industrial parts, furniture and custom goods are hard to name. Buyers sent photos instead, and a text-only search could not use them.",
    built:
      "An image-search tool inside the LangGraph agent, backed by CAPS-VL visual search. After a photo, the agent decides whether the next message refines that photo or asks for something new.",
    architecture:
      "The agent calls photo search the way it calls any other tool, passing a product hint and city taken from the conversation. Results are enriched concurrently with asyncio. The photo context is kept in Redis so that a follow-up can reuse it.",
    contribution: [
      "Designed and shipped the feature, from first integration to the tool-based version.",
      "Built Redis-backed refinement across turns.",
      "Added retries, rate limiting and handling for upstream schema changes.",
      "Set up tracing in Langfuse and logging in Kibana and the data warehouse.",
    ],
    challenges: [
      "The first version bypassed the agent, so photo turns ignored earlier messages. Making it a tool the agent chooses fixed that.",
      "Telling “same, but in steel” apart from a request for a different product.",
      "Keeping “show more” tied to the photo and not to an older text search.",
    ],
    outcome:
      "Photo and text turns now share one pipeline and one conversation history. The feature contributed to a 15–20% improvement in customer satisfaction.",
  },
  {
    id: "curated-search",
    title: "Curated Search in Go",
    kind: "Search orchestration",
    duration: "Mar – Apr 2026",
    summary:
      "A Go service that queries four search sources at once, merges the sellers and ranks them with an LLM.",
    impact: "One ranked list, even when a source fails",
    technologies: ["Go", "Gin", "Goroutines", "Gemini", "Kibana"],
    flow: ["Extract specs", ["Text", "Spec", "Web", "Photo"], "Merge + dedupe", "LLM ranker"],
    problem:
      "No single search handled every query. Short product names, detailed specifications and photos each worked best with a different source, and queries arrived in English, Hindi and Hinglish.",
    built:
      "An orchestrator that extracts specifications from the query, runs text, specification, web and image search in parallel, and asks an LLM to rank the combined sellers.",
    architecture:
      "Each source runs in its own goroutine and reports to a shared channel. Results are merged and de-duplicated by product link, then ranked by Gemini on factors such as specification match, brand, price and proximity.",
    contribution: [
      "Wrote the parallel search orchestration and the merge step.",
      "Built the specification-extraction and LLM-ranking steps.",
      "Added per-source logging to show what each search returned.",
    ],
    challenges: [
      "One slow or broken source must not break the request. Each goroutine recovers from its own failure and returns an empty result.",
      "LLM rankings can skip items. Sellers the model leaves out are added after the ranked ones, so none are lost.",
    ],
    outcome:
      "One endpoint returns a single ranked list with a reason for each seller, along with the raw results from every source for comparison.",
  },
  {
    id: "agentic-search",
    title: "Agentic Search Integration",
    kind: "Retrieval + reliability",
    duration: "Oct 2026 – Present",
    summary:
      "Brought newer seller-search engines into the bot, and made it ask the buyer when the product category is unclear.",
    impact: "If a new engine fails, buyers still get results",
    technologies: ["Python", "LangGraph", "Redis", "Kibana"],
    flow: ["Resolved query", "Agentic / Curated", "Fallback if needed", "One schema", "Seller cards"],
    problem:
      "IndiaMART's search team built an Agentic Search API. The bot needed to use it on live traffic without risking slow replies, empty results or a different experience for buyers.",
    built:
      "Client integrations for Agentic and Curated Search, a fallback chain to the existing search, and a category question for searches where confidence is only medium.",
    architecture:
      "A resolved query goes to the engine assigned to that buyer. A timeout, error or empty result moves it to the next engine. Every response is mapped to one seller schema, so the cards and records after it do not change.",
    contribution: [
      "Built the bot-side clients, response mapping and fallback order.",
      "Designed the category question: ask, take the buyer's tap, and search again with the confirmed category.",
      "Wrote the comparison reports between the new and existing searches.",
      "Added per-call logging and failure alerts.",
    ],
    challenges: [
      "A fallback can hide an outage. Failures raise an alert even when the buyer still gets an answer.",
      "Buyers tap old buttons. A late tap has to resolve to the question it came from.",
    ],
    outcome:
      "The new engines serve live buyer searches. Results, latency and fallbacks are logged for each engine, so they can be compared on real traffic.",
  },
  {
    id: "multi-turn",
    title: "Multi-turn Conversations",
    kind: "State + concurrency",
    duration: "Sep 2026",
    summary:
      "People type in bursts. This merges rapid messages into one turn, so the bot gives one complete answer.",
    impact: "Three quick messages, one reply",
    technologies: ["Redis", "Lua", "LangGraph", "Python"],
    flow: ["Message burst", "Redis lock", "Buffer", "Merge + re-plan", "One reply"],
    problem:
      "A buyer who sends “need a tv”, “led” and “in noida” used to get three replies with three different sets of sellers, because each message started its own turn.",
    built:
      "A session lock and message buffer in Redis, plus a merge step inside the LangGraph node. Messages that arrive during a turn are combined with it before anything is sent.",
    architecture:
      "The first message takes a per-buyer lock. Later ones go to a short Redis list. Once the reply is planned but not yet sent, the node drains the list. If anything was waiting, it discards the plan, merges the messages in order and plans once more.",
    contribution: [
      "Measured how messages arrive in production before choosing an approach.",
      "Designed and built the lock, buffer and merge, using Lua scripts for atomic updates.",
      "Added logging that records when merging changed the outcome.",
    ],
    challenges: [
      "Waiting before every reply would slow down everyone. The data favoured merging just before sending.",
      "Avoiding rollbacks. The merge runs before LangGraph saves its state, so there is nothing to undo.",
      "If Redis fails, the bot must still answer, so the lock fails open.",
    ],
    outcome:
      "Messages sent in quick succession are answered together, with one set of sellers that reflects everything the buyer said.",
  },
  {
    id: "static-cta",
    title: "Static CTA Engine",
    kind: "Latency + cost",
    duration: "Feb 2026",
    summary:
      "Button taps have known answers. This serves them directly and skips the paid Dialogflow call.",
    impact: "2–5 s → 500 ms, with no API cost for 9 intents",
    technologies: ["PHP", "Redis", "JSON"],
    flow: ["Button tap", "Intercept", "Redis + JSON", "Reply"],
    problem:
      "Nine of the most common button taps went through Dialogflow. Each took 2–5 seconds and cost money, although the reply was already known.",
    built:
      "A static response layer in PHP that recognises these taps and answers from predefined JSON, with Redis for fast access.",
    architecture:
      "Requests are intercepted before the Dialogflow call. A known CTA gets its mapped reply immediately. Anything else continues to Dialogflow as before.",
    contribution: [
      "Built the CTA mapping, the handler and the interception step.",
      "Moved 9 high-frequency intents off Dialogflow.",
    ],
    challenges: [
      "Adding a fast path to a busy PHP entry point without changing other message types.",
    ],
    outcome:
      "Latency for these intents fell from 2–5 seconds to 500 ms, their Dialogflow cost went to zero, and they no longer depend on an external service.",
  },
];

export const personalProjects = [
  {
    title: "NewzSage",
    description:
      "A crowdsourced news platform for local publishers. It checks claims with the Google Fact Check API and gives users and publishers separate roles.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    code: "https://github.com/upbhushan/NewzSage",
    live: "https://newz-sage.vercel.app",
  },
  {
    title: "Real-Time Chat",
    description:
      "Instant messaging with online status, image sharing and themes. Uses Socket.IO for delivery and JWT in HTTP-only cookies for sign-in.",
    technologies: ["React", "Node.js", "Socket.IO", "MongoDB"],
    code: "https://github.com/upbhushan/MERN-STACK-CHAT-APP",
  },
  {
    title: "SEO Traffic Analyzer",
    description:
      "Turns Google Search Console exports into a dashboard that shows which pages lost clicks, the likely cause and what to fix first.",
    technologies: ["Python", "Pandas", "Streamlit", "Plotly"],
    code: "https://github.com/upbhushan/SEO-Website-Traffic-Analyzer",
  },
];

/* ---------------------------------------------------------------- Skills */

export const skills = [
  { category: "Languages", icon: "code", items: ["Python", "Go", "C++", "JavaScript", "TypeScript", "PHP", "C"] },
  { category: "Backend", icon: "server", items: ["REST APIs", "Node.js", "Express", "asyncio", "Gin", "Webhooks", "Socket.IO"] },
  { category: "AI & LLM", icon: "brain", items: ["LangGraph", "LangChain", "LiteLLM", "Pydantic", "Tool calling", "Prompt design", "Multimodal search"] },
  { category: "Data & Caching", icon: "database", items: ["Redis", "PostgreSQL", "MongoDB", "MySQL"] },
  { category: "Infra & Observability", icon: "activity", items: ["Docker", "Linux", "Langfuse", "Kibana"] },
  { category: "Frontend & Tools", icon: "wrench", items: ["React", "Next.js", "Tailwind CSS", "Git", "Postman"] },
] as const;

/* ---------------------------------------------------------- Achievements */

export const ratings = [
  { platform: "LeetCode", rank: "Knight", rating: 1848, href: "https://leetcode.com/u/LONE_WOLF_3/" },
  { platform: "CodeChef", rank: "3-star", rating: 1613, href: "https://www.codechef.com/users/alpha_217" },
  { platform: "Codeforces", rank: "Pupil", rating: 1323, href: "https://codeforces.com/profile/Alpha_21" },
];

export const highlights = [
  "800+ problems solved across LeetCode, Codeforces, CodeChef and HackerRank",
  "Global rank 315 in a CodeChef contest",
  "5-star badge in C++ on HackerRank",
];

export const education = {
  school: "Indian Institute of Information Technology, Nagpur",
  degree: "B.Tech, Computer Science and Engineering",
  focus: "Specialization in Data Science",
  duration: "2022 – 2026",
};
