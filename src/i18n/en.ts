import type { Dict } from "./fr";

export const en: Dict = {
  meta: {
    title: "Soufiane Ibnaïche — Full-stack React / TypeScript developer & agentic AI",
    description: "Soufiane Ibnaïche — Full-stack React / TypeScript developer & agentic AI",
  },
  nav: {
    projects: "Projects",
    agentic: "Agentic",
    lab: "Lab",
    product: "My edge",
    skills: "Skills",
    contact: "Contact",
    source: "Site source",
    switchTo: "Français",
  },
  hero: {
    status: "Available · freelance or permanent · remote / Paris region / Tangier",
    role: "Full-stack React / TypeScript developer & agentic AI",
    pitch:
      "I build web applications with React, TypeScript and Node.js using an agentic workflow: Claude Code, set up with my own rules, skills and hooks, works from the ticket to the pull request. AI speeds up delivery; I stay in charge of architecture and quality.",
    ctaProjects: "See my projects",
    ctaCv: "Download my resume",
    photoAlt: "Portrait of Soufiane Ibnaïche",
    meta: ["Typed components", "Accessible motion", "Mobile-first", "Claude Code & MCP"],
  },
  stack: {
    eyebrow: "Stack",
  },
  projects: {
    eyebrow: "Projects",
    title: "Projects in production, not tutorials.",
    intro: "The core stack (React, TypeScript, Node.js) is highlighted in violet. Open “Under the hood” to see the technical choices.",
    filters: { all: "All", front: "Front-end", fullstack: "Full stack" },
    tabs: { overview: "Overview", engine: "Under the hood" },
    demo: "Live demo",
    code: "Code",
    privateRepo: "Private code",
    archive: "Earlier projects",
    screenshot: "Screenshot of the project",
    open: "View project",
    close: "Close",
  },
  agentic: {
    eyebrow: "Agentic",
    title: "From ticket to pull request, with agents.",
    flow: {
      label: "Workflow steps",
      steps: [
        { title: "Notion ticket", detail: "" },
        { title: "start-ticket", detail: "branch" },
        { title: "Claude Code", detail: "+ my rules" },
        { title: "Tests in CI", detail: "" },
        { title: "Reviewed PR", detail: "" },
        { title: "Merge", detail: "" },
      ],
    },
    skill: {
      description: "Starts a Notion ticket and sets up its branch.",
      steps: [
        "Find the ticket on the board. When in doubt, ask.",
        "Move its status to DOING.",
        "Create the <identifier>-<slug> branch from dev, else main.",
        "Recall the expected deliverable.",
      ],
    },
    proof: {
      label: "Tadara in numbers",
      stats: [
        { value: "12", label: "days" },
        { value: "21", label: "pull requests" },
        { value: "3", label: "repositories" },
      ],
    },
    conclusion: "No magic prompts: written rules, tests and a human review on every PR.",
    training: "Claude Code corporate training (ViDev)",
  },
  lab: {
    eyebrow: "Lab",
    title: "Three demos to judge my React animations.",
    intro:
      "No animation library: only custom hooks (FLIP, pointer events, scroll progress) that respect the “reduce motion” setting.",
    shade: {
      title: "Shade picker",
      hint: "Inspired by the Colourpig project: shared indicator animated with FLIP.",
      label: "Shade",
    },
    reorder: {
      title: "Reorderable list",
      hint: "Drag the cards, or use ↑ ↓ on the keyboard.",
      moveUp: "Move up",
      moveDown: "Move down",
      items: ["Understand the need", "Design", "Build", "Test", "Ship"],
    },
    scroll: {
      title: "Scroll-driven animation",
      hint: "Scroll progress drives every card (useScrollProgress).",
      steps: ["Component", "Hook", "Context", "Interface"],
    },
  },
  product: {
    eyebrow: "My edge",
    title: "A developer who thinks in product and conversion.",
    text: "I run Google Ads campaigns for several clients through my agency, and I went deeper in January 2026 with a training at Digibusiness. It shapes the way I build: I know what makes an interface convert, I set up conversion tracking (GA4, Google Tag Manager) and I measure the impact of what I ship.",
    caseText: "One example among my clients: a service business. With a €2,000 monthly budget, its campaigns generated quote requests of up to €120,000 in six months.",
    agency: "See my agency",
    result: {
      label: "Case study · service business",
      upTo: "Up to",
      of: "in quote requests for this client",
      stats: [
        { label: "Ad budget", value: "€2,000 / month" },
        { label: "Duration", value: "6 months" },
      ],
    },
  },
  skills: {
    eyebrow: "Skills",
    title: "What I can do, and where I did it.",
    intro: "Skills drawn from my production projects and my clients, not from a keyword list.",
    hard: {
      label: "Hard skills",
      groups: [
        {
          title: "Front-end",
          items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Shopify Hydrogen", "Design implementation", "Accessible animations"],
        },
        {
          title: "Back-end",
          items: ["Node.js", "Express", "Fastify", "REST APIs", "PostgreSQL", "Prisma", "Zod", "JWT", "Layered architecture"],
        },
        {
          title: "Agentic AI",
          items: ["Claude Code", "Rules, skills, agents, hooks", "MCP", "Ticket-to-PR workflow", "Test agents", "Tickets with business rules"],
        },
        {
          title: "Quality and deployment",
          items: ["Manual smoke tests", "Automated smoke tests (Playwright)", "Git / GitHub", "Multi-repo setup", "Vercel", "Cloudflare Pages", "Render", "Notion"],
        },
        {
          title: "Digital marketing",
          items: ["Google Ads", "GA4 / GTM", "Conversion tracking", "Conversion-focused landing pages"],
        },
      ],
    },
    soft: {
      label: "Soft skills",
      items: [
        { title: "Autonomy", proof: "I built the whole Tadara site on my own, front and back, in 12 days." },
        { title: "Entrepreneurial mindset", proof: "I founded Madapes Agency in 2024 and manage my own clients." },
        { title: "Client relations and teaching", proof: "I work with non-technical clients and turn their needs into technical solutions." },
        { title: "Results-driven", proof: "I think in conversions and return on investment, not only in code." },
        { title: "Proactive", proof: "For Colourpig, I proposed a React prototype, then a Shopify Hydrogen integration." },
        { title: "Rigour and organisation", proof: "I work ticket by ticket, with a structured workflow and written conventions." },
        { title: "Transparency", proof: "Accounts and subscriptions are in the client's name, so they stay independent." },
        { title: "Continuous learning", proof: "Training at O'Clock, ViDev (React, Claude Code for companies) and Digibusiness (Google Ads)." },
      ],
    },
    languages: {
      label: "Languages",
      items: ["French: native", "English: B1 to B2"],
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "A React / Node or agentic AI project? Let's talk.",
    text: "Available for freelance or permanent work: remote, hybrid in the Paris region, or Tangier.",
    linkedin: "Message me on LinkedIn",
    email: "Send me an email",
  },
  footer: {
    built: "Built with React, TypeScript, Vite and Tailwind — no animation library.",
  },
};
