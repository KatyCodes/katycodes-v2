export const COMMANDS = ["about", "projects", "games", "resume", "contact", "geography", "snake", "help", "clear", "history", "pwd", "theme", "man katy", "uname -a", "git log", "coffee", "click", "rm -rf"] as const;
export const PRIMARY_COMMANDS = ["about", "projects", "games", "resume", "contact", "help"] as const;
export const COMPLETIONS = [
  ...COMMANDS,
  "whoami",
  "open projects",
  "cat resume",
  "email",
  "ls",
  "cls",
  "theme light",
  "theme midnight",
] as const;

export type CommandName = (typeof COMMANDS)[number];

export type CommandResult =
  | { kind: "content"; command: string; title?: string; lines: string[]; links?: { label: string; href: string }[]; projects?: ProjectItem[]; repositories?: RepositoryItem[]; resume?: ResumeSection[]; theme?: "light" | "midnight"; game?: "geography" | "snake" }
  | { kind: "clear"; command: "clear" };

export type ProjectItem =
{ title: string; image: string; note: string; role: string; stack: string[]; outcome: string; href?: string; linkLabel?: string };
export type RepositoryItem =
{ title: string; description: string; language: string; href: string };
export type ResumeEntry =
{ title?: string; meta?: string; details: string[] };
export type ResumeSection =
{ heading: string; entries: ResumeEntry[] };

const fullResume: ResumeSection[] = [
  {
    heading: "Professional summary",
    entries: [{ details: ["Software engineer and technical product owner with 8+ years of experience turning customer, operational, and business needs into production software, integrations, workflows, and support systems. Combines hands-on C#/.NET, JavaScript, React, API, and AI-assisted development with product ownership, requirements clarification, cross-functional delivery, documentation, training, and production troubleshooting."] }],
  },
  {
    heading: "Core skills",
    entries: [{ details: [
      "Engineering: C#, .NET, JavaScript, TypeScript, React, Node.js, PHP, HTML, CSS, REST APIs, JSON, SQL, MySQL, authentication",
      "Product and delivery: Product ownership, backlog prioritization, epics, user stories, task decomposition, requirements clarification, Agile delivery",
      "AI and automation: Human-in-the-loop AI, AI workflow design, output validation, GitHub Copilot, Claude, Codex, Cursor, ChatGPT, Hive AI",
      "Support operations: Workflow improvement, contact-driver analysis, issue escalation, knowledge-base governance, SOPs, training, customer communication",
      "Platforms: Jira, Confluence, Zendesk, Salesforce, Azure DevOps, GitHub Actions, CI/CD, Docker, AWS, Cloudflare, Linux, WordPress",
    ] }],
  },
  {
    heading: "Professional experience",
    entries: [
      {
        title: "Software Engineer | Product Manager | CD Baby",
        meta: "Oct 2020 – Sep 2026",
        details: [
          "Owned epics, user stories, engineering tasks, prioritization, and work assignment during a product-management transition while contributing directly to implementation and delivery.",
          "Built and enhanced production applications and REST APIs using C#, .NET, JavaScript, TypeScript, React, PHP, JSON, SQL, and authentication workflows.",
          "Designed and implemented a human-in-the-loop Hive AI album-cover review workflow with thresholds, exceptions, validation, quality checks, and required human review, increasing processing capacity by approximately 30%.",
          "Enhanced an authenticated Zendesk AI integration using webhooks so signed-in customers could securely retrieve account-specific distribution and payout information.",
          "Established automated unit testing for a new application using Moq, directing AI-assisted test generation and reviewing tests, mocks, and assertions before integration.",
          "Integrated Zendesk with Jira so support agents could see a customer's existing issue and relevant context before entering a chat.",
          "Partnered with Trust and Safety to implement the Music Fights Fraud Alliance program and built an internal tool that identified fraudulent, unauthorized, and suspected AI-generated submissions before distribution.",
          "Modernized application models and legacy database tables using Atlas and published applications through Azure DevOps, GitHub Actions, and Docker.",
        ],
      },
      {
        title: "Technical Account Manager | WordPress Support | DreamHost",
        meta: "Aug 2017 – Oct 2020",
        details: [
          "Managed approximately 10–20 complex customer interactions per day across chat, email, tickets, and phone while earning customer-satisfaction ratings as high as 100%.",
          "Recommended and helped implement a support-chat tagging system that revealed recurring issue trends and helped teams prioritize and escalate widespread customer problems.",
          "Used recurring ticket and chat patterns to develop faster resolution methods, including issue grouping, bulk-response workflows, and templates for common scenarios.",
          "Created troubleshooting guidance and internal process documentation, then trained and coached approximately 15–20 employees each year.",
          "Diagnosed escalated Linux, Apache, PHP, MySQL, WordPress, DNS, email, and VPS issues through logs and system behavior; guided customers through migrations, performance improvements, and compromised-site recovery.",
        ],
      },
      {
        title: "Web Developer | Side Dish Studios",
        meta: "Jan 2017 – Mar 2017",
        details: ["Built a custom CodeIgniter content-management system and delivered responsive JavaScript, jQuery, Shopify, and PHP enhancements."],
      },
    ],
  },
  {
    heading: "Selected project",
    entries: [{ title: "KatyCodes.com | Personal software project", details: ["Uses Codex for agentic planning, implementation, debugging, testing, and iterative refinement while personally validating architecture, functionality, accessibility, and generated code."] }],
  },
  {
    heading: "Education",
    entries: [
      { title: "Computer Programming | Epicodus", meta: "2016 – 2017", details: [] },
      { title: "Bachelor of Arts | University of Oregon", meta: "2004 – 2008", details: [] },
    ],
  },
];

const askKatyProject: ProjectItem = {
  title: "Ask Katy",
  image: "/projects/ask-katy.svg",
  note: "Interactive AI cover letter",
  role: "Product design and full-stack development",
  stack: ["React", "TypeScript", "Python", "FastAPI", "OpenAI API", "SQLite", "TDD"],
  outcome: "Turns a static cover letter into a private, job-specific conversation grounded in career information Katy has approved.",
  href: "https://katycodes.com/for/test-company/ai-solutions-engineer",
  linkLabel: "try Ask Katy ↗",
};

const legacyProjects: ProjectItem[] = [
  { title: "Float:West", image: "/projects/float-west.webp", note: "Selected web work", role: "Front-end implementation", stack: ["Responsive UI", "JavaScript"], outcome: "A preserved snapshot of client-facing work; expanded case study in progress." },
  { title: "Fancy Plants", image: "/projects/fancy-plants.webp", note: "Selected web work", role: "Front-end implementation", stack: ["Responsive UI", "Web"], outcome: "Visual design translated into a polished, responsive browsing experience." },
  { title: "Paintscaping", image: "/projects/paintscaping.webp", note: "Selected web work", role: "Web development", stack: ["Responsive UI", "CMS"], outcome: "A content-forward presentation designed to let the project imagery lead." },
  { title: "Piggeeback", image: "/projects/piggeeback.webp", note: "Selected web work", role: "Web development", stack: ["Responsive UI", "JavaScript"], outcome: "An approachable product experience preserved from the original portfolio." },
  { title: "Kachka", image: "/projects/kachka.webp", note: "Code available", role: "PHP development", stack: ["PHP", "Web application"], outcome: "A production-shaped PHP project with the original source retained on GitHub.", href: "https://github.com/KatyCodes/kk" },
  { title: "Tappan Collective", image: "/projects/tappan-collective.webp", note: "Selected web work", role: "Front-end implementation", stack: ["Responsive UI", "E-commerce"], outcome: "A visual, artwork-first commerce experience from the portfolio archive." },
];

const featuredRepositories: RepositoryItem[] = [
  { title: "Amazing College", description: "A fictional college website built as a PHP application.", language: "PHP", href: "https://github.com/KatyCodes/amazing-college" },
  { title: "JS Geography", description: "A Google Maps geography quiz built collaboratively with JavaScript, Node, Gulp, Sass, and Bootstrap.", language: "JavaScript", href: "https://github.com/KatyCodes/js-geography" },
  { title: "Angular Meal Tracker", description: "A TypeScript and Angular meal log with calorie entry and high/low filtering.", language: "TypeScript / Angular", href: "https://github.com/KatyCodes/AngularMealTracker" },
];

const aliases: Record<string, CommandName> = {
  whoami: "about",
  "open projects": "projects",
  "cat resume": "resume",
  email: "contact",
  ls: "help",
  cls: "clear",
};

const content: Record<Exclude<CommandName, "clear">, Omit<Extract<CommandResult, { kind: "content" }>, "kind" | "command">> = {
  "rm -rf": {
    title: "you broke it!!",
    lines: [
      "just kidding, but nice try!",
    ],
  },
  help: {
    title: "Explore KatyCodes",
    lines: [
      "Choose a section below: about · projects · games · resume · contact",
      "On a computer, you can also type those names into the terminal.",
      "Terminal extras: geography · snake · theme · man katy · uname -a · git log",
      "Keyboard shortcuts: ↑/↓ history · Tab complete · Ctrl+L clear · Ctrl+C cancel",
    ],
    links: PRIMARY_COMMANDS.map((command) => ({ label: command, href: `#${command}` })),
  },
  about: {
    title: "Hello, I’m Katy.",
    lines: [
      "I’m a Software Engineer and Support Operations Professional with 8+ years of experience building and supporting technical solutions.",
      "I work across C#/.NET, JavaScript, React, APIs, AI workflows, production troubleshooting, and cross-functional delivery.",
      "I care about solutions that work technically—and make life better for customers, support teams, and product partners.",
    ],
  },
  projects: {
    title: "Things I’ve made",
    lines: [
      "A mix of client-facing web work and code from my GitHub archive.",
      "The screenshots made the trip. More project stories are next.",
    ],
    projects: [askKatyProject, ...legacyProjects],
    repositories: featuredRepositories,
    links: [{ label: "all GitHub repositories", href: "https://github.com/KatyCodes?tab=repositories" }],
  },
  games: {
    title: "Katy’s Arcade",
    lines: [
      "Small games, real engineering details. Choose one to play inside the terminal.",
      "Snake is a TypeScript modernization of my original C# game. Geography is a keyless rebuild of a collaborative JavaScript project.",
    ],
    links: [
      { label: "snake", href: "#snake" },
      { label: "geography", href: "#geography" },
    ],
  },
  resume: {
    title: "Katy Henning — Software Engineering & Support Operations",
    lines: ["Portland, OR · 503-369-7542 · katyannhenning@gmail.com"],
    resume: fullResume,
    links: [
      { label: "download PDF résumé", href: "/Katy_Henning_Resume.pdf" },
    ],
  },
  contact: {
    title: "Let’s make something good.",
    lines: ["The quickest way to reach me is by email."],
    links: [{ label: "katyannhenning@gmail.com", href: "mailto:katyannhenning@gmail.com" }],
  },
  geography: {
    title: "Geography Quiz",
    lines: ["Click—or keyboard-select—the requested country. One miss ends the round."],
    game: "geography",
  },
  snake: {
    title: "Snake",
    lines: ["Eat the pixels. Avoid the walls and yourself. Use arrows, WASD, or the controls below."],
    game: "snake",
  },
  coffee: {
    title: "Brewing… ☕",
    lines: ["Coffee compiled successfully. Motivation is now running in production."],
  },
  click: {
    title: "You clicked the click. ✓",
    lines: ["Excellent. Everything is working exactly as advertised."],
  },
  history: {
    title: "Command history",
    lines: ["Your current session history appears here."],
  },
  pwd: {
    lines: ["/home/katy/portfolio"],
  },
  theme: {
    title: "Theme settings",
    lines: ["Usage: theme light | theme midnight"],
  },
  "man katy": {
    title: "KATY(1) — General Commands Manual",
    lines: [
      "NAME        katy — software engineering and support operations",
      "SYNOPSIS    man katy",
      "DESCRIPTION Builds technical solutions across C#/.NET, JavaScript, React, APIs, and AI workflows that improve customer and team experiences.",
      "SEE ALSO    projects(1), resume(1), contact(1), coffee(6)",
    ],
  },
  "uname -a": {
    lines: ["KatyCodes 2.0.0 portfolio-web DreamHost/static TypeScript JavaScript WCAG-AA"],
  },
  "git log": {
    title: "main",
    lines: [
      "2f9a7d1 (HEAD -> main) ship KatyCodes portfolio v2.0",
      "8ac0e44 build an accessible interactive terminal",
      "2020cdb join CD Baby and keep shipping",
      "2017dhi turn WordPress troubleshooting into a career",
      "2016epi learn by building at Epicodus",
    ],
  },
};

export function runCommand(rawCommand: string): CommandResult {
  const enteredCommand = rawCommand.trim().toLowerCase();
  const command = aliases[enteredCommand] ?? enteredCommand;

  if (command === "clear") return { kind: "clear", command };

  if (enteredCommand === "theme light" || enteredCommand === "theme midnight") {
    const theme = enteredCommand.endsWith("midnight") ? "midnight" : "light";
    return {
      kind: "content",
      command: enteredCommand,
      title: `Theme set to ${theme}.`,
      lines: [theme === "midnight" ? "Low light. High contrast. Same Katy." : "Back to the original daylight palette."],
      theme,
    };
  }

  if (command in content) {
    return { kind: "content", command: enteredCommand, ...content[command as keyof typeof content] };
  }

  return {
    kind: "content",
    command: enteredCommand,
    title: `command not found: ${enteredCommand || "…"}`,
    lines: ["Type “help” to see what works here."],
  };
}
