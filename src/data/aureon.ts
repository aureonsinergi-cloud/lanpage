export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface CoreNode {
  id: string;
  index: string;
  label: string;
  category: string;
  title: string;
  caption: string;
  outputLabel: string;
  interestArea: string;
  accent: string;
}

export interface MarqueeProduct {
  id: string;
  title: string;
  benefit: string;
  tag: string;
  interestArea: string;
  icon: IconName;
}

export interface ProblemCard {
  number: string;
  title: string;
  description: string;
  operationalImpact: string;
  icon: IconName;
}

export interface ApproachPillar {
  number: string;
  title: string;
  lead: string;
  description: string;
  focus: string[];
  icon: IconName;
}

export interface ServiceCategory {
  id: string;
  title: string;
  summary: string;
  services: string[];
  accentLabel: string;
  icon: IconName;
}

export interface SolutionScenario {
  id: string;
  title: string;
  context: string;
  solutions: string[];
  outcomeNote: string;
  icon: IconName;
}

export interface ProcessStage {
  stage: string;
  number: string;
  title: string;
  description: string;
  outputs: string[];
  icon: IconName;
}

export interface SecurityPrinciple {
  title: string;
  paragraphs: string[];
  checklist?: string[];
  icon: IconName;
}

export interface Differentiator {
  number: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type IconName =
  | "layers"
  | "cpu"
  | "workflow"
  | "bar-chart"
  | "network"
  | "compass"
  | "puzzle"
  | "eye-off"
  | "signpost"
  | "search"
  | "drafting-compass"
  | "wrench"
  | "briefcase"
  | "sparkles"
  | "git-branch"
  | "code"
  | "database"
  | "server"
  | "sliders"
  | "trending-up"
  | "link"
  | "cloud"
  | "clipboard-list"
  | "microscope"
  | "map"
  | "blocks"
  | "rocket"
  | "shield"
  | "lock"
  | "key-round"
  | "plug-zap"
  | "server-cog"
  | "bot"
  | "check-circle"
  | "target"
  | "arrow-right"
  | "chevron-down"
  | "mail"
  | "copy"
  | "check"
  | "menu"
  | "x"
  | "info"
  | "alert-circle";

export const SITE_CONFIG = {
  brandName: "Aureon Intelligence Group",
  shortName: "Aureon",
  siteUrl: (import.meta.env.PUBLIC_SITE_URL || "https://aureon.id").replace(/\/+$/, ""),
  contentLastUpdated: "2026-12-29",
  googleSiteVerification: "OLlgYt05cFgHNKB-ZiDFyFQsoMSVWJqHe5PDE7dlFhI",
  contactEmail:
    import.meta.env.PUBLIC_CONTACT_EMAIL || "aureonsinergi@gmail.com",
  contactEndpoint:
    import.meta.env.PUBLIC_CONTACT_ENDPOINT || "/api/contact",
  whatsappNumber: import.meta.env.PUBLIC_WHATSAPP_NUMBER || "",
  linkedinUrl: import.meta.env.PUBLIC_LINKEDIN_URL || "",
  instagramUrl: import.meta.env.PUBLIC_INSTAGRAM_URL || "",
  githubUrl: import.meta.env.PUBLIC_GITHUB_URL || "",
  youtubeUrl: import.meta.env.PUBLIC_YOUTUBE_URL || "",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "What We Do", href: "#what-we-do", sectionId: "what-we-do" },
  { label: "Solutions", href: "#solutions", sectionId: "solutions" },
  { label: "Our Approach", href: "#our-approach", sectionId: "our-approach" },
  { label: "Security", href: "#security", sectionId: "security" },
  { label: "About", href: "#why-aureon", sectionId: "why-aureon" },
];

export const HERO_CORE_NODES: CoreNode[] = [
  {
    id: "ai-whatsapp-cs",
    index: "01",
    label: "AI WhatsApp CS",
    category: "Customer Support",
    title: "24/7 AI WhatsApp Customer & Sales Desk",
    caption: "Replies to common questions, filters leads, and sends follow-ups automatically.",
    outputLabel: "AI Assistant · CRM Sync",
    interestArea: "AI & Intelligent Systems",
    accent: "#267DFF",
  },
  {
    id: "inventory-system",
    index: "02",
    label: "Inventory & Stock",
    category: "Warehouse",
    title: "Live Inventory & Warehouse System",
    caption: "Tracks stock across branches, flags low items early, and logs every transfer.",
    outputLabel: "Live Stock · Alerts",
    interestArea: "Software & Application Engineering",
    accent: "#145DA0",
  },
  {
    id: "social-media-ai",
    index: "03",
    label: "Social Media AI",
    category: "Marketing",
    title: "AI Social Media Automation",
    caption: "Drafts posts in your tone, routes them for approval, and schedules publishing.",
    outputLabel: "Content Queue · Auto-Post",
    interestArea: "Business Process Automation",
    accent: "#267DFF",
  },
  {
    id: "crm-pipeline",
    index: "04",
    label: "CRM & Sales",
    category: "Sales Ops",
    title: "Lead & Sales Pipeline System",
    caption: "Saves every new inquiry and tracks follow-ups so warm leads do not go cold.",
    outputLabel: "Pipeline · Follow-Up",
    interestArea: "Business Process Automation",
    accent: "#145DA0",
  },
  {
    id: "finance-dashboard",
    index: "05",
    label: "Finance BI",
    category: "Reporting",
    title: "Daily Profit & Cashflow Dashboard",
    caption: "Pulls sales, costs, and branch numbers into one screen owners can check daily.",
    outputLabel: "Daily KPIs · Auto-Report",
    interestArea: "Data Intelligence & Analytics",
    accent: "#267DFF",
  },
  {
    id: "document-ai",
    index: "06",
    label: "Document AI",
    category: "Admin AI",
    title: "Invoice, PO & Contract Reader",
    caption: "Pulls line items from PDFs and receipts into your software without manual typing.",
    outputLabel: "OCR · Validation",
    interestArea: "AI & Intelligent Systems",
    accent: "#145DA0",
  },
  {
    id: "erp-operations",
    index: "07",
    label: "Custom ERP",
    category: "Core Ops",
    title: "Custom Operations ERP",
    caption: "Brings purchasing, production, stock, approvals, and finance into one place.",
    outputLabel: "Web App · Role Access",
    interestArea: "Software & Application Engineering",
    accent: "#267DFF",
  },
  {
    id: "api-integration",
    index: "08",
    label: "System Sync",
    category: "Integration",
    title: "POS, Marketplace & Accounting Sync",
    caption: "Connects the tools you already use so numbers match without copy-pasting.",
    outputLabel: "API Bridge · Cloud",
    interestArea: "Digital Infrastructure & Integration",
    accent: "#145DA0",
  },
];

export const HERO_MARQUEE_ROW_1: MarqueeProduct[] = [
  {
    id: "social-ai",
    title: "AI Social Media Automation",
    benefit: "Drafts posts, tracks approvals, and publishes on schedule",
    tag: "Marketing AI",
    interestArea: "Business Process Automation",
    icon: "sparkles",
  },
  {
    id: "wa-ai-cs",
    title: "24/7 AI WhatsApp CS & Sales",
    benefit: "Replies fast, qualifies leads, and hands tough cases to staff",
    tag: "Customer AI",
    interestArea: "AI & Intelligent Systems",
    icon: "bot",
  },
  {
    id: "doc-ai",
    title: "Invoice & Document AI Reader",
    benefit: "Reads PDFs, receipts, and POs into your system without retyping",
    tag: "Document AI",
    interestArea: "AI & Intelligent Systems",
    icon: "clipboard-list",
  },
  {
    id: "internal-ai",
    title: "Internal Company AI Assistant",
    benefit: "Answers staff questions on SOPs, pricing, and policies by role",
    tag: "Knowledge AI",
    interestArea: "AI & Intelligent Systems",
    icon: "cpu",
  },
  {
    id: "crm-leads",
    title: "CRM & Sales Follow-Up",
    benefit: "Tracks every lead, sales rep update, and pending quote in one view",
    tag: "Sales Ops",
    interestArea: "Business Process Automation",
    icon: "target",
  },
  {
    id: "auto-report",
    title: "Automated Daily & Monthly Reports",
    benefit: "Sends clean sales and cost summaries without manual Excel work",
    tag: "Reporting",
    interestArea: "Data Intelligence & Analytics",
    icon: "bar-chart",
  },
  {
    id: "booking-sys",
    title: "Booking & Scheduling System",
    benefit: "Handles customer bookings, calendar sync, and WhatsApp reminders",
    tag: "Service Ops",
    interestArea: "Software & Application Engineering",
    icon: "workflow",
  },
  {
    id: "b2b-portal",
    title: "Client & Distributor Portal",
    benefit: "Lets B2B buyers place orders, check shipping, and download invoices",
    tag: "Web Portal",
    interestArea: "Software & Application Engineering",
    icon: "briefcase",
  },
];

export const HERO_MARQUEE_ROW_2: MarqueeProduct[] = [
  {
    id: "inventory-mgmt",
    title: "Inventory & Warehouse System",
    benefit: "Live stock counts, low-stock alerts, and branch-to-branch transfers",
    tag: "Warehouse",
    interestArea: "Software & Application Engineering",
    icon: "blocks",
  },
  {
    id: "finance-bi",
    title: "Profit & Cashflow Dashboard",
    benefit: "See sales, margins, and branch numbers clearly every morning",
    tag: "Analytics",
    interestArea: "Data Intelligence & Analytics",
    icon: "trending-up",
  },
  {
    id: "custom-erp",
    title: "Custom Company ERP",
    benefit: "Purchasing, production, stock, and finance matched to your SOPs",
    tag: "Core App",
    interestArea: "Software & Application Engineering",
    icon: "layers",
  },
  {
    id: "pos-multibranch",
    title: "Multi-Branch POS & Cashier Sync",
    benefit: "Updates stock and daily closing totals as soon as outlets sell",
    tag: "Retail & F&B",
    interestArea: "Software & Application Engineering",
    icon: "sliders",
  },
  {
    id: "hris-payroll",
    title: "HRIS, Attendance & Payroll",
    benefit: "Simplifies shifts, leave requests, overtime, and monthly payroll",
    tag: "People Ops",
    interestArea: "Business Process Automation",
    icon: "check-circle",
  },
  {
    id: "approval-flow",
    title: "Purchase & Approval Workflows",
    benefit: "Digital purchase requests, budget checks, and clear manager sign-off",
    tag: "Operations",
    interestArea: "Business Process Automation",
    icon: "git-branch",
  },
  {
    id: "marketplace-sync",
    title: "Marketplace & Accounting Sync",
    benefit: "Connects online stores, warehouse stock, and bookkeeping tools",
    tag: "API Sync",
    interestArea: "Digital Infrastructure & Integration",
    icon: "link",
  },
  {
    id: "custom-webapp",
    title: "Custom Internal Web App",
    benefit: "Replaces messy spreadsheets with fast software built for your team",
    tag: "Custom Dev",
    interestArea: "Software & Application Engineering",
    icon: "code",
  },
];

export const PROBLEM_CARDS: ProblemCard[] = [
  {
    number: "01",
    title: "Too Much Manual Work",
    description:
      "Repetitive admin tasks and messy handoffs slow your team down every week.",
    operationalImpact:
      "Capable staff spend hours chasing routine updates instead of focusing on customers and growth.",
    icon: "sliders",
  },
  {
    number: "02",
    title: "Tools That Do Not Talk",
    description:
      "Your business data sits in separate apps, spreadsheets, and chat threads.",
    operationalImpact:
      "People copy the same numbers from one place to another, causing delays and avoidable mistakes.",
    icon: "puzzle",
  },
  {
    number: "03",
    title: "Blind Spots in Performance",
    description:
      "When numbers are late or scattered, deciding what to fix or fund gets much harder.",
    operationalImpact:
      "Owners end up relying on last month's recap instead of seeing what is happening right now.",
    icon: "eye-off",
  },
  {
    number: "04",
    title: "Software Without a Clear Plan",
    description:
      "Buying new tools does not fix a broken process. Without a clear plan, extra software adds more friction.",
    operationalImpact:
      "Monthly subscriptions pile up while daily work stays just as slow.",
    icon: "signpost",
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    number: "01",
    title: "Understand the Business",
    lead: "Look closely before changing anything.",
    description:
      "We map how your team actually works today, where bottlenecks sit, and which fixes will save real time or money.",
    focus: [
      "Audit daily workflows and bottlenecks",
      "Talk with the staff who run the process",
      "Prioritize fixes with clear business payback",
    ],
    icon: "search",
  },
  {
    number: "02",
    title: "Design the Right Plan",
    lead: "Pick practical tools, not hype.",
    description:
      "We turn what we find into a clear plan: what to keep, what to connect, what to automate, and what order to build it in.",
    focus: [
      "Practical system architecture",
      "Focused automation scope",
      "Step-by-step rollout plan",
    ],
    icon: "drafting-compass",
  },
  {
    number: "03",
    title: "Build & Hand Over Cleanly",
    lead: "Ship working systems your team can run.",
    description:
      "We build the software, AI workflows, and integrations, test them with real cases, and support your team through launch.",
    focus: [
      "Custom apps and API connections",
      "Controlled AI with human review",
      "Clear documentation and handover",
    ],
    icon: "wrench",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "consulting",
    title: "Business & Technology Consulting",
    summary:
      "Pinpoint where daily operations slow down and decide which technology investments are actually worth making.",
    services: [
      "Business process review",
      "Technology and vendor advice",
      "Practical digital roadmap",
      "Operational workflow improvement",
      "System requirements and architecture planning",
    ],
    accentLabel: "Advisory",
    icon: "briefcase",
  },
  {
    id: "ai-systems",
    title: "AI & Intelligent Systems",
    summary:
      "Practical AI tools that help staff search internal files, process documents, and handle routine inquiries with human oversight.",
    services: [
      "AI assistants for staff and customers",
      "AI-assisted business workflows",
      "Internal company knowledge search",
      "Invoice and document reading (OCR)",
      "Adding AI into existing software",
    ],
    accentLabel: "Applied AI",
    icon: "cpu",
  },
  {
    id: "process-automation",
    title: "Business Process Automation",
    summary:
      "Cut out repetitive copy-pasting by connecting your apps and automating routine approvals, alerts, and reports.",
    services: [
      "Internal workflow automation",
      "API connections between tools",
      "Cross-platform data sync",
      "Scheduled sales and finance reports",
      "Lead capture and follow-up automation",
    ],
    accentLabel: "Automation",
    icon: "workflow",
  },
  {
    id: "software-engineering",
    title: "Software & Application Engineering",
    summary:
      "Custom web applications and internal platforms shaped around how your company actually operates.",
    services: [
      "Custom business web apps",
      "Operations and ERP systems",
      "Client and distributor portals",
      "Internal management dashboards",
      "Upgrading older software",
    ],
    accentLabel: "Engineering",
    icon: "code",
  },
  {
    id: "data-intelligence",
    title: "Data Intelligence & Analytics",
    summary:
      "Bring scattered sales, inventory, and cost records together so managers can read accurate numbers in minutes.",
    services: [
      "Executive BI dashboards",
      "Combining data from multiple apps",
      "Automated daily and weekly recaps",
      "Branch and product performance tracking",
      "Clean data foundations for reporting",
    ],
    accentLabel: "Analytics",
    icon: "bar-chart",
  },
  {
    id: "digital-infrastructure",
    title: "Digital Infrastructure & Integration",
    summary:
      "Keep servers, databases, and third-party connections stable, secure, and ready as your transaction volume grows.",
    services: [
      "Cloud server setup",
      "Database structure and tuning",
      "System and ERP integrations",
      "Automated deployment and backups",
      "Ongoing monitoring and maintenance",
    ],
    accentLabel: "Infrastructure",
    icon: "server",
  },
];

export const SOLUTION_SCENARIOS: SolutionScenario[] = [
  {
    id: "smarter-operations",
    title: "Cut Repetitive Admin Work",
    context:
      "When your team loses hours every week to manual data entry, follow-ups, and chasing approvals.",
    solutions: [
      "Automated workflows",
      "Internal AI assistants",
      "Digital approvals",
      "Cross-app sync",
    ],
    outcomeNote:
      "Removes busywork while keeping clear human sign-off on important steps.",
    icon: "workflow",
  },
  {
    id: "better-decisions",
    title: "See Real Numbers Faster",
    context:
      "When getting a clear picture of revenue, costs, or stock requires merging spreadsheets for days.",
    solutions: [
      "Live BI dashboards",
      "Centralized reporting",
      "Branch & product analysis",
      "Automated daily recaps",
    ],
    outcomeNote:
      "Replaces conflicting Excel files with one dependable reporting view.",
    icon: "trending-up",
  },
  {
    id: "connected-systems",
    title: "Connect Separate Systems",
    context:
      "When sales, warehouse, and accounting use different apps that never share data automatically.",
    solutions: [
      "API integrations",
      "Custom internal apps",
      "Shared data store",
      "Legacy system upgrades",
    ],
    outcomeNote:
      "Keeps your existing platforms working together instead of forcing a full rebuild.",
    icon: "link",
  },
  {
    id: "scalable-infrastructure",
    title: "Prepare for Higher Volume",
    context:
      "When growing orders, staff, or branches start exposing slow databases and fragile setups.",
    solutions: [
      "Cloud architecture",
      "Database tuning",
      "Automated deployment",
      "Monitoring & backups",
    ],
    outcomeNote:
      "Keeps daily operations fast and dependable as the business expands.",
    icon: "cloud",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    stage: "Stage 01",
    number: "01",
    title: "Discovery",
    description:
      "First, we sit down to learn how your business runs, which tools you use today, and what is slowing the team down.",
    outputs: [
      "Clear business requirements",
      "Initial bottleneck summary",
      "Agreed project goals",
    ],
    icon: "clipboard-list",
  },
  {
    stage: "Stage 02",
    number: "02",
    title: "Analysis",
    description:
      "Next, we inspect your workflows, technical setup, risks, and where improvements will pay off fastest.",
    outputs: [
      "Workflow map",
      "Technical review",
      "Ranked list of improvements",
    ],
    icon: "microscope",
  },
  {
    stage: "Stage 03",
    number: "03",
    title: "Plan & Design",
    description:
      "Before writing code, we lay out the solution structure, priorities, timeline, and exact scope.",
    outputs: [
      "Proposed solution",
      "System architecture",
      "Rollout schedule",
      "Clear scope and outputs",
    ],
    icon: "map",
  },
  {
    stage: "Stage 04",
    number: "04",
    title: "Build & Connect",
    description:
      "Our engineers build the application, set up automations, link your existing tools, and test against real scenarios.",
    outputs: [
      "Working software",
      "Configured workflows",
      "Connected APIs",
      "Test validation",
    ],
    icon: "blocks",
  },
  {
    stage: "Stage 05",
    number: "05",
    title: "Launch & Support",
    description:
      "Once live, we hand over clear documentation, train your team, and agree on how ongoing support will work.",
    outputs: [
      "Production launch",
      "User and tech docs",
      "Team onboarding",
      "Agreed support plan",
    ],
    icon: "rocket",
  },
];

export const SECURITY_PRINCIPLES: SecurityPrinciple[] = [
  {
    title: "Data Privacy & Confidentiality",
    paragraphs: [
      "We only ask for and process business data needed for the agreed project scope.",
      "Only authorized people on the project can access client information, following the confidentiality terms we agree on.",
    ],
    icon: "lock",
  },
  {
    title: "Access Control",
    paragraphs: [
      "Wherever the platform supports it, we set up role-based access and least-privilege permissions.",
      "Staff and connected services only get access to what they need for their job.",
    ],
    icon: "key-round",
  },
  {
    title: "Safe Integrations",
    paragraphs: [
      "We connect third-party APIs with scoped permissions, encrypted transport, and proper credential storage.",
      "API keys and secrets stay out of frontend code and public repositories.",
    ],
    icon: "plug-zap",
  },
  {
    title: "Infrastructure Security",
    paragraphs: [
      "Servers and databases are configured with sensible access limits, clean deployment steps, and monitoring matched to the project.",
    ],
    icon: "server-cog",
  },
  {
    title: "Responsible AI Use",
    paragraphs: [
      "AI features are built with clear data boundaries, output checks, and human review before sensitive decisions go through.",
      "We do not assume client data can be used to train AI models. Data handling and third-party AI provider terms are reviewed and agreed on before launch.",
    ],
    icon: "bot",
  },
  {
    title: "Testing & Maintenance",
    paragraphs: [
      "We check security and reliability during development, testing, launch, and maintenance.",
    ],
    checklist: [
      "Input validation",
      "Login and role checks",
      "Package and library review",
      "Activity logs and alerts",
      "Backup and recovery plans",
      "Basic vulnerability checks",
    ],
    icon: "shield",
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    number: "01",
    title: "Business Problems Come First",
    description:
      "We look at your goals and daily friction before suggesting any tool or AI model.",
    icon: "target",
  },
  {
    number: "02",
    title: "We Build What We Plan",
    description:
      "You do not get handed a slide deck and left alone. We stay through coding, integration, and launch.",
    icon: "compass",
  },
  {
    number: "03",
    title: "Shaped Around Your Team",
    description:
      "No two businesses run the exact same way. Software should fit your staff, scale, and budget.",
    icon: "layers",
  },
  {
    number: "04",
    title: "Easy to Run Long Term",
    description:
      "We write clean, maintainable systems your team can actually use without needing constant hand-holding.",
    icon: "check-circle",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What kind of businesses does Aureon work with?",
    answer:
      "We work with companies that want to tidy up daily operations, cut repetitive manual work, connect separate tools, or build custom software. The exact setup depends on your goals and scope.",
  },
  {
    question: "Does Aureon only build AI tools?",
    answer:
      "No. AI is just one option in our toolkit. We also handle business consulting, workflow automation, custom web apps, reporting dashboards, API integrations, and cloud setup.",
  },
  {
    question: "How does a project usually start?",
    answer:
      "We start with a straightforward call about your business, what is slowing you down, and what you want to improve. From there, we recommend consulting, a technical build, or both.",
  },
  {
    question: "Can you work with the software we already use?",
    answer:
      "Yes. Whenever it makes technical sense, we prefer connecting or upgrading your current tools rather than asking you to replace everything.",
  },
  {
    question: "How do you handle confidential business data?",
    answer:
      "We define data rules up front based on your project needs, applying role-based access, proper secret handling, confidentiality terms, and clear third-party service controls.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Pricing depends on the problem, number of integrations, and build scope. We review your needs first so we can send an honest, itemized proposal.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. Maintenance, monitoring, and future feature work can be set up as part of the project agreement.",
  },
];

export const INTEREST_AREAS: string[] = [
  "Business & Technology Consulting",
  "AI & Intelligent Systems",
  "Business Process Automation",
  "Software & Application Engineering",
  "Data Intelligence & Analytics",
  "Digital Infrastructure & Integration",
  "Not sure yet, help us review our operations",
];
