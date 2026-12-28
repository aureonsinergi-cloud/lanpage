export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface EcosystemLayer {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  role: string;
  summary: string;
  signals: string[];
  connectedTo: string;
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
  tagline: "Intelligence. Strategy. Transformation.",
  supportingStatement:
    "We help businesses think smarter, operate better, and grow through intelligent systems.",
  philosophy:
    "Technology should solve real problems, not create more complexity.",
  footerStatement:
    "Building intelligent businesses through thoughtful strategy and technology.",
  siteUrl: (import.meta.env.PUBLIC_SITE_URL || "https://aureonsinergi.com").replace(/\/+$/, ""),
  googleSiteVerification: "OLlgYt05cFgHNKB-ZiDFyFQsoMSVWJqHe5PDE7dlFhI",
  contactEmail:
    import.meta.env.PUBLIC_CONTACT_EMAIL || "aureonsinergi@gmail.com",
  contactEndpoint:
    import.meta.env.PUBLIC_CONTACT_ENDPOINT ||
    `https://formsubmit.co/ajax/${import.meta.env.PUBLIC_CONTACT_EMAIL || "aureonsinergi@gmail.com"}`,
  linkedinUrl: import.meta.env.PUBLIC_LINKEDIN_URL || "",
  instagramUrl: import.meta.env.PUBLIC_INSTAGRAM_URL || "",
  locationPlaceholder: "International Remote & On-Site Engagements",
  availabilityPlaceholder: "Monday – Friday · Structured Discovery Calls",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "What We Do", href: "#what-we-do", sectionId: "what-we-do" },
  { label: "Solutions", href: "#solutions", sectionId: "solutions" },
  { label: "Our Approach", href: "#our-approach", sectionId: "our-approach" },
  { label: "Security", href: "#security", sectionId: "security" },
  { label: "About", href: "#why-aureon", sectionId: "why-aureon" },
];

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

export const HERO_CORE_NODES: CoreNode[] = [
  {
    id: "ai-whatsapp-cs",
    index: "01",
    label: "AI WhatsApp CS",
    category: "Customer AI",
    title: "AI WhatsApp Customer & Sales Desk",
    caption:
      "Answers customer questions, qualifies incoming leads, and sends follow-ups automatically 24/7.",
    outputLabel: "AI Agent · CRM Sync",
    interestArea: "AI & Intelligent Systems",
    accent: "#267DFF",
  },
  {
    id: "inventory-system",
    index: "02",
    label: "Inventory & Stock",
    category: "Operations",
    title: "Real-Time Inventory & Warehouse",
    caption:
      "Track live stock across branches, trigger low-stock alerts, and automate purchasing approvals.",
    outputLabel: "Live Stock · Alerts",
    interestArea: "Software & Application Engineering",
    accent: "#145DA0",
  },
  {
    id: "social-media-ai",
    index: "03",
    label: "Social Media AI",
    category: "Growth Automation",
    title: "AI Social Media Automation",
    caption:
      "Automate topic research, content scheduling, captions, and consistent multi-channel publishing.",
    outputLabel: "Content Pipeline · Auto-Post",
    interestArea: "Business Process Automation",
    accent: "#267DFF",
  },
  {
    id: "crm-pipeline",
    index: "04",
    label: "CRM & Sales",
    category: "Revenue Ops",
    title: "Lead & Sales Pipeline System",
    caption:
      "Capture every inquiry automatically, monitor sales follow-ups, and prevent warm leads from slipping.",
    outputLabel: "Pipeline · Follow-Up",
    interestArea: "Business Process Automation",
    accent: "#145DA0",
  },
  {
    id: "finance-dashboard",
    index: "05",
    label: "Finance BI",
    category: "Data Intelligence",
    title: "Executive Profit & Cashflow BI",
    caption:
      "Combine sales, expenses, and branch performance into one clear daily dashboard for owners.",
    outputLabel: "Live KPI · Auto-Report",
    interestArea: "Data Intelligence & Analytics",
    accent: "#267DFF",
  },
  {
    id: "document-ai",
    index: "06",
    label: "Document AI",
    category: "Applied AI",
    title: "Invoice, PO & Contract AI Reader",
    caption:
      "Extract structured data from PDFs, receipts, and contracts directly into your systems without typing.",
    outputLabel: "OCR · Validation",
    interestArea: "AI & Intelligent Systems",
    accent: "#145DA0",
  },
  {
    id: "erp-operations",
    index: "07",
    label: "Custom ERP",
    category: "Core Systems",
    title: "Unified Business Operations ERP",
    caption:
      "Connect purchasing, production, inventory, approvals, and finance around how your company works.",
    outputLabel: "Web App · Role Access",
    interestArea: "Software & Application Engineering",
    accent: "#267DFF",
  },
  {
    id: "api-integration",
    index: "08",
    label: "System Sync",
    category: "Infrastructure",
    title: "Marketplace, ERP & Tool Integration",
    caption:
      "Bridge your existing POS, accounting, e-commerce, and spreadsheets so data stays accurate everywhere.",
    outputLabel: "API Bridge · Cloud",
    interestArea: "Digital Infrastructure & Integration",
    accent: "#145DA0",
  },
];

export const HERO_MARQUEE_ROW_1: MarqueeProduct[] = [
  {
    id: "social-ai",
    title: "AI Automation Social Media",
    benefit: "Content drafting, scheduling & auto-posting without manual bottlenecks",
    tag: "Marketing AI",
    interestArea: "Business Process Automation",
    icon: "sparkles",
  },
  {
    id: "wa-ai-cs",
    title: "24/7 AI WhatsApp CS & Sales",
    benefit: "Instant replies, lead qualification & automatic handoff to your team",
    tag: "Customer AI",
    interestArea: "AI & Intelligent Systems",
    icon: "bot",
  },
  {
    id: "doc-ai",
    title: "Invoice & Document AI Reader",
    benefit: "Read POs, receipts & contracts into your database with zero re-typing",
    tag: "Document AI",
    interestArea: "AI & Intelligent Systems",
    icon: "clipboard-list",
  },
  {
    id: "internal-ai",
    title: "Internal Company AI Assistant",
    benefit: "Ask SOPs, pricing, or operational data safely with role-based access",
    tag: "Knowledge AI",
    interestArea: "AI & Intelligent Systems",
    icon: "cpu",
  },
  {
    id: "crm-leads",
    title: "CRM & Lead Follow-Up System",
    benefit: "Track every prospect, sales rep activity & closing progress in one place",
    tag: "Sales Ops",
    interestArea: "Business Process Automation",
    icon: "target",
  },
  {
    id: "auto-report",
    title: "Automated Daily & Monthly Reports",
    benefit: "Receive clean sales & operations summaries on schedule without Excel",
    tag: "Reporting",
    interestArea: "Data Intelligence & Analytics",
    icon: "bar-chart",
  },
  {
    id: "booking-sys",
    title: "Automated Booking & Scheduling",
    benefit: "Self-service reservations, calendar sync & automated customer reminders",
    tag: "Service Ops",
    interestArea: "Software & Application Engineering",
    icon: "workflow",
  },
  {
    id: "b2b-portal",
    title: "Client & B2B Ordering Portal",
    benefit: "Let distributors & clients place orders, track delivery & view invoices",
    tag: "Web Portal",
    interestArea: "Software & Application Engineering",
    icon: "briefcase",
  },
];

export const HERO_MARQUEE_ROW_2: MarqueeProduct[] = [
  {
    id: "inventory-mgmt",
    title: "Inventory & Warehouse System",
    benefit: "Live stock tracking, low-stock alerts & multi-warehouse transfers",
    tag: "Operations",
    interestArea: "Software & Application Engineering",
    icon: "blocks",
  },
  {
    id: "finance-bi",
    title: "Executive Profit & Cashflow Dashboard",
    benefit: "Monitor revenue, margins & branch performance clearly at a glance",
    tag: "Analytics",
    interestArea: "Data Intelligence & Analytics",
    icon: "trending-up",
  },
  {
    id: "custom-erp",
    title: "Custom Company ERP",
    benefit: "Purchasing, production, stock & finance built around your actual SOPs",
    tag: "Enterprise App",
    interestArea: "Software & Application Engineering",
    icon: "layers",
  },
  {
    id: "pos-multibranch",
    title: "Multi-Branch POS & Cashier Sync",
    benefit: "Sync outlet sales, stock deductions & daily closing automatically",
    tag: "Retail & F&B",
    interestArea: "Software & Application Engineering",
    icon: "sliders",
  },
  {
    id: "hris-payroll",
    title: "HRIS, Attendance & Payroll Automation",
    benefit: "Streamline shifts, leave approvals, overtime & monthly payroll prep",
    tag: "People Ops",
    interestArea: "Business Process Automation",
    icon: "check-circle",
  },
  {
    id: "approval-flow",
    title: "Procurement & Approval Workflows",
    benefit: "Digital purchase requests, budget checks & auditable manager sign-offs",
    tag: "Governance",
    interestArea: "Business Process Automation",
    icon: "git-branch",
  },
  {
    id: "marketplace-sync",
    title: "Marketplace & Accounting Integration",
    benefit: "Connect Shopee, Tokopedia, ERP & accounting software seamlessly",
    tag: "API Bridge",
    interestArea: "Digital Infrastructure & Integration",
    icon: "link",
  },
  {
    id: "custom-webapp",
    title: "Custom Internal Business Web App",
    benefit: "Replace scattered spreadsheets with fast, secure software your team loves",
    tag: "Custom Dev",
    interestArea: "Software & Application Engineering",
    icon: "code",
  },
];

export const HERO_ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  {
    id: "business-intelligence",
    index: "01",
    title: "Business Intelligence",
    shortLabel: "Decision Context",
    role: "Operational Clarity Layer",
    summary:
      "Unifies leadership visibility across operations, finance, and delivery without waiting on manual spreadsheet reconciliation.",
    signals: ["Unified KPI definitions", "Operational bottleneck view", "Executive reporting cadence"],
    connectedTo: "Feeds Strategic Priorities & Data Insights",
    icon: "bar-chart",
  },
  {
    id: "ai-automation",
    index: "02",
    title: "AI Automation",
    shortLabel: "Intelligent Execution",
    role: "Assisted Reasoning & Routing",
    summary:
      "Applies structured AI workflows to document processing, internal knowledge retrieval, and triage with defined human oversight.",
    signals: ["Document extraction & routing", "Scoped knowledge retrieval", "Approval guardrails"],
    connectedTo: "Executes inside Operational Workflows",
    icon: "cpu",
  },
  {
    id: "operational-workflows",
    index: "03",
    title: "Operational Workflows",
    shortLabel: "Process Continuity",
    role: "Cross-Team Orchestration",
    summary:
      "Replaces scattered handoffs and repetitive administrative steps with clear, auditable processes aligned to how teams work.",
    signals: ["Structured handoffs", "Exception escalation", "Reduced manual re-entry"],
    connectedTo: "Orchestrates Integrated Systems",
    icon: "workflow",
  },
  {
    id: "data-insights",
    index: "04",
    title: "Data Insights",
    shortLabel: "Reliable Information",
    role: "Structured Data Layer",
    summary:
      "Connects fragmented sources into a dependable reporting foundation so teams review consistent figures instead of conflicting exports.",
    signals: ["Cross-system normalization", "Automated refresh pipelines", "Traceable source records"],
    connectedTo: "Informs Business Intelligence",
    icon: "database",
  },
  {
    id: "integrated-systems",
    index: "05",
    title: "Integrated Systems",
    shortLabel: "Connected Infrastructure",
    role: "API & Platform Foundation",
    summary:
      "Bridges existing ERP, CRM, internal software, and cloud infrastructure with controlled permissions and maintainable architecture.",
    signals: ["Controlled API bridges", "Legacy modernization paths", "Role-based access boundaries"],
    connectedTo: "Supports All Operational Layers",
    icon: "network",
  },
];

export const PROBLEM_CARDS: ProblemCard[] = [
  {
    number: "01",
    title: "Operational Complexity",
    description:
      "Too many manual processes, repetitive tasks, and disconnected workflows slow your team down.",
    operationalImpact:
      "Skilled staff spend hours coordinating routine handoffs instead of solving higher-value work.",
    icon: "sliders",
  },
  {
    number: "02",
    title: "Disconnected Systems",
    description:
      "Your business data lives in different platforms, making it difficult to see the full picture.",
    operationalImpact:
      "Information is re-entered across tools, increasing inconsistency, delays, and avoidable errors.",
    icon: "puzzle",
  },
  {
    number: "03",
    title: "Limited Business Visibility",
    description:
      "Without reliable information, understanding performance and making decisions becomes harder.",
    operationalImpact:
      "Leadership relies on delayed snapshots rather than timely, trustworthy operational context.",
    icon: "eye-off",
  },
  {
    number: "04",
    title: "Technology Without Direction",
    description:
      "New tools alone do not guarantee better results. Without a clear strategy, technology can add complexity instead of removing it.",
    operationalImpact:
      "Software licenses and disconnected pilots accumulate without improving day-to-day execution.",
    icon: "signpost",
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    number: "01",
    title: "Business Intelligence",
    lead: "Understand the business before changing it.",
    description:
      "We study operational workflows, business objectives, bottlenecks, and opportunities to identify where technology can create real value.",
    focus: [
      "Workflow & bottleneck discovery",
      "Stakeholder & operational mapping",
      "Value-first opportunity framing",
    ],
    icon: "search",
  },
  {
    number: "02",
    title: "Intelligent Strategy",
    lead: "Design the right solution.",
    description:
      "We translate business requirements into practical transformation strategies, system architecture, automation opportunities, and implementation roadmaps.",
    focus: [
      "Solution & system architecture",
      "Prioritized automation scope",
      "Realistic implementation roadmap",
    ],
    icon: "drafting-compass",
  },
  {
    number: "03",
    title: "Technology Execution",
    lead: "Build, integrate, and improve.",
    description:
      "We develop and implement software, AI-powered workflows, integrations, and digital infrastructure that support real business operations.",
    focus: [
      "Custom systems & integrations",
      "Controlled AI implementation",
      "Documentation & ongoing refinement",
    ],
    icon: "wrench",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "consulting",
    title: "Business & Technology Consulting",
    summary:
      "We help organizations understand their challenges, evaluate opportunities, and define technology strategies that support their business objectives.",
    services: [
      "Business process assessment",
      "Technology consulting",
      "Digital transformation strategy",
      "Operational improvement",
      "System requirements and architecture planning",
    ],
    accentLabel: "Advisory & Architecture",
    icon: "briefcase",
  },
  {
    id: "ai-systems",
    title: "AI & Intelligent Systems",
    summary:
      "We design and implement practical AI capabilities that help teams work with information, make decisions, and handle complex tasks more effectively.",
    services: [
      "AI agents and intelligent assistants",
      "AI-powered business workflows",
      "Knowledge-based systems",
      "Document intelligence",
      "AI integration with existing applications",
    ],
    accentLabel: "Applied Intelligence",
    icon: "cpu",
  },
  {
    id: "process-automation",
    title: "Business Process Automation",
    summary:
      "We reduce repetitive work by connecting systems, automating workflows, and improving how information moves across an organization.",
    services: [
      "Workflow automation",
      "API integrations",
      "Cross-platform automation",
      "Automated reporting",
      "Lead and customer workflow automation",
    ],
    accentLabel: "Operational Flow",
    icon: "workflow",
  },
  {
    id: "software-engineering",
    title: "Software & Application Engineering",
    summary:
      "We build software around the way businesses actually operate.",
    services: [
      "Custom business applications",
      "Enterprise systems",
      "Web applications",
      "Internal management platforms",
      "System modernization",
    ],
    accentLabel: "Custom Engineering",
    icon: "code",
  },
  {
    id: "data-intelligence",
    title: "Data Intelligence & Analytics",
    summary:
      "We turn scattered business information into useful insights that support better decisions.",
    services: [
      "Business intelligence dashboards",
      "Data integration",
      "Reporting automation",
      "Operational analytics",
      "Data-driven decision support",
    ],
    accentLabel: "Decision Clarity",
    icon: "bar-chart",
  },
  {
    id: "digital-infrastructure",
    title: "Digital Infrastructure & Integration",
    summary:
      "We help organizations establish reliable technical foundations and connect the systems they depend on.",
    services: [
      "Cloud infrastructure",
      "Server and database architecture",
      "System integrations",
      "Deployment and infrastructure automation",
      "Technical optimization and maintenance",
    ],
    accentLabel: "Technical Foundations",
    icon: "server",
  },
];

export const SOLUTION_SCENARIOS: SolutionScenario[] = [
  {
    id: "smarter-operations",
    title: "Smarter Operations",
    context:
      "For businesses that spend too much time handling repetitive administrative work.",
    solutions: [
      "Automated workflows",
      "Internal AI assistants",
      "Approval automation",
      "Cross-platform integrations",
    ],
    outcomeNote:
      "Removes manual coordination overhead while preserving clear human accountability.",
    icon: "workflow",
  },
  {
    id: "better-decisions",
    title: "Better Business Decisions",
    context:
      "For organizations that need better visibility into their performance.",
    solutions: [
      "Business intelligence dashboards",
      "Centralized reporting",
      "Data analysis",
      "AI-assisted insights",
    ],
    outcomeNote:
      "Replaces fragmented spreadsheets with consistent operational reporting.",
    icon: "trending-up",
  },
  {
    id: "connected-systems",
    title: "Connected Business Systems",
    context:
      "For businesses operating with disconnected applications and fragmented data.",
    solutions: [
      "API integrations",
      "Custom enterprise applications",
      "Centralized data architecture",
      "System modernization",
    ],
    outcomeNote:
      "Creates reliable continuity across the platforms your teams already rely on.",
    icon: "link",
  },
  {
    id: "scalable-infrastructure",
    title: "Scalable Digital Infrastructure",
    context:
      "For growing organizations that need stronger technical foundations.",
    solutions: [
      "Cloud architecture",
      "Database optimization",
      "Infrastructure automation",
      "Deployment and monitoring systems",
    ],
    outcomeNote:
      "Establishes dependable performance, maintainability, and operational readiness.",
    icon: "cloud",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    stage: "Stage 01",
    number: "01",
    title: "Discovery",
    description:
      "We start by understanding your business, objectives, existing systems, and operational challenges.",
    outputs: [
      "Business requirements",
      "Initial problem assessment",
      "Project objectives",
    ],
    icon: "clipboard-list",
  },
  {
    stage: "Stage 02",
    number: "02",
    title: "Analysis",
    description:
      "We evaluate workflows, technical environments, risks, and opportunities.",
    outputs: [
      "Process analysis",
      "Technical assessment",
      "Identified improvement opportunities",
    ],
    icon: "microscope",
  },
  {
    stage: "Stage 03",
    number: "03",
    title: "Strategy & Design",
    description:
      "We develop a solution that fits the business, including architecture, scope, priorities, and implementation planning.",
    outputs: [
      "Proposed solution",
      "System architecture",
      "Project roadmap",
      "Scope and deliverables",
    ],
    icon: "map",
  },
  {
    stage: "Stage 04",
    number: "04",
    title: "Development & Integration",
    description:
      "We build, configure, integrate, and test the proposed solution.",
    outputs: [
      "Developed systems",
      "Configured automation",
      "Integrated services",
      "Testing and validation",
    ],
    icon: "blocks",
  },
  {
    stage: "Stage 05",
    number: "05",
    title: "Deployment & Improvement",
    description:
      "We deploy the solution, document its operation, support the transition, and identify opportunities for continuous improvement.",
    outputs: [
      "Deployment",
      "Documentation",
      "Knowledge transfer",
      "Agreed support and maintenance arrangements",
    ],
    icon: "rocket",
  },
];

export const SECURITY_PRINCIPLES: SecurityPrinciple[] = [
  {
    title: "Data Privacy & Confidentiality",
    paragraphs: [
      "Business information should only be collected and processed when required for the agreed project scope.",
      "Access to client information must be limited to authorized personnel and handled according to agreed confidentiality requirements.",
    ],
    icon: "lock",
  },
  {
    title: "Access Control",
    paragraphs: [
      "Use role-based access control and the principle of least privilege wherever supported.",
      "People and systems should only have the access necessary to perform their responsibilities.",
    ],
    icon: "key-round",
  },
  {
    title: "Secure Integrations",
    paragraphs: [
      "Third-party integrations and APIs must be designed with careful credential handling, controlled permissions, and secure communication.",
      "Sensitive credentials should not be exposed in frontend code or public repositories.",
    ],
    icon: "plug-zap",
  },
  {
    title: "Infrastructure Security",
    paragraphs: [
      "Infrastructure should be configured with appropriate access restrictions, secure deployment practices, and monitoring based on project requirements.",
    ],
    icon: "server-cog",
  },
  {
    title: "Responsible AI Implementation",
    paragraphs: [
      "AI solutions should be designed with attention to data privacy, permission boundaries, output validation, and human oversight for sensitive decisions.",
      "Client data must not be assumed to be used for model training. Data processing and third-party AI provider policies must be reviewed and agreed upon for each implementation.",
    ],
    icon: "bot",
  },
  {
    title: "Testing & Continuous Improvement",
    paragraphs: [
      "Security and reliability should be considered throughout development, testing, deployment, and maintenance.",
    ],
    checklist: [
      "Input validation",
      "Authentication and authorization",
      "Dependency review",
      "Logging and monitoring",
      "Backup and recovery planning",
      "Vulnerability assessment",
    ],
    icon: "shield",
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    number: "01",
    title: "Business-First Thinking",
    description:
      "We begin with business objectives and operational challenges before recommending technology.",
    icon: "target",
  },
  {
    number: "02",
    title: "Strategy Meets Execution",
    description:
      "We do not stop at recommendations. We help turn plans into working systems.",
    icon: "compass",
  },
  {
    number: "03",
    title: "Built Around Your Needs",
    description:
      "Every business is different. Solutions should reflect the organization's processes, scale, and priorities.",
    icon: "layers",
  },
  {
    number: "04",
    title: "Designed for Long-Term Value",
    description:
      "We consider maintainability, scalability, integration, and the people who will use the systems.",
    icon: "check-circle",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What kind of businesses does Aureon work with?",
    answer:
      "We work with organizations that want to improve their operations, adopt useful technology, automate repetitive work, or build better digital systems. The right engagement depends on the business needs and project scope.",
  },
  {
    question: "Does Aureon only provide AI solutions?",
    answer:
      "No. AI is one part of what we do. We also work across business consulting, workflow automation, software engineering, data intelligence, system integration, and digital infrastructure.",
  },
  {
    question: "How does a project usually begin?",
    answer:
      "It starts with a conversation about your business, current challenges, and objectives. We then assess the situation and determine whether a consulting engagement, technical implementation, or a combination of both makes sense.",
  },
  {
    question: "Can Aureon work with our existing systems?",
    answer:
      "Where technically feasible, we prefer to understand and work with existing infrastructure before recommending a replacement. Integrations and modernization can often provide a more practical path.",
  },
  {
    question: "How do you handle confidential business data?",
    answer:
      "Data handling is defined by project requirements and agreed responsibilities. We aim to apply access restrictions, appropriate credential management, confidentiality practices, and suitable third-party service controls.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Costs depend on the problem, scope, complexity, integrations, and implementation requirements. We first understand the needs before preparing a suitable proposal.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Support, maintenance, monitoring, and further development can be discussed and defined as part of the project agreement.",
  },
];

export const INTEREST_AREAS: string[] = [
  "Business & Technology Consulting",
  "AI & Intelligent Systems",
  "Business Process Automation",
  "Software & Application Engineering",
  "Data Intelligence & Analytics",
  "Digital Infrastructure & Integration",
  "Not sure yet — help us assess our operations",
];
