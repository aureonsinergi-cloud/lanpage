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

export type Locale = "id" | "en";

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
    credibilityStatement: string;
    dragHint: string;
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
    title: `${SITE_CONFIG.brandName} | Business Consulting, AI & Custom Systems`,
    description:
      "Aureon Intelligence Group helps businesses fix manual bottlenecks and build practical software, AI workflows, reporting dashboards, and system integrations.",
    skipToContent: "Skip to main content",
  },
  brand: {
    tagline: "Business Consulting · Applied AI · Custom Systems",
    supportingStatement:
      "We help companies cut manual busywork and run daily operations on clear, dependable systems.",
    philosophyLabel: "How We Think",
    philosophy:
      "Technology should solve real problems, not add another layer of work.",
    footerStatement:
      "Practical strategy and software built around how your business actually runs.",
    footerDescription:
      "Aureon Intelligence Group is a consulting and engineering team helping companies turn messy day-to-day operations into clean, maintainable systems.",
    locationPlaceholder: "Remote & On-Site Engagements",
    availabilityPlaceholder: "Monday to Friday · Discovery Calls",
  },
  nav: {
    items: NAV_ITEMS,
    cta: "Let's Talk",
    toggleMenuLabel: "Toggle navigation menu",
    primaryAriaLabel: "Primary navigation",
  },
  hero: {
    headline: "Make Your Business Work Smarter.",
    supportingHeadline: "Practical systems that take friction out of daily work.",
    description:
      "Every growing company has bottlenecks that eat up time. We find where things slow down, plan the right fix, and build software, automations, or AI tools that make daily operations easier to run.",
    primaryCta: "Discuss Your Business",
    secondaryCta: "See What We Build",
    credibilityStatement:
      "Grounded in business needs, built cleanly, and ready for real daily use.",
    dragHint: "Hover a platform · Drag to rotate 3D core",
    coreAriaLabel:
      "Interactive 3D glass model showing business platforms Aureon builds. Hover any platform or drag to rotate.",
    coreNodes: HERO_CORE_NODES,
    marqueeHeading: "Systems and products we can build for your business",
    marqueeSubtext: "Hover to pause · Click any card to ask about it",
    marqueeRow1: HERO_MARQUEE_ROW_1,
    marqueeRow2: HERO_MARQUEE_ROW_2,
  },
  problem: {
    eyebrow: "Common Bottlenecks",
    headline: "You do not need more apps. You need the right setup.",
    description:
      "As a business grows, work tends to scatter. Staff juggle separate tools, spend hours on repetitive tasks, and wait too long for simple numbers before making decisions.",
    cards: PROBLEM_CARDS,
  },
  approach: {
    eyebrow: "Our Approach",
    headline: "Understand the work first, then build the system.",
    description:
      "Before recommending software, automation, or AI, we learn how your team works today, where time gets lost, and what needs to stay intact.",
    pillarPrefix: "STEP",
    pillars: APPROACH_PILLARS,
  },
  services: {
    eyebrow: "What We Do",
    headline: "Start with the business problem, then pick the right tool.",
    sideNote:
      "Six areas we cover, from initial operations review to AI tools, automation, custom apps, dashboards, and servers.",
    includedLabel: "What this covers",
    discussCta: "Ask about this service",
    categories: SERVICE_CATEGORIES,
  },
  solutions: {
    eyebrow: "Solutions by Need",
    headline: "Built around what is actually slowing you down.",
    description:
      "We do not push the same package onto every company. Each project is scoped around your team, your current software, and your priorities.",
    potentialLabel: "Typical Building Blocks",
    calloutQuote:
      "Sometimes the right answer is an AI tool. Other times it is a cleaner workflow, a custom web app, or simply connecting the software you already pay for.",
    calloutCta: "Talk Through Your Case",
    scenarios: SOLUTION_SCENARIOS,
  },
  process: {
    eyebrow: "How We Work",
    headline: "Five clear steps from first call to working system.",
    description:
      "Every stage ends with something concrete you can review, so you always know what is being checked, built, and handed over.",
    outputLabel: "What You Get",
    stages: PROCESS_STAGES,
  },
  security: {
    eyebrow: "Security & Trust",
    headline: "Build smart systems without risking your data.",
    description:
      "Internal systems hold numbers and files your company depends on. We plan access limits, privacy rules, and safe integrations from day one.",
    principles: SECURITY_PRINCIPLES,
    sharedTitle: "Security takes both sides.",
    sharedBody:
      "Keeping a system safe depends on clean code, good hosting, third-party tools, how staff manage logins, and clear ownership of day-to-day maintenance.",
    transparencyLabel: "Honest Scope",
    transparencyBody:
      "These are the practices we apply based on each project's scope, hosting setup, and agreed operational controls.",
  },
  whyAureon: {
    eyebrow: "Why Aureon",
    headline: "Technology built for real business progress.",
    differentiators: DIFFERENTIATORS,
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Common questions before we start.",
    description:
      "Plain answers about who we work with, how we handle existing systems, data privacy, pricing, and support.",
    cardTitle: "Have a specific question about your setup?",
    cardBody:
      "Tell us what tools you use and what feels stuck. We will give you an honest take.",
    cardCta: "Send us a note",
    items: FAQ_ITEMS,
  },
  contact: {
    eyebrow: "Get in Touch",
    headline: "Let's make daily work easier for your team.",
    description:
      "Tell us what is slowing things down or what you want to build. We will help you map out a sensible first step.",
    primaryCta: "Start a Conversation",
    secondaryCta: "See Our Services",
    directChannelLabel: "Direct Email",
    nextStepsNote:
      "After you write in, we read your note, ask a few focused questions, and suggest whether a quick discovery call or a scoped proposal makes sense.",
    panelTitle: "Tell Us About Your Project",
    panelSubtitle: "A short overview is plenty. All fields are required.",
    endpointReadyBadge: "Direct Email Active",
    fallbackReadyBadge: "Email Fallback Ready",
    labels: {
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Work email",
      emailPlaceholder: "you@company.com",
      company: "Company",
      companyPlaceholder: "Company or business name",
      interest: "What do you need help with?",
      interestPlaceholder: "Choose an option",
      challenge: "Short note on what you want to improve",
      challengePlaceholder:
        "Share what feels slow today, which tools you use, or what you want to build.",
    },
    interestAreas: INTEREST_AREAS,
    privacyHint:
      "No need to send passwords or private customer records in this first message.",
    submitLabel: "Send Message",
    submittingLabel: "Sending...",
    openEmailBtn: "Open in Email App",
    copyBtn: "Copy Message",
    copiedBtn: "Copied",
    copyUnavailableBtn: "Copy unavailable",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      company: "Please enter your company name.",
      interest: "Please pick an option above.",
      challenge: "Please write a short note (at least 20 characters).",
      reviewTitle: "A few fields need attention.",
      reviewMessage: "Please fill in the highlighted fields before sending.",
    },
    status: {
      fallbackTitle: "Your message is ready to send via email.",
      fallbackMessage:
        "Automatic delivery is not active on this environment, so nothing was sent yet. Click below to open your email app addressed to {email}, or copy your note.",
      successTitle: "Message sent.",
      successMessage:
        "Thanks for reaching out. We will read your note and reply to your email soon.",
      errorTitle: "Could not send automatically right now.",
      errorMessage:
        "We could not reach the mail service just now. You can still send your message straight to {email} or copy it below.",
      summaryPrefix: {
        name: "Name",
        email: "Email",
        company: "Company",
        interest: "Topic",
        challengeHeading: "Message:",
      },
    },
  },
  footer: {
    directInquiriesLabel: "Email Us",
    linkedinPlaceholder: "LinkedIn · Coming Soon",
    instagramPlaceholder: "Instagram · Coming Soon",
    navigationHeading: "Navigation",
    capabilitiesHeading: "Solutions",
    engagementHeading: "Working With Us",
    operatingModelLabel: "How We Work",
    consultationHoursLabel: "Availability",
    howWeWorkLabel: "Process",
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
    title: `${SITE_CONFIG.brandName} | Konsultasi Bisnis, AI & Sistem Kustom`,
    description:
      "Aureon Intelligence Group membantu pemilik bisnis merapikan kerja harian dengan sistem yang tepat, mulai dari AI WhatsApp CS, inventory gudang, otomasi kerja, dashboard keuangan, hingga ERP kustom.",
    skipToContent: "Langsung ke isi utama",
  },
  brand: {
    tagline: "Konsultasi Bisnis · AI Terapan · Sistem Kustom",
    supportingStatement:
      "Kami membantu bisnis mengurangi kerja manual dan menjalankan operasional dengan sistem yang rapi.",
    philosophyLabel: "Cara Pandang Kami",
    philosophy:
      "Teknologi seharusnya mempermudah kerja, bukan malah menambah kerumitan baru.",
    footerStatement:
      "Strategi praktis dan software yang dibangun mengikuti cara bisnis Anda berjalan.",
    footerDescription:
      "Aureon Intelligence Group adalah tim konsultan dan engineer yang membantu bisnis merapikan proses harian menjadi sistem yang cepat dan mudah dipakai.",
    locationPlaceholder: "Layanan Remote & Kunjungan Langsung",
    availabilityPlaceholder: "Senin sampai Jumat · Diskusi Awal",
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
    toggleMenuLabel: "Buka atau tutup menu",
    primaryAriaLabel: "Navigasi utama",
  },
  hero: {
    headline: "Buat Bisnis Anda Bekerja Lebih Cerdas.",
    supportingHeadline: "Sistem praktis yang membuat kerja harian jauh lebih ringan.",
    description:
      "Di setiap bisnis yang sedang tumbuh, selalu ada pekerjaan yang menyita waktu lebih lama dari seharusnya. Kami bantu cari titik hambatannya, susun rencananya, lalu bangun software, otomasi, atau AI yang pas agar tim bekerja lebih rapi dan cepat.",
    primaryCta: "Diskusikan Bisnis Anda",
    secondaryCta: "Lihat yang Kami Bangun",
    credibilityStatement:
      "Berawal dari kebutuhan bisnis, dibangun rapi, dan langsung bisa dipakai tim Anda.",
    dragHint: "Arahkan kursor ke platform · Geser untuk putar inti 3D",
    coreAriaLabel:
      "Model kaca 3D interaktif yang menampilkan contoh platform bisnis buatan Aureon. Arahkan kursor ke platform atau geser untuk memutar.",
    coreNodes: [
      {
        id: "ai-whatsapp-cs",
        index: "01",
        label: "AI WhatsApp CS",
        category: "Layanan Pelanggan",
        title: "CS & Sales AI WhatsApp 24/7",
        caption: "Balas chat cepat, saring calon pembeli, dan kirim follow-up otomatis.",
        outputLabel: "Asisten AI · Sinkron CRM",
        interestArea: "AI & Sistem Cerdas",
        accent: "#267DFF",
      },
      {
        id: "inventory-system",
        index: "02",
        label: "Inventory & Stok",
        category: "Gudang & Stok",
        title: "Sistem Inventory & Stok Gudang",
        caption: "Pantau stok tiap cabang secara real-time lengkap dengan peringatan stok menipis.",
        outputLabel: "Stok Real-Time · Alert",
        interestArea: "Pembuatan Software & Aplikasi",
        accent: "#145DA0",
      },
      {
        id: "social-media-ai",
        index: "03",
        label: "Social Media AI",
        category: "Otomasi Konten",
        title: "AI Automation Social Media",
        caption: "Bantu susun ide konten, draft caption, alur cek tim, hingga jadwal tayang rutin.",
        outputLabel: "Jadwal Konten · Auto-Post",
        interestArea: "Otomasi Alur Kerja",
        accent: "#267DFF",
      },
      {
        id: "crm-pipeline",
        index: "04",
        label: "CRM & Sales",
        category: "Penjualan",
        title: "CRM & Manajemen Prospek",
        caption: "Catat semua prospek masuk dan pantau follow-up sales agar tidak ada yang terlewat.",
        outputLabel: "Pipeline · Follow-Up",
        interestArea: "Otomasi Alur Kerja",
        accent: "#145DA0",
      },
      {
        id: "finance-dashboard",
        index: "05",
        label: "Dashboard Keuangan",
        category: "Laporan Owner",
        title: "Dashboard Omzet, Biaya & Profit",
        caption: "Gabungkan data jualan, biaya, dan performa cabang dalam satu layar harian.",
        outputLabel: "Laporan Harian · Otomatis",
        interestArea: "Dashboard & Analitik Data",
        accent: "#267DFF",
      },
      {
        id: "document-ai",
        index: "06",
        label: "AI Dokumen",
        category: "Otomasi Admin",
        title: "AI Pembaca Invoice, PO & Nota",
        caption: "Baca angka dari PDF invoice dan surat jalan langsung ke sistem tanpa ketik ulang.",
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
        caption: "Satukan pembelian, produksi, gudang, approval, dan keuangan dalam satu aplikasi.",
        outputLabel: "Web App · Hak Akses",
        interestArea: "Pembuatan Software & Aplikasi",
        accent: "#267DFF",
      },
      {
        id: "api-integration",
        index: "08",
        label: "Integrasi Sistem",
        category: "Koneksi Data",
        title: "Integrasi Kasir, Marketplace & Akuntansi",
        caption: "Hubungkan aplikasi yang sudah dipakai agar data selalu cocok tanpa rekap manual.",
        outputLabel: "Koneksi API · Cloud",
        interestArea: "Server & Integrasi Sistem",
        accent: "#145DA0",
      },
    ],
    marqueeHeading: "Produk & sistem yang bisa kami bangun untuk bisnis Anda",
    marqueeSubtext: "Arahkan kursor untuk berhenti · Klik kartu untuk tanya langsung",
    marqueeRow1: [
      {
        id: "social-ai",
        title: "AI Automation Social Media",
        benefit: "Bantu cari ide, siapkan draft, dan jadwalkan posting rutin",
        tag: "Marketing AI",
        interestArea: "Otomasi Alur Kerja",
        icon: "sparkles",
      },
      {
        id: "wa-ai-cs",
        title: "CS & Sales AI WhatsApp 24/7",
        benefit: "Balas chat pelanggan cepat dan teruskan kasus rumit ke admin",
        tag: "Customer AI",
        interestArea: "AI & Sistem Cerdas",
        icon: "bot",
      },
      {
        id: "doc-ai",
        title: "AI Pembaca Invoice & Nota",
        benefit: "Baca PDF invoice, PO, dan kontrak tanpa ketik ulang satu per satu",
        tag: "Admin AI",
        interestArea: "AI & Sistem Cerdas",
        icon: "clipboard-list",
      },
      {
        id: "internal-ai",
        title: "Asisten AI Internal Tim",
        benefit: "Staf bisa tanya SOP, harga, atau aturan kerja sesuai jabatannya",
        tag: "Knowledge AI",
        interestArea: "AI & Sistem Cerdas",
        icon: "cpu",
      },
      {
        id: "crm-leads",
        title: "CRM & Follow-Up Sales",
        benefit: "Semua calon pembeli dan progres tim sales tercatat rapi di satu tempat",
        tag: "Penjualan",
        interestArea: "Otomasi Alur Kerja",
        icon: "target",
      },
      {
        id: "auto-report",
        title: "Laporan Harian & Bulanan Otomatis",
        benefit: "Rekap penjualan dan biaya terkirim rutin tanpa lembur bikin Excel",
        tag: "Pelaporan",
        interestArea: "Dashboard & Analitik Data",
        icon: "bar-chart",
      },
      {
        id: "booking-sys",
        title: "Sistem Booking & Jadwal",
        benefit: "Pelanggan pesan jadwal sendiri plus pengingat otomatis lewat WhatsApp",
        tag: "Layanan",
        interestArea: "Pembuatan Software & Aplikasi",
        icon: "workflow",
      },
      {
        id: "b2b-portal",
        title: "Portal Order Klien & Agen",
        benefit: "Distributor bisa order sendiri, cek pengiriman, dan unduh invoice",
        tag: "Portal B2B",
        interestArea: "Pembuatan Software & Aplikasi",
        icon: "briefcase",
      },
    ],
    marqueeRow2: [
      {
        id: "inventory-mgmt",
        title: "Sistem Inventory & Stok Gudang",
        benefit: "Cek stok real-time, notifikasi stok menipis, dan mutasi antar cabang",
        tag: "Gudang & Stok",
        interestArea: "Pembuatan Software & Aplikasi",
        icon: "blocks",
      },
      {
        id: "finance-bi",
        title: "Dashboard Keuangan & Profit Owner",
        benefit: "Pantau omzet, arus kas, dan margin tiap cabang dari satu layar",
        tag: "Laporan Bisnis",
        interestArea: "Dashboard & Analitik Data",
        icon: "trending-up",
      },
      {
        id: "custom-erp",
        title: "ERP Operasional Custom",
        benefit: "Pembelian, produksi, stok, dan keuangan mengikuti alur kerja tim Anda",
        tag: "Sistem Inti",
        interestArea: "Pembuatan Software & Aplikasi",
        icon: "layers",
      },
      {
        id: "pos-multibranch",
        title: "Kasir / POS Multi-Cabang",
        benefit: "Penjualan di cabang langsung potong stok dan rekap tutup kasir",
        tag: "Retail & F&B",
        interestArea: "Pembuatan Software & Aplikasi",
        icon: "sliders",
      },
      {
        id: "hris-payroll",
        title: "HRIS, Absensi & Payroll",
        benefit: "Atur shift, izin cuti, lembur, dan hitungan gaji bulanan lebih cepat",
        tag: "SDM & Tim",
        interestArea: "Otomasi Alur Kerja",
        icon: "check-circle",
      },
      {
        id: "approval-flow",
        title: "Sistem Pengajuan & Approval",
        benefit: "Pengajuan beli barang, cek budget, dan persetujuan atasan tercatat jelas",
        tag: "Operasional",
        interestArea: "Otomasi Alur Kerja",
        icon: "git-branch",
      },
      {
        id: "marketplace-sync",
        title: "Integrasi Marketplace & Pembukuan",
        benefit: "Pesanan toko online, stok gudang, dan akuntansi langsung nyambung",
        tag: "Integrasi API",
        interestArea: "Server & Integrasi Sistem",
        icon: "link",
      },
      {
        id: "custom-webapp",
        title: "Aplikasi Web Bisnis Kustom",
        benefit: "Ganti spreadsheet yang mulai berat dengan aplikasi cepat sesuai kebutuhan",
        tag: "Aplikasi Kustom",
        interestArea: "Pembuatan Software & Aplikasi",
        icon: "code",
      },
    ],
  },
  problem: {
    eyebrow: "Masalah yang Sering Terjadi",
    headline: "Bisnis Anda tidak butuh lebih banyak aplikasi. Yang dibutuhkan adalah sistem yang pas.",
    description:
      "Saat usaha makin ramai, kerjaan sering ikut tercecer. Tim memakai banyak aplikasi terpisah, mengulang tugas yang sama setiap hari, dan pemilik bisnis kesulitan melihat angka terbaru saat harus mengambil keputusan.",
    cards: [
      {
        number: "01",
        title: "Terlalu Banyak Kerja Manual",
        description:
          "Proses yang serba ketik ulang dan alur koordinasi yang panjang bikin kerja tim melambat.",
        operationalImpact:
          "Staf yang seharusnya fokus jualan atau layani pelanggan malah habis waktunya mengurus rekap rutin.",
        icon: "sliders",
      },
      {
        number: "02",
        title: "Aplikasi Tidak Saling Terhubung",
        description:
          "Data bisnis terpencar di kasir, chat WhatsApp, file Excel, dan software pembukuan yang terpisah.",
        operationalImpact:
          "Angka harus disalin berkali-kali, rawan salah ketik, dan sering muncul perbedaan data antar divisi.",
        icon: "puzzle",
      },
      {
        number: "03",
        title: "Susah Melihat Kondisi Bisnis",
        description:
          "Kalau laporan selalu terlambat, pemilik usaha sulit tahu cabang mana yang untung atau stok mana yang bocor.",
        operationalImpact:
          "Keputusan penting akhirnya diambil berdasarkan perkiraan atau laporan bulan lalu.",
        icon: "eye-off",
      },
      {
        number: "04",
        title: "Beli Software Tanpa Rencana Jelas",
        description:
          "Berlangganan banyak alat baru tidak otomatis bikin kerja rapi. Tanpa arah yang pas, tim justru makin bingung.",
        operationalImpact:
          "Biaya langganan terus jalan tiap bulan, sementara masalah di lapangan tetap sama.",
        icon: "signpost",
      },
    ],
  },
  approach: {
    eyebrow: "Pendekatan Kami",
    headline: "Pahami dulu cara kerjanya, baru bangun sistemnya.",
    description:
      "Sebelum menyarankan aplikasi, otomasi, atau AI, kami pelajari dulu bagaimana tim Anda bekerja sehari-hari, di mana hambatan utamanya, dan bagian mana yang sudah berjalan baik.",
    pillarPrefix: "LANGKAH",
    pillars: [
      {
        number: "01",
        title: "Pahami Kondisi Bisnis",
        lead: "Lihat langsung apa yang terjadi di lapangan.",
        description:
          "Kami telusuri alur kerja harian, target usaha, dan titik yang paling banyak membuang waktu atau biaya.",
        focus: [
          "Cek alur kerja dan titik macet",
          "Ngobrol langsung dengan tim pelaksana",
          "Pilih perbaikan yang dampaknya paling terasa",
        ],
        icon: "search",
      },
      {
        number: "02",
        title: "Susun Rencana yang Pas",
        lead: "Pilih teknologi yang masuk akal, bukan ikut tren.",
        description:
          "Temuan di lapangan kami ubah jadi rencana kerja yang jelas: mana sistem lama yang dipertahankan, mana yang disambungkan, dan mana yang perlu dibangun baru.",
        focus: [
          "Rancangan sistem yang realistis",
          "Prioritas kerja bertahap",
          "Jadwal dan ruang lingkup transparan",
        ],
        icon: "drafting-compass",
      },
      {
        number: "03",
        title: "Bangun & Dampingi",
        lead: "Beres sampai benar-benar dipakai tim.",
        description:
          "Tim engineer kami mengerjakan aplikasinya, menyambungkan data, menguji dengan kasus nyata, lalu mendampingi saat mulai digunakan.",
        focus: [
          "Pengembangan aplikasi & integrasi",
          "AI terapan dengan kontrol manusia",
          "Panduan pakai dan pelatihan tim",
        ],
        icon: "wrench",
      },
    ],
  },
  services: {
    eyebrow: "Layanan Kami",
    headline: "Mulai dari kebutuhan bisnisnya, lalu pilih teknologi yang paling cocok.",
    sideNote:
      "Enam bidang kerja kami, mulai dari konsultasi proses kerja, AI, otomasi, pembuatan aplikasi, dashboard laporan, hingga server.",
    includedLabel: "Yang termasuk di layanan ini",
    discussCta: "Tanyakan layanan ini",
    categories: [
      {
        id: "consulting",
        title: "Konsultasi Bisnis & Teknologi",
        summary:
          "Bantu petakan masalah di operasional dan tentukan investasi teknologi mana yang benar-benar perlu dilakukan duluan.",
        services: [
          "Evaluasi proses kerja harian",
          "Konsultasi pemilihan software & vendor",
          "Rencana digitalisasi bertahap",
          "Perbaikan alur kerja antar divisi",
          "Perencanaan kebutuhan & arsitektur sistem",
        ],
        accentLabel: "Konsultasi",
        icon: "briefcase",
      },
      {
        id: "ai-systems",
        title: "AI & Sistem Cerdas",
        summary:
          "Alat AI praktis untuk bantu tim mencari info SOP, membaca dokumen invoice, atau membalas pertanyaan rutin pelanggan dengan pengawasan manusia.",
        services: [
          "Asisten AI untuk tim internal & CS",
          "Alur kerja bisnis berbantuan AI",
          "Pencarian dokumen & SOP internal",
          "Pembaca otomatis invoice & PO (OCR)",
          "Menambahkan fitur AI ke aplikasi lama",
        ],
        accentLabel: "AI Terapan",
        icon: "cpu",
      },
      {
        id: "process-automation",
        title: "Otomasi Alur Kerja",
        summary:
          "Kurangi pekerjaan salin-tempel antar aplikasi dengan mengotomatiskan persetujuan, pengingat, dan pengiriman laporan.",
        services: [
          "Otomasi alur kerja internal",
          "Koneksi API antar aplikasi",
          "Sinkronisasi data lintas platform",
          "Laporan penjualan & stok otomatis",
          "Otomasi pencatatan & follow-up prospek",
        ],
        accentLabel: "Otomasi",
        icon: "workflow",
      },
      {
        id: "software-engineering",
        title: "Pembuatan Software & Aplikasi",
        summary:
          "Aplikasi web dan sistem internal yang dirancang khusus mengikuti aturan main bisnis Anda.",
        services: [
          "Aplikasi web bisnis kustom",
          "Sistem operasional & ERP",
          "Portal order klien & distributor",
          "Platform manajemen internal",
          "Pembaruan aplikasi lama yang mulai lambat",
        ],
        accentLabel: "Pengembangan",
        icon: "code",
      },
      {
        id: "data-intelligence",
        title: "Dashboard & Analitik Data",
        summary:
          "Gabungkan catatan penjualan, stok, dan biaya yang tersebar supaya pemilik bisnis bisa melihat angka akurat dalam hitungan menit.",
        services: [
          "Dashboard omzet & profit",
          "Penggabungan data dari banyak aplikasi",
          "Ringkasan laporan harian otomatis",
          "Pemantauan performa cabang & produk",
          "Perapian data untuk bahan keputusan",
        ],
        accentLabel: "Analitik",
        icon: "bar-chart",
      },
      {
        id: "digital-infrastructure",
        title: "Server & Integrasi Sistem",
        summary:
          "Jaga server, database, dan koneksi antar aplikasi tetap stabil, aman, dan kuat menampung transaksi yang makin besar.",
        services: [
          "Pengaturan server cloud",
          "Perapian & optimasi database",
          "Integrasi ERP, kasir & marketplace",
          "Otomasi deploy dan backup data",
          "Pemantauan serta perawatan rutin",
        ],
        accentLabel: "Infrastruktur",
        icon: "server",
      },
    ],
  },
  solutions: {
    eyebrow: "Solusi Sesuai Kebutuhan",
    headline: "Disusun mengikuti masalah yang sedang Anda hadapi.",
    description:
      "Kami tidak memukul rata semua bisnis dengan satu paket yang sama. Setiap proyek disesuaikan dengan ukuran tim, aplikasi yang sudah berjalan, dan prioritas Anda.",
    potentialLabel: "Contoh Bentuk Solusi",
    calloutQuote:
      "Terkadang yang dibutuhkan memang sistem AI. Tapi sering kali cukup dengan merapikan alur kerja, membuat aplikasi sederhana, atau sekadar menyambungkan software yang sudah Anda bayar.",
    calloutCta: "Diskusikan Kondisi Anda",
    scenarios: [
      {
        id: "smarter-operations",
        title: "Pangkas Kerja Admin Berulang",
        context:
          "Saat tim habis waktu setiap minggu untuk input data manual, kirim follow-up, dan mengejar tanda tangan persetujuan.",
        solutions: [
          "Alur kerja otomatis",
          "Asisten AI internal",
          "Approval digital",
          "Sinkronisasi antar aplikasi",
        ],
        outcomeNote:
          "Kerjaan rutin berjalan otomatis, sementara keputusan penting tetap di tangan tim Anda.",
        icon: "workflow",
      },
      {
        id: "better-decisions",
        title: "Lihat Angka Bisnis Lebih Cepat",
        context:
          "Saat melihat omzet, biaya, atau sisa stok masih harus menunggu rekap Excel berhari-hari.",
        solutions: [
          "Dashboard bisnis real-time",
          "Laporan terpusat",
          "Analisa per cabang & produk",
          "Ringkasan harian otomatis",
        ],
        outcomeNote:
          "Menggantikan banyak file spreadsheet yang sering beda angka dengan satu layar laporan.",
        icon: "trending-up",
      },
      {
        id: "connected-systems",
        title: "Sambungkan Sistem yang Terpisah",
        context:
          "Saat tim sales, gudang, dan keuangan memakai aplikasi berbeda yang tidak saling bertukar data.",
        solutions: [
          "Integrasi API",
          "Aplikasi internal kustom",
          "Database terpusat",
          "Pembaruan sistem lama",
        ],
        outcomeNote:
          "Aplikasi yang sudah nyaman dipakai tetap jalan, bedanya sekarang datanya langsung nyambung.",
        icon: "link",
      },
      {
        id: "scalable-infrastructure",
        title: "Siapkan Sistem untuk Skala Lebih Besar",
        context:
          "Saat pesanan, cabang, atau jumlah pengguna makin banyak dan sistem lama mulai lambat.",
        solutions: [
          "Arsitektur cloud",
          "Optimasi database",
          "Otomasi deploy",
          "Monitoring & backup rutin",
        ],
        outcomeNote:
          "Menjaga operasional tetap lancar dan tenang saat volume transaksi meningkat.",
        icon: "cloud",
      },
    ],
  },
  process: {
    eyebrow: "Cara Kerja Kami",
    headline: "Lima tahap jelas dari obrolan pertama sampai sistem berjalan.",
    description:
      "Di setiap tahap selalu ada hasil nyata yang bisa Anda tinjau bersama, supaya tidak ada tebak-tebakan soal progres proyek.",
    outputLabel: "Hasil di Tahap Ini",
    stages: [
      {
        stage: "Tahap 01",
        number: "01",
        title: "Kenali Masalah",
        description:
          "Pertama, kita duduk bareng membahas cara kerja bisnis Anda, alat yang dipakai sekarang, dan bagian mana yang paling merepotkan.",
        outputs: [
          "Daftar kebutuhan bisnis",
          "Ringkasan hambatan utama",
          "Target hasil proyek",
        ],
        icon: "clipboard-list",
      },
      {
        stage: "Tahap 02",
        number: "02",
        title: "Analisa",
        description:
          "Selanjutnya, kami cek detail alur kerja, kondisi teknis yang ada, risiko, dan mana yang paling cepat terasa manfaatnya jika diperbaiki.",
        outputs: [
          "Peta alur kerja",
          "Cek kondisi teknis",
          "Urutan prioritas perbaikan",
        ],
        icon: "microscope",
      },
      {
        stage: "Tahap 03",
        number: "03",
        title: "Rancang Solusi",
        description:
          "Sebelum mulai coding, kami paparkan bentuk sistemnya, perkiraan jadwal, dan batas pekerjaan yang jelas.",
        outputs: [
          "Usulan solusi",
          "Rancangan sistem",
          "Jadwal pengerjaan",
          "Ruang lingkup & hasil kerja",
        ],
        icon: "map",
      },
      {
        stage: "Tahap 04",
        number: "04",
        title: "Bangun & Uji",
        description:
          "Tim kami membuat aplikasinya, menyetel otomasi, menyambungkan API, lalu mengujinya dengan skenario kerja nyata.",
        outputs: [
          "Aplikasi siap pakai",
          "Alur otomasi aktif",
          "Sistem terhubung",
          "Hasil uji coba",
        ],
        icon: "blocks",
      },
      {
        stage: "Tahap 05",
        number: "05",
        title: "Peluncuran & Dukungan",
        description:
          "Setelah sistem naik ke operasional, kami siapkan panduan, latih tim Anda, dan sepakati pola dukungan selanjutnya.",
        outputs: [
          "Sistem aktif berjalan",
          "Panduan pemakaian",
          "Pelatihan tim",
          "Skema support sesuai kesepakatan",
        ],
        icon: "rocket",
      },
    ],
  },
  security: {
    eyebrow: "Keamanan & Privasi",
    headline: "Sistem yang pintar tetap harus menjaga keamanan data.",
    description:
      "Aplikasi bisnis menyimpan angka penjualan, data pelanggan, dan dokumen penting. Karena itu kami atur batas akses dan keamanan sejak awal perancangan.",
    principles: [
      {
        title: "Privasi & Kerahasiaan Data",
        paragraphs: [
          "Kami hanya meminta dan memproses data yang memang dibutuhkan untuk mengerjakan proyek Anda.",
          "Hanya orang yang berwenang di proyek yang bisa mengakses data klien, sesuai kesepakatan kerahasiaan bersama.",
        ],
        icon: "lock",
      },
      {
        title: "Pembatasan Hak Akses",
        paragraphs: [
          "Di setiap sistem yang mendukung, kami atur hak akses sesuai jabatan (role-based access) dengan izin seminimal mungkin.",
          "Staf maupun sistem otomatis hanya mendapat akses ke data yang memang jadi tugasnya.",
        ],
        icon: "key-round",
      },
      {
        title: "Koneksi API yang Aman",
        paragraphs: [
          "Koneksi ke aplikasi pihak ketiga dibangun dengan jalur terenkripsi dan izin yang dibatasi.",
          "Kunci API dan kredensial sensitif tidak pernah disimpan di kode tampilan depan atau repositori terbuka.",
        ],
        icon: "plug-zap",
      },
      {
        title: "Keamanan Server",
        paragraphs: [
          "Server dan database disetel dengan batas akses yang ketat, proses deploy rapi, serta pemantauan sesuai kebutuhan proyek.",
        ],
        icon: "server-cog",
      },
      {
        title: "Pemakaian AI yang Terkontrol",
        paragraphs: [
          "Fitur AI kami lengkapi dengan batas akses data, pengecekan hasil, serta persetujuan manusia untuk keputusan penting.",
          "Kami tidak mengasumsikan data klien dipakai untuk melatih model AI publik. Aturan penyedia AI pihak ketiga selalu dibahas dan disetujui sebelum dipakai.",
        ],
        icon: "bot",
      },
      {
        title: "Pengecekan & Perawatan",
        paragraphs: [
          "Keamanan dan kestabilan kami periksa mulai dari tahap penulisan kode, pengujian, sampai masa pemakaian.",
        ],
        checklist: [
          "Validasi data masuk",
          "Pengecekan login & hak akses",
          "Pembaruan pustaka kode",
          "Catatan log & peringatan error",
          "Rencana backup & pemulihan",
          "Pemeriksaan celah keamanan dasar",
        ],
        icon: "shield",
      },
    ],
    sharedTitle: "Keamanan dijaga bersama.",
    sharedBody:
      "Keamanan sistem bergantung pada banyak hal: kualitas kode, server hosting, layanan pihak ketiga, kedisiplinan akun di sisi tim klien, serta pembagian tugas perawatan yang disepakati bersama.",
    transparencyLabel: "Batasan yang Jujur",
    transparencyBody:
      "Prinsip di atas adalah praktik kerja yang kami terapkan sesuai ruang lingkup, infrastruktur, dan kontrol yang disepakati di tiap proyek.",
  },
  whyAureon: {
    eyebrow: "Mengapa Aureon",
    headline: "Teknologi yang benar-benar membantu bisnis Anda bergerak lebih cepat.",
    differentiators: [
      {
        number: "01",
        title: "Masalah Bisnis Dulu, Baru Alatnya",
        description:
          "Kami selalu berangkat dari target dan keluhan di lapangan sebelum menyarankan software atau AI.",
        icon: "target",
      },
      {
        number: "02",
        title: "Bukan Cuma Dokumen Rencana",
        description:
          "Kami tidak berhenti di presentasi saran. Tim kami ikut membangun, menyambungkan, dan meluncurkan sistemnya.",
        icon: "compass",
      },
      {
        number: "03",
        title: "Menyesuaikan Cara Kerja Tim Anda",
        description:
          "Setiap bisnis punya kebiasaan dan skala berbeda. Sistem yang baik harus mempermudah tim, bukan memaksa mereka bekerja kaku.",
        icon: "layers",
      },
      {
        number: "04",
        title: "Nyaman Dipakai Jangka Panjang",
        description:
          "Kami merancang sistem yang rapi, mudah dirawat, dan siap dikembangkan ketika usaha Anda makin besar.",
        icon: "check-circle",
      },
    ],
  },
  faq: {
    eyebrow: "Tanya Jawab",
    headline: "Hal-hal yang biasa ditanyakan sebelum mulai.",
    description:
      "Jawaban singkat dan jujur soal siapa klien kami, sistem lama, keamanan data, estimasi biaya, dan dukungan lanjutan.",
    cardTitle: "Ada pertanyaan khusus soal kondisi bisnis Anda?",
    cardBody:
      "Ceritakan saja alat apa yang sedang dipakai dan apa yang terasa menghambat. Kami beri pandangan yang objektif.",
    cardCta: "Kirim pesan ke kami",
    items: [
      {
        question: "Jenis bisnis apa saja yang biasa bekerja sama dengan Aureon?",
        answer:
          "Kami membantu perusahaan maupun bisnis berkembang yang ingin merapikan operasional, mengurangi kerja manual, menyambungkan aplikasi, atau membuat sistem kustom. Polanya selalu menyesuaikan kebutuhan dan ruang lingkup proyek.",
      },
      {
        question: "Apakah Aureon cuma mengerjakan proyek AI?",
        answer:
          "Tidak. AI hanya salah satu pilihan. Kami juga mengerjakan konsultasi alur kerja, otomasi proses, pembuatan web app dan ERP, dashboard laporan, integrasi API, serta penataan server.",
      },
      {
        question: "Biasanya proyek dimulai dari mana?",
        answer:
          "Mulai dari obrolan santai tapi terarah soal bisnis Anda, apa yang terasa lambat, dan target yang ingin dicapai. Setelah itu baru kami sarankan apakah perlu konsultasi dulu, langsung bangun sistem, atau gabungan keduanya.",
      },
      {
        question: "Apakah aplikasi kami yang sekarang harus diganti semua?",
        answer:
          "Tidak harus. Selama secara teknis memungkinkan, kami lebih senang menyambungkan atau membenahi sistem yang sudah ada daripada menyuruh Anda ganti total dari nol.",
      },
      {
        question: "Bagaimana Aureon menjaga data bisnis yang sifatnya rahasia?",
        answer:
          "Aturan pengelolaan data kita sepakati di awal proyek. Kami batasi akses berdasarkan peran, pisahkan penyimpanan kredensial, dan cek bersama kebijakan layanan pihak ketiga yang digunakan.",
      },
      {
        question: "Berapa kisaran biaya pengerjaan proyek?",
        answer:
          "Biaya bergantung pada jenis masalah, jumlah integrasi, dan kompleksitas sistemnya. Kami pahami dulu kebutuhannya supaya bisa memberi rincian penawaran yang wajar dan transparan.",
      },
      {
        question: "Apakah ada dukungan setelah sistem selesai dipasang?",
        answer:
          "Ada. Perawatan rutin, pemantauan sistem, maupun penambahan fitur lanjutan bisa dibahas dan dimasukkan ke dalam kesepakatan kerja sama.",
      },
    ],
  },
  contact: {
    eyebrow: "Hubungi Kami",
    headline: "Mari buat kerja tim Anda jauh lebih ringan.",
    description:
      "Ceritakan apa yang sedang membuat operasional terasa lambat, apa yang ingin dirapikan, atau aplikasi apa yang ingin dibuat. Kami bantu cari langkah awalnya.",
    primaryCta: "Mulai Percakapan",
    secondaryCta: "Lihat Layanan Kami",
    directChannelLabel: "Email Langsung",
    nextStepsNote:
      "Setelah pesan masuk, kami pelajari singkat ceritanya, ajukan beberapa pertanyaan inti, lalu sarankan langkah berikutnya yang paling masuk akal.",
    panelTitle: "Ceritakan Kebutuhan Anda",
    panelSubtitle: "Ringkas saja sudah cukup. Semua kolom wajib diisi.",
    endpointReadyBadge: "Pengiriman Email Aktif",
    fallbackReadyBadge: "Siap Kirim via Email",
    labels: {
      name: "Nama lengkap",
      namePlaceholder: "Nama Anda",
      email: "Email kerja",
      emailPlaceholder: "nama@perusahaan.com",
      company: "Perusahaan / Bisnis",
      companyPlaceholder: "Nama perusahaan atau usaha Anda",
      interest: "Bagian apa yang ingin dibantu?",
      interestPlaceholder: "Pilih salah satu topik",
      challenge: "Cerita singkat soal yang ingin diperbaiki",
      challengePlaceholder:
        "Tulis saja proses apa yang sedang merepotkan, aplikasi yang dipakai sekarang, atau sistem yang ingin dibuat.",
    },
    interestAreas: [
      "Konsultasi Bisnis & Teknologi",
      "AI & Sistem Cerdas",
      "Otomasi Alur Kerja",
      "Pembuatan Software & Aplikasi",
      "Dashboard & Analitik Data",
      "Server & Integrasi Sistem",
      "Belum yakin, bantu kami cek alur kerja dulu",
    ],
    privacyHint:
      "Tidak perlu mencantumkan password atau data pribadi sensitif di pesan awal ini.",
    submitLabel: "Kirim Pesan",
    submittingLabel: "Mengirim...",
    openEmailBtn: "Buka di Aplikasi Email",
    copyBtn: "Salin Pesan",
    copiedBtn: "Tersalin",
    copyUnavailableBtn: "Gagal menyalin",
    errors: {
      name: "Mohon isi nama Anda.",
      email: "Mohon masukkan alamat email yang benar.",
      company: "Mohon isi nama perusahaan atau bisnis Anda.",
      interest: "Mohon pilih salah satu topik di atas.",
      challenge: "Mohon tulis cerita singkatnya (minimal 20 karakter).",
      reviewTitle: "Masih ada kolom yang perlu dilengkapi.",
      reviewMessage: "Periksa kolom yang ditandai di atas sebelum mengirim pesan.",
    },
    status: {
      fallbackTitle: "Pesan Anda siap dikirim lewat email.",
      fallbackMessage:
        "Pengiriman otomatis belum aktif di lingkungan ini, jadi pesan belum terkirim. Klik tombol di bawah untuk membuka email ke {email}, atau salin pesannya.",
      successTitle: "Pesan berhasil terkirim.",
      successMessage:
        "Terima kasih sudah menghubungi kami. Kami akan baca pesan Anda dan segera membalas ke email Anda.",
      errorTitle: "Pengiriman otomatis sedang terkendala.",
      errorMessage:
        "Layanan kirim sedang tidak merespons. Anda tetap bisa mengirim pesan langsung ke {email} atau menyalinnya di bawah.",
      summaryPrefix: {
        name: "Nama",
        email: "Email",
        company: "Perusahaan",
        interest: "Topik",
        challengeHeading: "Pesan:",
      },
    },
  },
  footer: {
    directInquiriesLabel: "Email Langsung",
    linkedinPlaceholder: "LinkedIn · Segera Hadir",
    instagramPlaceholder: "Instagram · Segera Hadir",
    navigationHeading: "Navigasi",
    capabilitiesHeading: "Solusi Populer",
    engagementHeading: "Kerja Sama",
    operatingModelLabel: "Pola Kerja",
    consultationHoursLabel: "Jadwal Diskusi",
    howWeWorkLabel: "Cara Kerja",
    faqLabel: "Tanya Jawab",
    startConversationLabel: "Mulai Percakapan",
    privacyLabel: "Kebijakan Privasi",
    termsLabel: "Ketentuan Layanan",
    rightsReserved: "Hak cipta dilindungi.",
    languageLabel: "Bahasa",
  },
};

export function getCopy(locale: Locale = "id"): LocalizedSiteCopy {
  return locale === "en" ? EN_COPY : ID_COPY;
}
