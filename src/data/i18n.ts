import {
  APPROACH_PILLARS,
  DIFFERENTIATORS,
  FAQ_ITEMS,
  HERO_CORE_NODES,
  HERO_MARQUEE_ROW_1,
  HERO_MARQUEE_ROW_2,
  INTEREST_AREAS,
  NAV_ITEMS,
  PROBLEM_CARDS,
  PROCESS_STAGES,
  SECURITY_PRINCIPLES,
  SERVICE_CATEGORIES,
  SITE_CONFIG,
  SOLUTION_SCENARIOS,
  type ApproachPillar,
  type CoreNode,
  type Differentiator,
  type FaqItem,
  type MarqueeProduct,
  type NavItem,
  type ProblemCard,
  type ProcessStage,
  type SecurityPrinciple,
  type ServiceCategory,
  type SolutionScenario,
} from "@/data/aureon";

export type Locale = "en" | "id";

export interface LocalizedSiteCopy {
  locale: Locale;
  meta: {
    title: string;
    description: string;
    skipToContent: string;
  };
  brand: {
    tagline: string;
    supportingStatement: string;
    philosophyLabel: string;
    philosophy: string;
    footerStatement: string;
    footerDescription: string;
    locationPlaceholder: string;
    availabilityPlaceholder: string;
  };
  nav: {
    items: NavItem[];
    cta: string;
    toggleMenuLabel: string;
    primaryAriaLabel: string;
  };
  hero: {
    headline: string;
    supportingHeadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: { label: string; text: string }[];
    credibilityStatement: string;
    dragHint: string;
    popoverOutputPrefix: string;
    popoverCta: string;
    coreAriaLabel: string;
    coreNodes: CoreNode[];
    marqueeHeading: string;
    marqueeSubtext: string;
    marqueeRow1: MarqueeProduct[];
    marqueeRow2: MarqueeProduct[];
  };
  problem: {
    eyebrow: string;
    headline: string;
    description: string;
    cards: ProblemCard[];
  };
  approach: {
    eyebrow: string;
    headline: string;
    description: string;
    pillarPrefix: string;
    pillars: ApproachPillar[];
  };
  services: {
    eyebrow: string;
    headline: string;
    sideNote: string;
    includedLabel: string;
    discussCta: string;
    categories: ServiceCategory[];
  };
  solutions: {
    eyebrow: string;
    headline: string;
    description: string;
    potentialLabel: string;
    calloutQuote: string;
    calloutCta: string;
    scenarios: SolutionScenario[];
  };
  process: {
    eyebrow: string;
    headline: string;
    description: string;
    outputLabel: string;
    stages: ProcessStage[];
  };
  security: {
    eyebrow: string;
    headline: string;
    description: string;
    principles: SecurityPrinciple[];
    sharedTitle: string;
    sharedBody: string;
    transparencyLabel: string;
    transparencyBody: string;
  };
  whyAureon: {
    eyebrow: string;
    headline: string;
    differentiators: Differentiator[];
  };
  faq: {
    eyebrow: string;
    headline: string;
    description: string;
    cardTitle: string;
    cardBody: string;
    cardCta: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    directChannelLabel: string;
    nextStepsNote: string;
    panelTitle: string;
    panelSubtitle: string;
    endpointReadyBadge: string;
    fallbackReadyBadge: string;
    labels: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      company: string;
      companyPlaceholder: string;
      interest: string;
      interestPlaceholder: string;
      challenge: string;
      challengePlaceholder: string;
    };
    interestAreas: string[];
    privacyHint: string;
    submitLabel: string;
    submittingLabel: string;
    openEmailBtn: string;
    copyBtn: string;
    copiedBtn: string;
    copyUnavailableBtn: string;
    errors: {
      name: string;
      email: string;
      company: string;
      interest: string;
      challenge: string;
      reviewTitle: string;
      reviewMessage: string;
    };
    status: {
      fallbackTitle: string;
      fallbackMessage: string;
      successTitle: string;
      successMessage: string;
      errorTitle: string;
      errorMessage: string;
      summaryPrefix: {
        name: string;
        email: string;
        company: string;
        interest: string;
        challengeHeading: string;
      };
    };
  };
  footer: {
    directInquiriesLabel: string;
    linkedinPlaceholder: string;
    instagramPlaceholder: string;
    navigationHeading: string;
    capabilitiesHeading: string;
    engagementHeading: string;
    operatingModelLabel: string;
    consultationHoursLabel: string;
    howWeWorkLabel: string;
    faqLabel: string;
    startConversationLabel: string;
    privacyLabel: string;
    termsLabel: string;
    rightsReserved: string;
    languageLabel: string;
  };
}

const EN_COPY: LocalizedSiteCopy = {
  locale: "en",
  meta: {
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
    description:
      "Aureon Intelligence Group is a business consulting and technology transformation firm helping organizations solve operational challenges through strategy, AI, automation, software engineering, data intelligence, and system integration.",
    skipToContent: "Skip to main content",
  },
  brand: {
    tagline: SITE_CONFIG.tagline,
    supportingStatement: SITE_CONFIG.supportingStatement,
    philosophyLabel: "Our Philosophy",
    philosophy: SITE_CONFIG.philosophy,
    footerStatement: SITE_CONFIG.footerStatement,
    footerDescription:
      "Aureon Intelligence Group is a business consulting and technology transformation firm helping organizations turn operational complexity into practical, maintainable systems.",
    locationPlaceholder: SITE_CONFIG.locationPlaceholder,
    availabilityPlaceholder: SITE_CONFIG.availabilityPlaceholder,
  },
  nav: {
    items: NAV_ITEMS,
    cta: "Let's Talk",
    toggleMenuLabel: "Toggle navigation menu",
    primaryAriaLabel: "Primary navigation",
  },
  hero: {
    headline: "Make Your Business Work Smarter.",
    supportingHeadline: "Intelligence that transforms the way businesses operate.",
    description:
      "Every business has processes that can work better. We help you identify the opportunities, design the right solutions, and implement intelligent systems that turn operational complexity into clarity, efficiency, and growth.",
    primaryCta: "Discuss Your Business",
    secondaryCta: "Explore What We Do",
    highlights: [
      {
        label: "01 · Problem-First",
        text: "Grounded in real operational realities before choosing tools.",
      },
      {
        label: "02 · Tailored Design",
        text: "Built around your workflows, team structure, and systems.",
      },
      {
        label: "03 · Full Execution",
        text: "From business consulting through architecture and deployment.",
      },
    ],
    credibilityStatement:
      "Business thinking. Intelligent technology. Practical execution.",
    dragHint: "Hover a platform · Drag to rotate 3D core",
    popoverOutputPrefix: "Capabilities",
    popoverCta: "Discuss this system",
    coreAriaLabel:
      "Interactive 3D glass intelligence constellation showing business platforms Aureon can build. Hover or click any orbiting platform to view details, or drag to rotate.",
    coreNodes: HERO_CORE_NODES,
    marqueeHeading: "Systems & products we can build for your business",
    marqueeSubtext: "Hover to pause · Click any card to discuss",
    marqueeRow1: HERO_MARQUEE_ROW_1,
    marqueeRow2: HERO_MARQUEE_ROW_2,
  },
  problem: {
    eyebrow: "Operational Reality",
    headline:
      "Your business doesn't need more technology. It needs the right technology.",
    description:
      "Growth often brings complexity. Teams use disconnected tools, repetitive tasks consume valuable time, information is scattered across different systems, and important decisions become harder than they should be.",
    cards: PROBLEM_CARDS,
  },
  approach: {
    eyebrow: "Our Approach",
    headline: "From understanding the problem to building the solution.",
    description:
      "We believe meaningful transformation starts with understanding how a business actually works. Before recommending a platform, an automation, or an AI system, we first understand the people, processes, and challenges behind it.",
    pillarPrefix: "PILLAR",
    pillars: APPROACH_PILLARS,
  },
  services: {
    eyebrow: "What We Do",
    headline:
      "Everything starts with a business need. Technology is how we solve it.",
    sideNote:
      "Six integrated practices spanning advisory, applied AI, automation, custom software, analytics, and resilient technical foundations.",
    includedLabel: "Included capabilities",
    discussCta: "Discuss this capability",
    categories: SERVICE_CATEGORIES,
  },
  solutions: {
    eyebrow: "Solutions by Business Need",
    headline: "Different challenges. Thoughtful solutions.",
    description:
      "Aureon does not force every organization into the same pre-packaged engagement. We design solutions around your operational realities, existing systems, and business priorities.",
    potentialLabel: "Potential Solutions",
    calloutQuote:
      "Sometimes the right solution is an AI system. Sometimes it is a better workflow, a well-designed application, or simply connecting the systems you already have.",
    calloutCta: "Explore Your Fit",
    scenarios: SOLUTION_SCENARIOS,
  },
  process: {
    eyebrow: "How We Work",
    headline: "A clear process. From first conversation to real implementation.",
    description:
      "Every engagement follows five transparent stages with concrete deliverables, so your team always knows what is being assessed, designed, built, and handed over.",
    outputLabel: "Key Output",
    stages: PROCESS_STAGES,
  },
  security: {
    eyebrow: "Security & Trust",
    headline: "Intelligence should never come at the expense of security.",
    description:
      "Business systems handle information that matters. That's why security, privacy, and responsible technology implementation need to be considered from the beginning, not added as an afterthought.",
    principles: SECURITY_PRINCIPLES,
    sharedTitle: "Security is a shared responsibility.",
    sharedBody:
      "Effective security depends on the system architecture, implementation quality, hosting environment, third-party services, client access practices, and clearly agreed operational responsibilities across every stage of a project.",
    transparencyLabel: "Scope Transparency",
    transparencyBody:
      "The principles outlined above reflect the engineering and governance practices Aureon aims to apply, tailored to each project's agreed scope, technical environment, and operational controls.",
  },
  whyAureon: {
    eyebrow: "Why Aureon",
    headline: "Not technology for its own sake. Progress with purpose.",
    differentiators: DIFFERENTIATORS,
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Questions worth asking.",
    description:
      "Straight answers about how we scope engagements, integrate with existing environments, handle confidential data, and support ongoing operations.",
    cardTitle: "Have a specific operational question?",
    cardBody:
      "Every organization's architecture and constraints are distinct. Share your context and we will give you a direct assessment.",
    cardCta: "Start a conversation",
    items: FAQ_ITEMS,
  },
  contact: {
    eyebrow: "Start a Conversation",
    headline: "Let's make your business work better.",
    description:
      "Tell us what is slowing your business down, what you want to improve, or what you are trying to build. We'll help you explore a practical way forward.",
    primaryCta: "Start a Conversation",
    secondaryCta: "Explore Our Capabilities",
    directChannelLabel: "Direct Inquiry Channel",
    nextStepsNote:
      "What happens next: we review your operational context, clarify key questions, and suggest whether a discovery session, technical review, or scoped architecture proposal makes the most sense.",
    panelTitle: "Project & Advisory Inquiry",
    panelSubtitle:
      "Share a brief overview of your business challenge. All fields required.",
    endpointReadyBadge: "Direct Endpoint Connected",
    fallbackReadyBadge: "Email Fallback Ready",
    labels: {
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Work email",
      emailPlaceholder: "name@company.com",
      company: "Company",
      companyPlaceholder: "Organization name",
      interest: "Area of interest",
      interestPlaceholder: "Select an area of interest",
      challenge: "Brief description of the challenge",
      challengePlaceholder:
        "Describe the operational challenge, existing systems involved, or what you want to improve.",
    },
    interestAreas: INTEREST_AREAS,
    privacyHint:
      "Please avoid including sensitive credentials or regulated personal records in this initial inquiry.",
    submitLabel: "Send Inquiry",
    submittingLabel: "Sending...",
    openEmailBtn: "Open Pre-Filled Email",
    copyBtn: "Copy Inquiry Summary",
    copiedBtn: "Copied to Clipboard",
    copyUnavailableBtn: "Copy Unavailable",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid work email address.",
      company: "Please enter your company or organization name.",
      interest: "Please select an area of interest.",
      challenge:
        "Please share at least a brief description of your challenge (20+ characters).",
      reviewTitle: "Please review the highlighted fields.",
      reviewMessage:
        "Complete the required details above before sending your inquiry.",
    },
    status: {
      fallbackTitle:
        "Inquiry prepared — direct form backend is not configured yet.",
      fallbackMessage:
        "This static deployment does not have a live PUBLIC_CONTACT_ENDPOINT configured yet, so your message was not sent automatically. Use the pre-filled email button below to send directly to {email}, or copy your formatted summary.",
      successTitle: "Inquiry received.",
      successMessage:
        "Thank you for sharing your operational context. Our team will review your note and respond via your work email.",
      errorTitle: "Unable to submit right now.",
      errorMessage:
        "We could not reach the inquiry service. You can still send your prepared message directly to {email} or copy the summary below.",
      summaryPrefix: {
        name: "Name",
        email: "Work Email",
        company: "Company",
        interest: "Area of Interest",
        challengeHeading: "Challenge Overview:",
      },
    },
  },
  footer: {
    directInquiriesLabel: "Direct Inquiries",
    linkedinPlaceholder: "LinkedIn · Placeholder",
    instagramPlaceholder: "Instagram · Placeholder",
    navigationHeading: "Navigation",
    capabilitiesHeading: "Capabilities",
    engagementHeading: "Engagement",
    operatingModelLabel: "Operating Model",
    consultationHoursLabel: "Consultation Hours",
    howWeWorkLabel: "How We Work",
    faqLabel: "FAQ",
    startConversationLabel: "Start a Conversation",
    privacyLabel: "Privacy Policy",
    termsLabel: "Terms of Service",
    rightsReserved: "All rights reserved.",
    languageLabel: "Language",
  },
};

const ID_COPY: LocalizedSiteCopy = {
  locale: "id",
  meta: {
    title: `${SITE_CONFIG.brandName} — Kecerdasan. Strategi. Transformasi.`,
    description:
      "Aureon Intelligence Group adalah perusahaan konsultasi bisnis dan transformasi teknologi yang membantu organisasi menyelesaikan tantangan operasional melalui strategi, AI, otomasi, rekayasa perangkat lunak, kecerdasan data, dan integrasi sistem.",
    skipToContent: "Langsung ke konten utama",
  },
  brand: {
    tagline: "Kecerdasan. Strategi. Transformasi.",
    supportingStatement:
      "Kami membantu bisnis berpikir lebih tajam, beroperasi lebih efektif, dan bertumbuh melalui sistem yang cerdas.",
    philosophyLabel: "Filosofi Kami",
    philosophy:
      "Teknologi seharusnya menyelesaikan masalah nyata, bukan menambah kerumitan.",
    footerStatement:
      "Membangun bisnis yang cerdas melalui strategi dan teknologi yang tepat guna.",
    footerDescription:
      "Aureon Intelligence Group adalah firma konsultasi bisnis dan transformasi teknologi yang membantu organisasi mengubah kerumitan operasional menjadi sistem yang praktis dan mudah dikelola.",
    locationPlaceholder: "Layanan Konsultasi Remote & On-Site Internasional",
    availabilityPlaceholder: "Senin – Jumat · Sesi Discovery Terstruktur",
  },
  nav: {
    items: [
      { label: "Beranda", href: "#home", sectionId: "home" },
      { label: "Layanan", href: "#what-we-do", sectionId: "what-we-do" },
      { label: "Solusi", href: "#solutions", sectionId: "solutions" },
      { label: "Pendekatan", href: "#our-approach", sectionId: "our-approach" },
      { label: "Keamanan", href: "#security", sectionId: "security" },
      { label: "Tentang", href: "#why-aureon", sectionId: "why-aureon" },
    ],
    cta: "Mari Berdiskusi",
    toggleMenuLabel: "Buka atau tutup menu navigasi",
    primaryAriaLabel: "Navigasi utama",
  },
  hero: {
    headline: "Buat Bisnis Anda Bekerja Lebih Cerdas.",
    supportingHeadline: "Kecerdasan yang mengubah cara bisnis beroperasi.",
    description:
      "Setiap bisnis memiliki proses yang bisa berjalan lebih baik. Kami membantu Anda mengidentifikasi peluangnya, merancang solusi yang tepat, dan mengimplementasikan sistem cerdas yang mengubah kerumitan operasional menjadi kejelasan, efisiensi, dan pertumbuhan.",
    primaryCta: "Diskusikan Bisnis Anda",
    secondaryCta: "Lihat Layanan Kami",
    highlights: [
      {
        label: "01 · Berangkat dari Masalah",
        text: "Berpijak pada realitas operasional sebelum memilih teknologi.",
      },
      {
        label: "02 · Desain Terukur",
        text: "Dirancang mengikuti alur kerja, struktur tim, dan sistem Anda.",
      },
      {
        label: "03 · Eksekusi Utuh",
        text: "Dari konsultasi bisnis hingga arsitektur dan implementasi nyata.",
      },
    ],
    credibilityStatement:
      "Pemikiran bisnis. Teknologi cerdas. Eksekusi nyata.",
    dragHint: "Arahkan kursor ke platform · Geser untuk putar inti 3D",
    popoverOutputPrefix: "Cakupan",
    popoverCta: "Diskusikan sistem ini",
    coreAriaLabel:
      "Konstelasi kaca 3D interaktif menampilkan platform bisnis yang dapat dibangun Aureon. Arahkan kursor atau klik platform yang mengorbit untuk melihat penjelasan, atau geser untuk memutar.",
    coreNodes: [
      {
        id: "ai-whatsapp-cs",
        index: "01",
        label: "AI WhatsApp CS",
        category: "Layanan Pelanggan",
        title: "CS & Sales AI WhatsApp 24/7",
        caption:
          "Balas chat pelanggan instan, saring prospek potensial, dan kirim follow-up otomatis tanpa membuat tim kewalahan.",
        outputLabel: "Agen AI · Sinkron CRM",
        interestArea: "AI & Sistem Cerdas",
        accent: "#267DFF",
      },
      {
        id: "inventory-system",
        index: "02",
        label: "Inventory & Stok",
        category: "Operasional Gudang",
        title: "Sistem Inventory & Stok Gudang",
        caption:
          "Pantau stok barang real-time antar cabang, peringatan otomatis saat stok menipis, hingga alur restock teratur.",
        outputLabel: "Stok Real-Time · Alert",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        accent: "#145DA0",
      },
      {
        id: "social-media-ai",
        index: "03",
        label: "Social Media AI",
        category: "Otomasi Konten",
        title: "AI Automation Social Media",
        caption:
          "Otomatiskan riset ide, pembuatan draft caption, jadwal tayang, hingga publikasi rutin lintas kanal bisnis.",
        outputLabel: "Alur Konten · Auto-Post",
        interestArea: "Otomasi Proses Bisnis",
        accent: "#267DFF",
      },
      {
        id: "crm-pipeline",
        index: "04",
        label: "CRM & Sales",
        category: "Penjualan",
        title: "CRM & Manajemen Prospek",
        caption:
          "Catat setiap leads masuk otomatis, pantau progres follow-up tim sales, dan cegah calon pembeli terlewat.",
        outputLabel: "Pipeline · Follow-Up",
        interestArea: "Otomasi Proses Bisnis",
        accent: "#145DA0",
      },
      {
        id: "finance-dashboard",
        index: "05",
        label: "Dashboard Keuangan",
        category: "Laporan Pemilik",
        title: "Dashboard Omzet, Biaya & Profit",
        caption:
          "Satukan data penjualan, pengeluaran, dan performa cabang ke satu dashboard harian yang mudah dibaca owner.",
        outputLabel: "KPI Harian · Auto-Rekap",
        interestArea: "Kecerdasan Data & Analitik",
        accent: "#267DFF",
      },
      {
        id: "document-ai",
        index: "06",
        label: "AI Dokumen",
        category: "Otomasi Admin",
        title: "AI Pembaca Invoice, PO & Kontrak",
        caption:
          "Ekstrak angka dari nota, PDF invoice, dan surat jalan langsung ke sistem tanpa input manual berulang.",
        outputLabel: "OCR · Validasi Otomatis",
        interestArea: "AI & Sistem Cerdas",
        accent: "#145DA0",
      },
      {
        id: "erp-operations",
        index: "07",
        label: "ERP Bisnis",
        category: "Sistem Inti",
        title: "ERP Operasional Perusahaan",
        caption:
          "Hubungkan pembelian, produksi, gudang, approval atasan, dan keuangan sesuai alur kerja nyata perusahaan Anda.",
        outputLabel: "Web App · Hak Akses",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        accent: "#267DFF",
      },
      {
        id: "api-integration",
        index: "08",
        label: "Integrasi Sistem",
        category: "Koneksi Data",
        title: "Integrasi Marketplace, POS & Akuntansi",
        caption:
          "Sambungkan toko online, kasir, pembukuan, dan spreadsheet Anda agar data selalu sinkron tanpa rekap manual.",
        outputLabel: "Integrasi API · Cloud",
        interestArea: "Infrastruktur Digital & Integrasi",
        accent: "#145DA0",
      },
    ],
    marqueeHeading: "Produk & sistem nyata yang bisa kami bangun untuk bisnis Anda",
    marqueeSubtext: "Arahkan kursor untuk jeda · Klik kartu untuk langsung konsultasi",
    marqueeRow1: [
      {
        id: "social-ai",
        title: "AI Automation Social Media",
        benefit: "Riset ide, susun jadwal konten, & publikasi rutin otomatis",
        tag: "Marketing AI",
        interestArea: "Otomasi Proses Bisnis",
        icon: "sparkles",
      },
      {
        id: "wa-ai-cs",
        title: "CS & Sales AI WhatsApp 24/7",
        benefit: "Balas pelanggan cepat, jawab FAQ, & saring prospek otomatis",
        tag: "Customer AI",
        interestArea: "AI & Sistem Cerdas",
        icon: "bot",
      },
      {
        id: "doc-ai",
        title: "AI Pembaca Invoice & Dokumen",
        benefit: "Baca PDF nota, PO, & kontrak langsung masuk sistem tanpa ketik ulang",
        tag: "Admin AI",
        interestArea: "AI & Sistem Cerdas",
        icon: "clipboard-list",
      },
      {
        id: "internal-ai",
        title: "Asisten AI Internal Perusahaan",
        benefit: "Tanya SOP, daftar harga, & data operasional secara aman sesuai jabatan",
        tag: "Knowledge AI",
        interestArea: "AI & Sistem Cerdas",
        icon: "cpu",
      },
      {
        id: "crm-leads",
        title: "CRM & Otomasi Follow-Up Sales",
        benefit: "Pantau semua prospek, jadwal follow-up, & performa tim penjualan",
        tag: "Penjualan",
        interestArea: "Otomasi Proses Bisnis",
        icon: "target",
      },
      {
        id: "auto-report",
        title: "Otomasi Laporan Harian & Bulanan",
        benefit: "Rekap penjualan & operasional terkirim rapi tanpa begadang di Excel",
        tag: "Pelaporan",
        interestArea: "Kecerdasan Data & Analitik",
        icon: "bar-chart",
      },
      {
        id: "booking-sys",
        title: "Sistem Booking & Penjadwalan",
        benefit: "Reservasi otomatis, pengingat WhatsApp, & sinkronisasi jadwal tim",
        tag: "Layanan",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        icon: "workflow",
      },
      {
        id: "b2b-portal",
        title: "Portal Order Klien & Distributor",
        benefit: "Mitra & pelanggan B2B bisa pesan, cek status kirim, & unduh invoice",
        tag: "Portal B2B",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        icon: "briefcase",
      },
    ],
    marqueeRow2: [
      {
        id: "inventory-mgmt",
        title: "Sistem Inventory & Stok Gudang",
        benefit: "Cek stok real-time, notifikasi stok tipis, & mutasi antar cabang",
        tag: "Gudang & Stok",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        icon: "blocks",
      },
      {
        id: "finance-bi",
        title: "Dashboard Keuangan & Profit Owner",
        benefit: "Pantau omzet, arus kas, & margin tiap cabang dalam satu layar",
        tag: "Analitik Bisnis",
        interestArea: "Kecerdasan Data & Analitik",
        icon: "trending-up",
      },
      {
        id: "custom-erp",
        title: "ERP Operasional Perusahaan",
        benefit: "Pembelian, produksi, stok, & keuangan menyatu mengikuti SOP Anda",
        tag: "Sistem Inti",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        icon: "layers",
      },
      {
        id: "pos-multibranch",
        title: "Sistem Kasir / POS Multi-Cabang",
        benefit: "Transaksi cabang langsung potong stok & rekap tutup kasir otomatis",
        tag: "Retail & F&B",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        icon: "sliders",
      },
      {
        id: "hris-payroll",
        title: "HRIS, Absensi & Penggajian Tim",
        benefit: "Kelola shift, pengajuan cuti, lembur, & hitung gaji lebih cepat",
        tag: "SDM & Tim",
        interestArea: "Otomasi Proses Bisnis",
        icon: "check-circle",
      },
      {
        id: "approval-flow",
        title: "Sistem Approval & Pengadaan",
        benefit: "Pengajuan pembelian, cek anggaran, & persetujuan atasan tercatat rapi",
        tag: "Tata Kelola",
        interestArea: "Otomasi Proses Bisnis",
        icon: "git-branch",
      },
      {
        id: "marketplace-sync",
        title: "Integrasi Marketplace & Akuntansi",
        benefit: "Sinkronisasi pesanan online, stok gudang, & software pembukuan",
        tag: "Integrasi API",
        interestArea: "Infrastruktur Digital & Integrasi",
        icon: "link",
      },
      {
        id: "custom-webapp",
        title: "Aplikasi Web Bisnis Kustom",
        benefit: "Gantikan spreadsheet rumit dengan aplikasi cepat sesuai kebutuhan tim",
        tag: "Aplikasi Kustom",
        interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
        icon: "code",
      },
    ],
  },
  problem: {
    eyebrow: "Realitas Operasional",
    headline:
      "Bisnis Anda tidak membutuhkan lebih banyak teknologi. Yang dibutuhkan adalah teknologi yang tepat.",
    description:
      "Pertumbuhan sering membawa kerumitan baru. Tim memakai berbagai alat yang tidak saling terhubung, pekerjaan berulang menyita waktu berharga, informasi tersebar di banyak sistem, dan keputusan penting menjadi lebih sulit diambil dari seharusnya.",
    cards: [
      {
        number: "01",
        title: "Kerumitan Operasional",
        description:
          "Terlalu banyak proses manual, pekerjaan berulang, dan alur kerja yang terputus memperlambat laju tim Anda.",
        operationalImpact:
          "Tim yang kompeten habis waktunya mengurus koordinasi rutin daripada menyelesaikan pekerjaan bernilai tinggi.",
        icon: "sliders",
      },
      {
        number: "02",
        title: "Sistem yang Terpisah",
        description:
          "Data bisnis tersebar di berbagai platform, sehingga sulit melihat gambaran operasional secara utuh.",
        operationalImpact:
          "Informasi harus diinput ulang di banyak aplikasi, meningkatkan risiko kesalahan, keterlambatan, dan data ganda.",
        icon: "puzzle",
      },
      {
        number: "03",
        title: "Visibilitas Bisnis yang Terbatas",
        description:
          "Tanpa informasi yang dapat diandalkan, memahami performa bisnis dan mengambil keputusan menjadi jauh lebih sulit.",
        operationalImpact:
          "Pimpinan bergantung pada laporan yang tertunda alih-alih konteks operasional yang akurat dan tepat waktu.",
        icon: "eye-off",
      },
      {
        number: "04",
        title: "Teknologi Tanpa Arah",
        description:
          "Alat baru saja tidak menjamin hasil yang lebih baik. Tanpa strategi yang jelas, teknologi justru menambah kerumitan.",
        operationalImpact:
          "Lisensi perangkat lunak dan uji coba terpisah terus bertambah tanpa benar-benar memperbaiki eksekusi harian.",
        icon: "signpost",
      },
    ],
  },
  approach: {
    eyebrow: "Pendekatan Kami",
    headline: "Dari memahami masalah hingga membangun solusinya.",
    description:
      "Kami percaya transformasi yang bermakna selalu dimulai dari pemahaman tentang bagaimana bisnis benar-benar berjalan. Sebelum merekomendasikan platform, otomasi, atau sistem AI, kami memahami terlebih dahulu orang-orang, proses, dan tantangan di baliknya.",
    pillarPrefix: "PILAR",
    pillars: [
      {
        number: "01",
        title: "Pemahaman Bisnis",
        lead: "Pahami bisnisnya sebelum mengubahnya.",
        description:
          "Kami mempelajari alur kerja operasional, tujuan bisnis, hambatan utama, dan peluang yang ada untuk menemukan titik di mana teknologi memberi nilai nyata.",
        focus: [
          "Pemetaan alur kerja & hambatan",
          "Diskusi lintas tim & pemangku kepentingan",
          "Perumusan peluang berbasis nilai bisnis",
        ],
        icon: "search",
      },
      {
        number: "02",
        title: "Strategi Cerdas",
        lead: "Rancang solusi yang tepat guna.",
        description:
          "Kami menerjemahkan kebutuhan bisnis menjadi strategi transformasi yang realistis, arsitektur sistem, peluang otomasi, dan peta jalan implementasi.",
        focus: [
          "Arsitektur sistem & solusi terukur",
          "Prioritas cakupan otomasi",
          "Peta jalan implementasi yang realistis",
        ],
        icon: "drafting-compass",
      },
      {
        number: "03",
        title: "Eksekusi Teknologi",
        lead: "Bangun, integrasikan, dan sempurnakan.",
        description:
          "Kami mengembangkan serta menerapkan perangkat lunak, alur kerja berbasis AI, integrasi sistem, dan infrastruktur digital yang menopang operasional nyata.",
        focus: [
          "Pengembangan sistem & integrasi kustom",
          "Implementasi AI yang terkendali",
          "Dokumentasi & penyempurnaan berkelanjutan",
        ],
        icon: "wrench",
      },
    ],
  },
  services: {
    eyebrow: "Layanan Kami",
    headline:
      "Semua berawal dari kebutuhan bisnis. Teknologi adalah cara kami menyelesaikannya.",
    sideNote:
      "Enam praktik terintegrasi yang mencakup konsultasi, AI terapan, otomasi proses, rekayasa perangkat lunak, analitik data, dan fondasi infrastruktur.",
    includedLabel: "Cakupan layanan",
    discussCta: "Diskusikan layanan ini",
    categories: [
      {
        id: "consulting",
        title: "Konsultasi Bisnis & Teknologi",
        summary:
          "Kami membantu organisasi memahami tantangan operasional, mengevaluasi peluang, dan merumuskan strategi teknologi yang selaras dengan target bisnis.",
        services: [
          "Evaluasi proses bisnis",
          "Konsultasi teknologi",
          "Strategi transformasi digital",
          "Perbaikan efisiensi operasional",
          "Perencanaan kebutuhan & arsitektur sistem",
        ],
        accentLabel: "Konsultasi & Arsitektur",
        icon: "briefcase",
      },
      {
        id: "ai-systems",
        title: "AI & Sistem Cerdas",
        summary:
          "Kami merancang dan mengimplementasikan kapabilitas AI yang praktis untuk membantu tim mengelola informasi, mengambil keputusan, dan menangani tugas kompleks.",
        services: [
          "Agen AI dan asisten cerdas internal",
          "Alur kerja bisnis berbasis AI",
          "Sistem manajemen pengetahuan (knowledge-based)",
          "Pemrosesan & kecerdasan dokumen",
          "Integrasi AI ke aplikasi yang sudah ada",
        ],
        accentLabel: "Kecerdasan Terapan",
        icon: "cpu",
      },
      {
        id: "process-automation",
        title: "Otomasi Proses Bisnis",
        summary:
          "Kami memangkas pekerjaan berulang dengan menghubungkan sistem, mengotomatisasi alur kerja, dan merapikan perpindahan informasi di seluruh organisasi.",
        services: [
          "Otomasi alur kerja (workflow automation)",
          "Integrasi API antar sistem",
          "Otomasi lintas platform",
          "Otomasi penyusunan laporan",
          "Otomasi alur prospek dan layanan pelanggan",
        ],
        accentLabel: "Alur Operasional",
        icon: "workflow",
      },
      {
        id: "software-engineering",
        title: "Rekayasa Perangkat Lunak & Aplikasi",
        summary:
          "Kami membangun perangkat lunak yang mengikuti cara bisnis Anda benar-benar beroperasi.",
        services: [
          "Aplikasi bisnis kustom",
          "Sistem skala perusahaan (enterprise)",
          "Aplikasi web modern",
          "Platform manajemen internal",
          "Modernisasi sistem lama",
        ],
        accentLabel: "Pengembangan Kustom",
        icon: "code",
      },
      {
        id: "data-intelligence",
        title: "Kecerdasan Data & Analitik",
        summary:
          "Kami mengubah informasi bisnis yang tersebar menjadi wawasan terstruktur yang membantu pengambilan keputusan lebih tepat.",
        services: [
          "Dashboard business intelligence",
          "Integrasi sumber data",
          "Otomasi pelaporan berkala",
          "Analitik performa operasional",
          "Dukungan keputusan berbasis data",
        ],
        accentLabel: "Kejelasan Keputusan",
        icon: "bar-chart",
      },
      {
        id: "digital-infrastructure",
        title: "Infrastruktur Digital & Integrasi",
        summary:
          "Kami membantu organisasi membangun fondasi teknis yang andal sekaligus menghubungkan sistem-sistem utama yang mereka andalkan.",
        services: [
          "Arsitektur infrastruktur cloud",
          "Perancangan server dan basis data",
          "Integrasi lintas sistem",
          "Otomasi deployment dan infrastruktur",
          "Optimasi teknis serta pemeliharaan",
        ],
        accentLabel: "Fondasi Teknis",
        icon: "server",
      },
    ],
  },
  solutions: {
    eyebrow: "Solusi Sesuai Kebutuhan",
    headline: "Tantangan berbeda. Solusi yang dirancang dengan matang.",
    description:
      "Aureon tidak memaksa setiap klien membeli paket yang sama. Kami merancang solusi berdasarkan realitas operasional, sistem yang sudah berjalan, dan prioritas bisnis masing-masing organisasi.",
    potentialLabel: "Pilihan Solusi",
    calloutQuote:
      "Terkadang solusi yang tepat adalah sistem AI. Terkadang cukup alur kerja yang lebih rapi, aplikasi yang dirancang dengan baik, atau sekadar menghubungkan sistem yang sudah Anda miliki.",
    calloutCta: "Temukan Solusi yang Tepat",
    scenarios: [
      {
        id: "smarter-operations",
        title: "Operasional Lebih Cerdas",
        context:
          "Untuk bisnis yang terlalu banyak menghabiskan waktu menangani pekerjaan administratif berulang.",
        solutions: [
          "Alur kerja otomatis",
          "Asisten AI internal",
          "Otomasi persetujuan",
          "Integrasi lintas platform",
        ],
        outcomeNote:
          "Mengurangi beban koordinasi manual tanpa menghilangkan kendali dan akuntabilitas tim.",
        icon: "workflow",
      },
      {
        id: "better-decisions",
        title: "Keputusan Bisnis Lebih Tajam",
        context:
          "Untuk organisasi yang membutuhkan visibilitas lebih jelas terhadap performa bisnisnya.",
        solutions: [
          "Dashboard business intelligence",
          "Pelaporan terpusat",
          "Analisis data operasional",
          "Wawasan berbantuan AI",
        ],
        outcomeNote:
          "Menggantikan rekap spreadsheet yang terpecah dengan pelaporan operasional yang konsisten.",
        icon: "trending-up",
      },
      {
        id: "connected-systems",
        title: "Sistem Bisnis yang Terhubung",
        context:
          "Untuk perusahaan yang beroperasi dengan aplikasi terpisah dan data yang terfragmentasi.",
        solutions: [
          "Integrasi API",
          "Aplikasi enterprise kustom",
          "Arsitektur data terpusat",
          "Modernisasi sistem",
        ],
        outcomeNote:
          "Menciptakan kesinambungan data di seluruh platform yang sudah diandalkan tim Anda.",
        icon: "link",
      },
      {
        id: "scalable-infrastructure",
        title: "Infrastruktur Digital yang Siap Tumbuh",
        context:
          "Untuk organisasi berkembang yang membutuhkan fondasi teknis yang lebih kuat dan stabil.",
        solutions: [
          "Arsitektur cloud",
          "Optimasi basis data",
          "Otomasi infrastruktur",
          "Sistem deployment & pemantauan",
        ],
        outcomeNote:
          "Menghadirkan performa yang andal, kemudahan pemeliharaan, dan kesiapan skala operasional.",
        icon: "cloud",
      },
    ],
  },
  process: {
    eyebrow: "Cara Kerja Kami",
    headline: "Proses yang jelas. Dari percakapan pertama hingga implementasi nyata.",
    description:
      "Setiap kerja sama berjalan melalui lima tahap yang transparan dengan keluaran terukur, sehingga tim Anda selalu mengetahui apa yang sedang dikaji, dirancang, dibangun, dan diserahterimakan.",
    outputLabel: "Output Utama",
    stages: [
      {
        stage: "Tahap 01",
        number: "01",
        title: "Eksplorasi",
        description:
          "Kami memulai dengan memahami bisnis Anda, tujuan utama, sistem yang berjalan saat ini, serta tantangan operasionalnya.",
        outputs: [
          "Kebutuhan bisnis",
          "Pemetaan awal masalah",
          "Tujuan proyek",
        ],
        icon: "clipboard-list",
      },
      {
        stage: "Tahap 02",
        number: "02",
        title: "Analisis",
        description:
          "Kami mengevaluasi alur kerja, lingkungan teknis, potensi risiko, dan peluang perbaikan yang paling berdampak.",
        outputs: [
          "Analisis proses kerja",
          "Evaluasi teknis",
          "Identifikasi peluang perbaikan",
        ],
        icon: "microscope",
      },
      {
        stage: "Tahap 03",
        number: "03",
        title: "Strategi & Desain",
        description:
          "Kami menyusun solusi yang sesuai dengan kondisi bisnis, termasuk arsitektur, ruang lingkup, prioritas, dan rencana implementasi.",
        outputs: [
          "Usulan solusi",
          "Arsitektur sistem",
          "Peta jalan proyek",
          "Ruang lingkup & deliverables",
        ],
        icon: "map",
      },
      {
        stage: "Tahap 04",
        number: "04",
        title: "Pengembangan & Integrasi",
        description:
          "Kami membangun, mengonfigurasi, mengintegrasikan, dan menguji solusi yang telah disepakati.",
        outputs: [
          "Sistem yang dikembangkan",
          "Otomasi yang terkonfigurasi",
          "Layanan yang terintegrasi",
          "Pengujian & validasi",
        ],
        icon: "blocks",
      },
      {
        stage: "Tahap 05",
        number: "05",
        title: "Implementasi & Penyempurnaan",
        description:
          "Kami menerapkan solusi ke operasional, menyusun dokumentasi, mendampingi transisi tim, dan memetakan peluang peningkatan lanjutan.",
        outputs: [
          "Implementasi (deployment)",
          "Dokumentasi operasional",
          "Transfer pengetahuan",
          "Skema dukungan & pemeliharaan sesuai kesepakatan",
        ],
        icon: "rocket",
      },
    ],
  },
  security: {
    eyebrow: "Keamanan & Kepercayaan",
    headline: "Kecerdasan tidak boleh mengorbankan keamanan.",
    description:
      "Sistem bisnis mengelola informasi yang penting. Karena itu, keamanan, privasi, dan penerapan teknologi yang bertanggung jawab harus dirancang sejak awal, bukan sekadar ditambahkan di akhir.",
    principles: [
      {
        title: "Privasi & Kerahasiaan Data",
        paragraphs: [
          "Informasi bisnis hanya dikumpulkan dan diproses sejauh diperlukan untuk ruang lingkup proyek yang disepakati.",
          "Akses terhadap data klien dibatasi hanya untuk pihak yang berwenang dan dikelola sesuai komitmen kerahasiaan yang disetujui bersama.",
        ],
        icon: "lock",
      },
      {
        title: "Kontrol Akses",
        paragraphs: [
          "Menerapkan kontrol akses berbasis peran (role-based access control) serta prinsip hak akses minimum (least privilege) di setiap sistem yang mendukung.",
          "Pengguna maupun sistem hanya diberi akses yang benar-benar dibutuhkan untuk menjalankan tanggung jawabnya.",
        ],
        icon: "key-round",
      },
      {
        title: "Integrasi yang Aman",
        paragraphs: [
          "Integrasi pihak ketiga dan API dirancang dengan pengelolaan kredensial yang hati-hati, izin yang terkontrol, serta komunikasi yang aman.",
          "Kredensial sensitif tidak boleh terekspos di kode frontend ataupun repositori publik.",
        ],
        icon: "plug-zap",
      },
      {
        title: "Keamanan Infrastruktur",
        paragraphs: [
          "Infrastruktur dikonfigurasi dengan pembatasan akses yang sesuai, praktik deployment yang aman, dan pemantauan yang disesuaikan dengan kebutuhan proyek.",
        ],
        icon: "server-cog",
      },
      {
        title: "Implementasi AI yang Bertanggung Jawab",
        paragraphs: [
          "Solusi AI dirancang dengan memperhatikan privasi data, batas izin akses, validasi keluaran, serta pengawasan manusia untuk keputusan yang sensitif.",
          "Data klien tidak diasumsikan digunakan untuk melatih model. Kebijakan pemrosesan data dan penyedia AI pihak ketiga ditinjau dan disepakati pada setiap implementasi.",
        ],
        icon: "bot",
      },
      {
        title: "Pengujian & Perbaikan Berkelanjutan",
        paragraphs: [
          "Keamanan dan keandalan diperhatikan sepanjang tahap pengembangan, pengujian, deployment, hingga pemeliharaan.",
        ],
        checklist: [
          "Validasi input",
          "Autentikasi dan otorisasi",
          "Peninjauan dependensi",
          "Pencatatan log & pemantauan",
          "Perencanaan backup & pemulihan",
          "Evaluasi kerentanan sistem",
        ],
        icon: "shield",
      },
    ],
    sharedTitle: "Keamanan adalah tanggung jawab bersama.",
    sharedBody:
      "Keamanan yang efektif bergantung pada arsitektur sistem, kualitas implementasi, lingkungan hosting, layanan pihak ketiga, praktik pengelolaan akses dari sisi klien, serta pembagian tanggung jawab operasional yang disepakati di setiap tahap proyek.",
    transparencyLabel: "Transparansi Ruang Lingkup",
    transparencyBody:
      "Prinsip-prinsip di atas merupakan praktik rekayasa dan tata kelola yang ingin diterapkan Aureon, disesuaikan dengan ruang lingkup, lingkungan teknis, dan kontrol operasional yang disepakati pada masing-masing proyek.",
  },
  whyAureon: {
    eyebrow: "Mengapa Aureon",
    headline: "Bukan teknologi demi teknologi. Kemajuan yang memiliki tujuan.",
    differentiators: [
      {
        number: "01",
        title: "Berpikir dari Sisi Bisnis",
        description:
          "Kami selalu mulai dari tujuan bisnis dan tantangan operasional sebelum merekomendasikan teknologi apa pun.",
        icon: "target",
      },
      {
        number: "02",
        title: "Strategi yang Dijalankan",
        description:
          "Kami tidak berhenti di dokumen rekomendasi. Kami membantu mewujudkan rencana menjadi sistem yang benar-benar bekerja.",
        icon: "compass",
      },
      {
        number: "03",
        title: "Dibangun Sesuai Kebutuhan Anda",
        description:
          "Setiap perusahaan memiliki konteks berbeda. Solusi harus mencerminkan proses, skala, dan prioritas organisasi Anda.",
        icon: "layers",
      },
      {
        number: "04",
        title: "Dirancang untuk Nilai Jangka Panjang",
        description:
          "Kami mempertimbangkan kemudahan pemeliharaan, skalabilitas, integrasi, serta kenyamanan tim yang akan menggunakannya.",
        icon: "check-circle",
      },
    ],
  },
  faq: {
    eyebrow: "Tanya Jawab",
    headline: "Pertanyaan yang penting untuk diajukan.",
    description:
      "Jawaban lugas mengenai cara kami menyusun ruang lingkup kerja, bekerja dengan sistem yang sudah ada, menjaga kerahasiaan data, hingga dukungan berkelanjutan.",
    cardTitle: "Punya pertanyaan operasional yang lebih spesifik?",
    cardBody:
      "Setiap organisasi memiliki arsitektur dan batasan yang berbeda. Ceritakan konteks Anda dan kami akan memberikan pandangan yang objektif.",
    cardCta: "Mulai percakapan",
    items: [
      {
        question: "Jenis bisnis apa saja yang bekerja sama dengan Aureon?",
        answer:
          "Kami bekerja sama dengan organisasi yang ingin memperbaiki operasionalnya, mengadopsi teknologi yang tepat guna, mengotomatisasi pekerjaan berulang, atau membangun sistem digital yang lebih baik. Bentuk kerja samanya selalu disesuaikan dengan kebutuhan bisnis dan ruang lingkup proyek.",
      },
      {
        question: "Apakah Aureon hanya menyediakan solusi AI?",
        answer:
          "Tidak. AI hanyalah salah satu bagian dari layanan kami. Kami juga menangani konsultasi bisnis, otomasi alur kerja, rekayasa perangkat lunak, kecerdasan data, integrasi sistem, dan infrastruktur digital.",
      },
      {
        question: "Bagaimana sebuah proyek biasanya dimulai?",
        answer:
          "Semuanya dimulai dari percakapan mengenai bisnis Anda, tantangan yang dihadapi saat ini, dan target yang ingin dicapai. Setelah itu kami menilai situasinya untuk menentukan apakah pendekatan konsultasi, implementasi teknis, atau kombinasi keduanya yang paling sesuai.",
      },
      {
        question: "Apakah Aureon bisa bekerja dengan sistem kami yang sudah ada?",
        answer:
          "Selama secara teknis memungkinkan, kami lebih memilih memahami dan memanfaatkan infrastruktur yang sudah berjalan sebelum menyarankan penggantian total. Integrasi dan modernisasi bertahap sering kali menjadi jalur yang jauh lebih praktis.",
      },
      {
        question: "Bagaimana Aureon menangani data bisnis yang bersifat rahasia?",
        answer:
          "Penanganan data ditetapkan berdasarkan kebutuhan proyek dan tanggung jawab yang disepakati bersama. Kami berupaya menerapkan pembatasan akses, pengelolaan kredensial yang tepat, praktik kerahasiaan, serta kontrol layanan pihak ketiga yang sesuai.",
      },
      {
        question: "Berapa estimasi biaya untuk sebuah proyek?",
        answer:
          "Biaya bergantung pada permasalahan yang diselesaikan, ruang lingkup, kompleksitas, kebutuhan integrasi, dan detail implementasinya. Kami memahami kebutuhan Anda terlebih dahulu sebelum menyusun proposal yang sesuai.",
      },
      {
        question: "Apakah Aureon menyediakan dukungan berkelanjutan setelah implementasi?",
        answer:
          "Dukungan teknis, pemeliharaan, pemantauan sistem, maupun pengembangan lanjutan dapat dibahas dan dirumuskan secara jelas sebagai bagian dari kesepakatan proyek.",
      },
    ],
  },
  contact: {
    eyebrow: "Mulai Percakapan",
    headline: "Mari buat bisnis Anda bekerja lebih baik.",
    description:
      "Ceritakan apa yang sedang memperlambat operasional bisnis Anda, apa yang ingin diperbaiki, atau sistem apa yang ingin dibangun. Kami akan membantu memetakan langkah paling praktis ke depannya.",
    primaryCta: "Mulai Percakapan",
    secondaryCta: "Lihat Layanan Kami",
    directChannelLabel: "Saluran Kontak Langsung",
    nextStepsNote:
      "Langkah berikutnya: kami meninjau konteks operasional Anda, mengklarifikasi poin penting, lalu menyarankan apakah sesi discovery, peninjauan teknis, atau proposal arsitektur terukur yang paling tepat.",
    panelTitle: "Formulir Konsultasi & Proyek",
    panelSubtitle:
      "Bagikan ringkasan tantangan bisnis Anda. Semua kolom wajib diisi.",
    endpointReadyBadge: "Endpoint Langsung Terhubung",
    fallbackReadyBadge: "Siap Kirim via Email",
    labels: {
      name: "Nama lengkap",
      namePlaceholder: "Nama lengkap Anda",
      email: "Email kerja",
      emailPlaceholder: "nama@perusahaan.com",
      company: "Perusahaan",
      companyPlaceholder: "Nama perusahaan atau organisasi",
      interest: "Bidang yang diminati",
      interestPlaceholder: "Pilih bidang yang paling relevan",
      challenge: "Gambaran singkat tantangan",
      challengePlaceholder:
        "Jelaskan tantangan operasional, sistem yang saat ini digunakan, atau hal yang ingin Anda tingkatkan.",
    },
    interestAreas: [
      "Konsultasi Bisnis & Teknologi",
      "AI & Sistem Cerdas",
      "Otomasi Proses Bisnis",
      "Rekayasa Perangkat Lunak & Aplikasi",
      "Kecerdasan Data & Analitik",
      "Infrastruktur Digital & Integrasi",
      "Belum yakin — bantu kami mengevaluasi operasional bisnis",
    ],
    privacyHint:
      "Mohon hindari mencantumkan kredensial sensitif atau data pribadi rahasia pada pesan awal ini.",
    submitLabel: "Kirim Pesan",
    submittingLabel: "Mengirim...",
    openEmailBtn: "Buka Email Terisi Otomatis",
    copyBtn: "Salin Ringkasan Pesan",
    copiedBtn: "Berhasil Disalin",
    copyUnavailableBtn: "Salin Tidak Tersedia",
    errors: {
      name: "Mohon isi nama lengkap Anda.",
      email: "Mohon masukkan alamat email kerja yang valid.",
      company: "Mohon isi nama perusahaan atau organisasi Anda.",
      interest: "Mohon pilih salah satu bidang yang diminati.",
      challenge:
        "Mohon tuliskan gambaran singkat tantangan Anda (minimal 20 karakter).",
      reviewTitle: "Mohon periksa kembali kolom yang ditandai.",
      reviewMessage:
        "Lengkapi data yang diperlukan di atas sebelum mengirimkan pesan Anda.",
    },
    status: {
      fallbackTitle:
        "Pesan siap dikirim — backend formulir langsung belum dikonfigurasi.",
      fallbackMessage:
        "Deployment statis ini belum menghubungkan PUBLIC_CONTACT_ENDPOINT, sehingga pesan Anda belum terkirim otomatis. Gunakan tombol email terisi otomatis di bawah untuk mengirim langsung ke {email}, atau salin ringkasannya.",
      successTitle: "Pesan berhasil diterima.",
      successMessage:
        "Terima kasih telah membagikan konteks operasional Anda. Tim kami akan meninjau pesan Anda dan menghubungi melalui email kerja Anda.",
      errorTitle: "Pengiriman belum dapat diproses saat ini.",
      errorMessage:
        "Kami belum dapat menjangkau layanan pengiriman. Anda tetap dapat mengirim ringkasan pesan langsung ke {email} atau menyalinnya di bawah ini.",
      summaryPrefix: {
        name: "Nama",
        email: "Email Kerja",
        company: "Perusahaan",
        interest: "Bidang Minat",
        challengeHeading: "Gambaran Tantangan:",
      },
    },
  },
  footer: {
    directInquiriesLabel: "Kontak Langsung",
    linkedinPlaceholder: "LinkedIn · Segera Hadir",
    instagramPlaceholder: "Instagram · Segera Hadir",
    navigationHeading: "Navigasi",
    capabilitiesHeading: "Layanan",
    engagementHeading: "Kerja Sama",
    operatingModelLabel: "Model Kerja",
    consultationHoursLabel: "Jam Konsultasi",
    howWeWorkLabel: "Cara Kerja Kami",
    faqLabel: "Tanya Jawab",
    startConversationLabel: "Mulai Percakapan",
    privacyLabel: "Kebijakan Privasi",
    termsLabel: "Ketentuan Layanan",
    rightsReserved: "Seluruh hak cipta dilindungi.",
    languageLabel: "Bahasa",
  },
};

export function getCopy(locale: Locale = "en"): LocalizedSiteCopy {
  return locale === "id" ? ID_COPY : EN_COPY;
}
