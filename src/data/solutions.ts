import type { Locale } from "@/data/i18n";

export interface SolutionComparisonRow {
  aspect: string;
  before: string;
  after: string;
}

export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface LocalizedSolutionContent {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  directAnswer: string;
  bestFor: string;
  modules: string[];
  comparison: SolutionComparisonRow[];
  faqs: SolutionFaq[];
  interestArea: string;
}

export interface ProgrammaticSolution {
  slug: string;
  en: LocalizedSolutionContent;
  id: LocalizedSolutionContent;
}

export const PROGRAMMATIC_SOLUTIONS: ProgrammaticSolution[] = [
  {
    slug: "ai-whatsapp-cs",
    id: {
      seoTitle: "Jasa Pembuatan AI WhatsApp CS & Sales 24/7 — Aureon Intelligence Group",
      seoDescription:
        "Bangun sistem CS & Sales AI WhatsApp 24/7 yang menjawab pelanggan otomatis, menyaring prospek, dan terhubung ke CRM bisnis Anda secara aman.",
      eyebrow: "AI Layanan Pelanggan & Penjualan",
      headline: "Sistem AI WhatsApp CS & Sales Otomatis 24/7",
      directAnswer:
        "Sistem AI WhatsApp CS & Sales dari Aureon Intelligence Group membantu bisnis merespons pertanyaan pelanggan secara instan 24/7, menjawab informasi produk/harga berdasarkan dokumen resmi perusahaan, menyaring prospek potensial, dan meneruskan kasus kompleks ke tim manusia dengan riwayat percakapan yang lengkap dan terkontrol.",
      bestFor:
        "Cocok untuk bisnis ritel, klinik, properti, distributor, pendidikan, dan perusahaan jasa dengan volume chat WhatsApp harian yang tinggi.",
      modules: [
        "Jawaban otomatis berbasis katalog, FAQ, dan SOP resmi perusahaan",
        "Kualifikasi prospek (lead scoring) dan pencatatan otomatis ke CRM atau spreadsheet",
        "Eskalasi mulus ke admin manusia untuk pertanyaan sensitif atau transaksi khusus",
        "Pengingat follow-up otomatis dan rekap performa harian untuk owner",
        "Pembatasan izin akses serta guardrails agar AI tidak mengarang informasi",
      ],
      comparison: [
        {
          aspect: "Kecepatan Balas",
          before: "Pelanggan menunggu berjam-jam di luar jam kerja atau saat admin sibuk",
          after: "Respons awal dalam hitungan detik sepanjang 24 jam setiap hari",
        },
        {
          aspect: "Konsistensi Jawaban",
          before: "Info harga, promo, atau syarat sering berbeda antar admin",
          after: "Mengacu pada basis pengetahuan resmi perusahaan yang mudah diperbarui",
        },
        {
          aspect: "Pencatatan Prospek",
          before: "Nomor calon pembeli tenggelam di riwayat chat tanpa follow-up",
          after: "Data prospek dan minat produk otomatis tersimpan rapi untuk ditindaklanjuti",
        },
      ],
      faqs: [
        {
          question: "Apakah AI WhatsApp bisa dihubungkan ke katalog atau CRM kami saat ini?",
          answer:
            "Ya. Kami merancang integrasi API agar asisten AI dapat membaca data stok, harga, atau mencatat prospek ke CRM, ERP, maupun Google Sheets yang sudah Anda gunakan.",
        },
        {
          question: "Bagaimana jika pelanggan menanyakan hal yang rumit atau komplain?",
          answer:
            "Sistem dirancang dengan batas eskalasi yang jelas. Pertanyaan sensitif, negosiasi khusus, atau komplain langsung diteruskan ke tim manusia disertai ringkasan percakapan.",
        },
        {
          question: "Apakah data percakapan klien digunakan untuk melatih model AI publik?",
          answer:
            "Kami tidak mengasumsikan data klien untuk pelatihan model publik. Kebijakan penyedia AI dan penyimpanan data ditinjau serta disepakati bersama sebelum implementasi.",
        },
      ],
      interestArea: "AI & Sistem Cerdas",
    },
    en: {
      seoTitle: "24/7 AI WhatsApp Customer & Sales Desk — Aureon Intelligence Group",
      seoDescription:
        "Implement a controlled 24/7 AI WhatsApp assistant that answers inquiries from approved company knowledge, qualifies leads, and syncs directly with your CRM.",
      eyebrow: "Customer & Revenue AI",
      headline: "24/7 AI WhatsApp Customer & Sales System",
      directAnswer:
        "Aureon Intelligence Group builds 24/7 AI WhatsApp customer and sales systems grounded in your approved catalogs, pricing, and SOPs. The system responds instantly to inquiries, qualifies prospects, logs leads into your CRM, and hands off sensitive conversations to human staff with full context.",
      bestFor:
        "Designed for retail, clinics, property, distribution, education, and service businesses managing high daily WhatsApp inquiry volume.",
      modules: [
        "Knowledge-grounded replies strictly tied to approved product & SOP documentation",
        "Automated lead qualification and structured sync to your CRM or database",
        "Human-in-the-loop escalation for complex negotiations or sensitive complaints",
        "Automated follow-up scheduling and daily inquiry summaries",
        "Permission boundaries and output validation guardrails",
      ],
      comparison: [
        {
          aspect: "Response Time",
          before: "Prospects wait hours outside business hours or during peak periods",
          after: "Immediate, accurate initial responses 24/7",
        },
        {
          aspect: "Answer Consistency",
          before: "Pricing and policy details vary depending on which agent replies",
          after: "Consistent answers backed by a centrally managed knowledge base",
        },
        {
          aspect: "Lead Capture",
          before: "Warm inquiries get buried inside chat threads without follow-up",
          after: "Every qualified lead is logged and tracked automatically",
        },
      ],
      faqs: [
        {
          question: "Can the WhatsApp AI integrate with our existing CRM or inventory?",
          answer:
            "Yes. Where technically supported, we connect the assistant via controlled APIs to your existing CRM, ERP, or internal databases.",
        },
        {
          question: "How are sensitive customer escalations handled?",
          answer:
            "Escalation rules route complex requests or complaints directly to human staff with a clean summary so customers never repeat themselves.",
        },
        {
          question: "Is our business chat data used to train external AI models?",
          answer:
            "Client data is never assumed to be used for model training. Third-party AI provider terms and data handling rules are reviewed and agreed upon per project.",
        },
      ],
      interestArea: "AI & Intelligent Systems",
    },
  },
  {
    slug: "sistem-inventory-gudang",
    id: {
      seoTitle: "Jasa Pembuatan Sistem Inventory & Stok Gudang Custom — Aureon Intelligence Group",
      seoDescription:
        "Bangun sistem inventory dan stok gudang real-time multi-cabang lengkap dengan notifikasi stok tipis, kartu stok otomatis, dan integrasi POS/pembukuan.",
      eyebrow: "Operasional & Gudang",
      headline: "Sistem Inventory & Manajemen Stok Gudang Real-Time",
      directAnswer:
        "Sistem Inventory & Gudang dari Aureon Intelligence Group menyatukan pencatatan barang masuk, keluar, mutasi antar cabang, dan stock opname secara real-time. Pemilik bisnis memperoleh visibilitas stok yang akurat, peringatan otomatis saat persediaan menipis, serta koneksi langsung ke kasir, pembelian, dan laporan keuangan.",
      bestFor:
        "Ideal untuk distributor, manufaktur, bisnis F&B multi-outlet, toko grosir, dan brand e-commerce yang sering mengalami selisih stok.",
      modules: [
        "Kartu stok real-time per gudang, cabang, batch, atau tanggal kedaluwarsa",
        "Notifikasi otomatis saat stok menyentuh batas minimum (reorder point)",
        "Alur permintaan pembelian (PO), penerimaan barang, dan mutasi antar cabang",
        "Dukungan barcode/QR untuk mempercepat proses stock opname",
        "Integrasi ke POS, marketplace, dan sistem akuntansi yang sudah berjalan",
      ],
      comparison: [
        {
          aspect: "Akurasi Stok",
          before: "Selisih antara catatan spreadsheet dan fisik gudang sering terjadi",
          after: "Setiap mutasi tercatat otomatis dengan jejak audit per pengguna",
        },
        {
          aspect: "Pencegahan Kehabisan Stok",
          before: "Baru sadar barang habis saat pelanggan sudah memesan",
          after: "Peringatan dini otomatis sebelum stok menyentuh batas aman",
        },
        {
          aspect: "Kontrol Multi-Cabang",
          before: "Harus menunggu laporan manual dari masing-masing admin cabang",
          after: "Owner dapat memantau seluruh gudang dalam satu layar real-time",
        },
      ],
      faqs: [
        {
          question: "Apakah sistem bisa menyesuaikan alur gudang kami yang unik?",
          answer:
            "Ya. Kami memetakan alur kerja operasional Anda terlebih dahulu — termasuk satuan bertingkat (dus/pcs), resep/BOM, atau approval khusus — sebelum membangun sistemnya.",
        },
        {
          question: "Bisakah terhubung dengan kasir (POS) atau marketplace yang sudah dipakai?",
          answer:
            "Bisa, selama platform tersebut menyediakan API atau jalur integrasi yang mendukung sinkronisasi pesanan dan pemotongan stok otomatis.",
        },
        {
          question: "Bagaimana kontrol akses antar staf gudang dan manajemen?",
          answer:
            "Setiap peran memiliki hak akses terpisah (role-based access control), misalnya staf gudang hanya mencatat mutasi tanpa melihat harga modal atau menghapus riwayat.",
        },
      ],
      interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
    },
    en: {
      seoTitle: "Custom Real-Time Inventory & Warehouse System — Aureon Intelligence Group",
      seoDescription:
        "Build a custom multi-branch inventory and warehouse platform with real-time stock tracking, low-stock alerts, audit trails, and POS/ERP integration.",
      eyebrow: "Operations & Supply Chain",
      headline: "Real-Time Inventory & Warehouse Management System",
      directAnswer:
        "Aureon Intelligence Group engineers custom inventory and warehouse systems that unify stock intake, fulfillment, inter-branch transfers, and stocktakes in real time. Owners gain accurate stock visibility, automated reorder alerts, and seamless integration with POS, purchasing, and accounting tools.",
      bestFor:
        "Built for distributors, manufacturers, multi-outlet retail/F&B operators, and growing e-commerce brands tired of stock discrepancies.",
      modules: [
        "Real-time stock ledger across warehouses, branches, batches, and expiry dates",
        "Automated low-stock alerts and structured purchase order workflows",
        "Inter-branch stock transfers with full approval and audit trails",
        "Barcode/QR scanning support for faster stocktakes",
        "API integration with existing POS, marketplace, and accounting systems",
      ],
      comparison: [
        {
          aspect: "Stock Accuracy",
          before: "Frequent mismatches between spreadsheet records and physical shelves",
          after: "Every stock movement logged automatically with user-level audit trails",
        },
        {
          aspect: "Stockout Prevention",
          before: "Teams discover items are out of stock only after orders arrive",
          after: "Automated reorder point alerts before inventory runs dry",
        },
        {
          aspect: "Multi-Branch Visibility",
          before: "Waiting on manual end-of-day updates from each branch manager",
          after: "Live consolidated visibility across every location in one view",
        },
      ],
      faqs: [
        {
          question: "Can the inventory system match our existing warehouse workflows?",
          answer:
            "Yes. We map your units of measure, bills of materials, approval rules, and transfer workflows before designing the architecture.",
        },
        {
          question: "Can it integrate with our existing POS or accounting software?",
          answer:
            "Where APIs or integration hooks are available, we connect your existing tools rather than forcing unnecessary replacements.",
        },
        {
          question: "How do you prevent unauthorized stock edits?",
          answer:
            "We apply role-based access control and immutable movement logs so every adjustment is attributable and reviewable.",
        },
      ],
      interestArea: "Software & Application Engineering",
    },
  },
  {
    slug: "ai-automation-social-media",
    id: {
      seoTitle: "AI Automation Social Media untuk Bisnis — Aureon Intelligence Group",
      seoDescription:
        "Bangun alur kerja AI automation social media untuk riset konten, penulisan draft sesuai karakter brand, persetujuan tim, dan penjadwalan publikasi rutin.",
      eyebrow: "Otomasi Pemasaran & Konten",
      headline: "AI Automation Social Media yang Konsisten & Terkontrol",
      directAnswer:
        "Alur kerja AI Automation Social Media dari Aureon Intelligence Group membantu tim pemasaran mereset topik relevan, menyusun draft naskah dan kalender konten sesuai gaya bahasa brand, mengelola persetujuan internal, hingga menjadwalkan publikasi rutin ke berbagai kanal tanpa kehilangan sentuhan manusia.",
      bestFor:
        "Cocok untuk bisnis yang ingin hadir konsisten di media sosial namun tim marketing terbatas atau kewalahan mengelola banyak kanal.",
      modules: [
        "Alur riset tren dan ide konten otomatis sesuai profil audiens bisnis",
        "Pembuatan draft caption, skrip video pendek, dan variasi format lintas kanal",
        "Tahap persetujuan (human approval) sebelum konten masuk antrean tayang",
        "Penjadwalan publikasi otomatis dan rekap performa konten berkala",
        "Penyimpanan panduan suara brand (brand voice) agar output tetap konsisten",
      ],
      comparison: [
        {
          aspect: "Konsistensi Publikasi",
          before: "Posting tersendat setiap kali tim sibuk mengurus operasional lain",
          after: "Kalender konten berjalan teratur sesuai jadwal yang telah disetujui",
        },
        {
          aspect: "Waktu Produksi",
          before: "Berjam-jam habis untuk riset awal, format ulang, dan input manual",
          after: "Tim fokus pada arahan kreatif dan kurasi akhir, bukan kerja administratif",
        },
        {
          aspect: "Kontrol Kualitas Brand",
          before: "Khawatir konten otomatis terasa generik atau salah konteks",
          after: "Menggunakan panduan brand internal + approval manusia sebelum terbit",
        },
      ],
      faqs: [
        {
          question: "Apakah semua postingan langsung tayang tanpa dicek tim kami?",
          answer:
            "Tidak harus. Kami selalu menyarankan tahap persetujuan manusia (human-in-the-loop) agar tim Anda dapat meninjau atau menyunting draft sebelum dijadwalkan tayang.",
        },
        {
          question: "Bisakah sistem menyesuaikan gaya bahasa khas bisnis kami?",
          answer:
            "Ya. Kami menyusun profil brand voice, daftar istilah yang dianjurkan, dan batasan pesan sehingga setiap draft terdengar konsisten dengan identitas perusahaan Anda.",
        },
        {
          question: "Platform apa saja yang bisa dihubungkan?",
          answer:
            "Integrasi disesuaikan dengan API resmi platform yang Anda gunakan serta alat kerja tim seperti Notion, Google Drive, Airtable, atau CMS internal.",
        },
      ],
      interestArea: "Otomasi Proses Bisnis",
    },
    en: {
      seoTitle: "AI Social Media Automation Workflow — Aureon Intelligence Group",
      seoDescription:
        "Build a brand-governed AI social media workflow covering topic research, structured drafting, team approval gates, and scheduled multi-channel publishing.",
      eyebrow: "Marketing & Content Automation",
      headline: "Brand-Governed AI Social Media Automation",
      directAnswer:
        "Aureon Intelligence Group designs AI social media automation pipelines that streamline topic research, brand-consistent drafting, human review approvals, and scheduled multi-channel publishing. Marketing teams maintain editorial quality while eliminating repetitive manual coordination.",
      bestFor:
        "Ideal for growing companies and lean marketing teams that need consistent multi-channel output without sacrificing brand voice.",
      modules: [
        "Automated topic monitoring and structured content brief generation",
        "Brand-voice-guided copy and short-form script drafting",
        "Mandatory human review and approval workflow before scheduling",
        "Cross-channel scheduling and automated engagement summary reports",
        "Centralized asset and content calendar sync (Notion, Drive, or custom CMS)",
      ],
      comparison: [
        {
          aspect: "Publishing Consistency",
          before: "Posting stalls whenever teams get pulled into urgent operational tasks",
          after: "Approved content queues publish consistently on schedule",
        },
        {
          aspect: "Production Overhead",
          before: "Hours spent reformatting drafts and manually copying posts across channels",
          after: "Teams focus on creative direction and editorial judgment",
        },
        {
          aspect: "Brand Governance",
          before: "Risk of generic AI phrasing hurting brand credibility",
          after: "Strict brand guidelines plus human sign-off before anything goes live",
        },
      ],
      faqs: [
        {
          question: "Does content publish automatically without human review?",
          answer:
            "We design clear approval checkpoints so your team reviews and signs off on content before scheduled publication.",
        },
        {
          question: "Can the workflow reflect our specific brand tone?",
          answer:
            "Yes. We encode your tone guidelines, terminology rules, and reference examples directly into the workflow.",
        },
        {
          question: "Which tools can it connect with?",
          answer:
            "We integrate via official platform APIs alongside your existing content workspace such as Notion, Google Workspace, or internal tools.",
        },
      ],
      interestArea: "Business Process Automation",
    },
  },
  {
    slug: "erp-operasional-custom",
    id: {
      seoTitle: "Jasa Pembuatan ERP Custom Perusahaan — Aureon Intelligence Group",
      seoDescription:
        "Bangun sistem ERP operasional kustom yang menyatukan pembelian, produksi, gudang, approval, dan keuangan mengikuti SOP nyata bisnis Anda.",
      eyebrow: "Sistem Inti Perusahaan",
      headline: "Sistem ERP Operasional Custom Sesuai SOP Bisnis Anda",
      directAnswer:
        "Sistem ERP Custom dari Aureon Intelligence Group dirancang khusus mengikuti alur kerja nyata perusahaan Anda — menyatukan pengadaan, produksi, gudang, penjualan, persetujuan manajemen, dan pelaporan keuangan dalam satu platform terpadu tanpa memaksa tim mengubah cara kerja yang sudah efektif.",
      bestFor:
        "Tepat untuk perusahaan berkembang yang sudah terlalu besar untuk spreadsheet, namun merasa ERP paket standar terlalu kaku atau mahal lisensinya.",
      modules: [
        "Modul pembelian (PR/PO), manajemen vendor, dan persetujuan berjenjang",
        "Kontrol produksi, penjadwalan kerja, dan pelacakan bahan baku",
        "Integrasi gudang, pengiriman, penagihan (invoice), dan piutang",
        "Hak akses berbasis jabatan (RBAC) dan jejak audit seluruh transaksi",
        "Arsitektur modular yang bisa dikembangkan bertahap sesuai pertumbuhan",
      ],
      comparison: [
        {
          aspect: "Kesesuaian Alur Kerja",
          before: "Tim terpaksa menyesuaikan diri dengan software kaku atau kembali ke Excel",
          after: "Sistem dibangun mengikuti SOP dan keunikan proses bisnis Anda",
        },
        {
          aspect: "Integrasi Antar Divisi",
          before: "Divisi sales, gudang, dan finance bekerja di file terpisah yang sering beda angka",
          after: "Satu sumber data tunggal yang langsung sinkron lintas departemen",
        },
        {
          aspect: "Skalabilitas Biaya",
          before: "Biaya lisensi per pengguna terus membengkak saat tim bertambah",
          after: "Kepemilikan sistem yang jelas dan pengembangan bertahap sesuai prioritas",
        },
      ],
      faqs: [
        {
          question: "Apakah ERP harus langsung dibangun seluruh modul sekaligus?",
          answer:
            "Tidak. Kami justru merekomendasikan implementasi bertahap — dimulai dari modul paling mendesak (misalnya pembelian & gudang) agar tim cepat beradaptasi dan nilai bisnis segera terasa.",
        },
        {
          question: "Bagaimana migrasi data dari Excel atau sistem lama?",
          answer:
            "Kami membantu pemetaan, pembersihan, dan migrasi data master secara terstruktur serta melakukan uji coba paralel sebelum operasional berpindah penuh.",
        },
        {
          question: "Apakah tersedia pelatihan tim dan dokumentasi?",
          answer:
            "Ya. Setiap implementasi mencakup dokumentasi penggunaan, sesi transfer pengetahuan untuk tim, dan opsi dukungan pemeliharaan sesuai kesepakatan.",
        },
      ],
      interestArea: "Rekayasa Perangkat Lunak & Aplikasi",
    },
    en: {
      seoTitle: "Custom Enterprise Operations ERP — Aureon Intelligence Group",
      seoDescription:
        "Develop a modular custom ERP uniting procurement, production, inventory, approvals, and finance around how your organization actually operates.",
      eyebrow: "Enterprise Systems",
      headline: "Custom Operations ERP Built Around Your Workflows",
      directAnswer:
        "Aureon Intelligence Group builds modular custom ERP platforms aligned with your actual operational processes — uniting procurement, production, inventory, multi-level approvals, invoicing, and reporting in one maintainable system without forcing rigid off-the-shelf workarounds.",
      bestFor:
        "Ideal for growing companies that have outgrown spreadsheets but find rigid off-the-shelf ERP suites costly or poorly matched to operations.",
      modules: [
        "Purchase requests, vendor workflows, and multi-tier management approvals",
        "Production tracking, job costing, and material consumption control",
        "Unified warehouse, fulfillment, invoicing, and receivables visibility",
        "Role-based access controls and full transaction audit history",
        "Phased modular architecture designed for long-term maintainability",
      ],
      comparison: [
        {
          aspect: "Workflow Fit",
          before: "Staff rely on spreadsheet workarounds around rigid generic software",
          after: "Software reflects your actual approvals, pricing, and operational SOPs",
        },
        {
          aspect: "Cross-Team Alignment",
          before: "Sales, operations, and finance reconcile conflicting manual files",
          after: "One unified operational source of truth across departments",
        },
        {
          aspect: "Long-Term Control",
          before: "Escalating per-seat license fees and inflexible vendor roadmaps",
          after: "Modular roadmap prioritized strictly around your business goals",
        },
      ],
      faqs: [
        {
          question: "Do we need to build every ERP module at once?",
          answer:
            "No. We recommend phased delivery starting with the highest-friction operational module so adoption stays smooth and measurable.",
        },
        {
          question: "How do you handle data migration from legacy systems or spreadsheets?",
          answer:
            "We map, validate, and test master data migration alongside your team prior to cutover.",
        },
        {
          question: "Is documentation and team onboarding included?",
          answer:
            "Yes. Every deployment includes operational documentation, knowledge transfer, and agreed post-launch support options.",
        },
      ],
      interestArea: "Software & Application Engineering",
    },
  },
  {
    slug: "dashboard-keuangan-bisnis",
    id: {
      seoTitle: "Dashboard Keuangan, Omzet & Profit Bisnis — Aureon Intelligence Group",
      seoDescription:
        "Ubah data penjualan, kasir, dan biaya operasional yang tersebar menjadi dashboard business intelligence harian yang jelas bagi pemilik bisnis.",
      eyebrow: "Kecerdasan Data & Analitik",
      headline: "Dashboard Keuangan, Omzet & Performa Bisnis Real-Time",
      directAnswer:
        "Dashboard Business Intelligence dari Aureon Intelligence Group menggabungkan data penjualan, biaya, piutang, dan performa antar cabang ke dalam satu tampilan eksekutif otomatis. Pemilik bisnis dapat memantau omzet, margin, dan arus kas kapan saja tanpa menunggu rekap manual bulanan.",
      bestFor:
        "Dirancang untuk business owner, direktur keuangan, dan manajer operasional yang mengelola banyak cabang, produk, atau kanal penjualan.",
      modules: [
        "Integrasi otomatis dari POS, marketplace, ERP, dan software akuntansi",
        "Pemantauan harian omzet, HPP, margin kotor, dan tren arus kas",
        "Perbandingan performa antar cabang, produk terlaris, dan tim sales",
        "Peringatan anomali biaya atau penurunan performa secara proaktif",
        "Pengiriman ringkasan laporan terjadwal otomatis ke pimpinan",
      ],
      comparison: [
        {
          aspect: "Kecepatan Laporan",
          before: "Menunggu minggu pertama bulan berikutnya untuk melihat laporan rapi",
          after: "Data operasional dan penjualan terbarui otomatis setiap hari",
        },
        {
          aspect: "Kejelasan Profitabilitas",
          before: "Omzet terlihat besar tetapi margin bersih per produk/cabang kabur",
          after: "Rincian kontribusi margin terlihat jelas untuk keputusan harga & biaya",
        },
        {
          aspect: "Beban Kerja Admin",
          before: "Tim finance menghabiskan berhari-hari menggabungkan file CSV",
          after: "Pipeline data menyatukan dan menormalisasi angka secara otomatis",
        },
      ],
      faqs: [
        {
          question: "Apakah kami harus mengganti software akuntansi atau kasir yang ada?",
          answer:
            "Tidak. Kami membangun jalur integrasi data dari sistem yang sudah Anda pakai agar tim tidak perlu mengubah kebiasaan input harian.",
        },
        {
          question: "Siapa saja yang boleh melihat angka keuangan di dashboard?",
          answer:
            "Hak akses diatur per peran — misalnya owner melihat laba bersih keseluruhan, sementara kepala cabang hanya melihat metrik operasional cabangnya.",
        },
        {
          question: "Bisakah laporan dikirim otomatis via email atau WhatsApp setiap pagi?",
          answer:
            "Ya. Kami dapat menambahkan ringkasan terjadwal otomatis sesuai metrik utama yang ingin Anda pantau setiap hari atau minggu.",
        },
      ],
      interestArea: "Kecerdasan Data & Analitik",
    },
    en: {
      seoTitle: "Executive Profit & Cashflow BI Dashboard — Aureon Intelligence Group",
      seoDescription:
        "Unify scattered POS, ERP, and accounting data into a real-time executive business intelligence dashboard for clear daily decision-making.",
      eyebrow: "Data Intelligence & Analytics",
      headline: "Executive Profit, Cashflow & Operations BI Dashboard",
      directAnswer:
        "Aureon Intelligence Group turns fragmented sales, POS, expense, and branch records into a unified business intelligence dashboard. Leadership gains dependable daily visibility into revenue, margins, and operational bottlenecks without waiting on manual month-end spreadsheet reconciliation.",
      bestFor:
        "Built for executives, business owners, and finance teams overseeing multiple branches, SKUs, or sales channels.",
      modules: [
        "Automated data pipelines from POS, e-commerce, ERP, and accounting platforms",
        "Live tracking of revenue, COGS, gross margin, and cashflow indicators",
        "Branch-by-branch, product, and sales team performance comparisons",
        "Proactive alerts for cost anomalies or margin drops",
        "Scheduled automated executive digests delivered to leadership",
      ],
      comparison: [
        {
          aspect: "Reporting Speed",
          before: "Waiting weeks after month-end for reconciled spreadsheets",
          after: "Consistent operational and financial metrics updated automatically",
        },
        {
          aspect: "Margin Clarity",
          before: "Top-line sales visible, but true profitability by branch remains unclear",
          after: "Clear visibility into margin drivers for smarter pricing and cost decisions",
        },
        {
          aspect: "Finance Team Effort",
          before: "Days spent merging CSV exports and checking formula errors",
          after: "Automated normalization frees teams for real financial analysis",
        },
      ],
      faqs: [
        {
          question: "Do we need to replace our current accounting or POS software?",
          answer:
            "No. We integrate directly with your existing platforms wherever supported so your team keeps working without disruption.",
        },
        {
          question: "Can we restrict financial views by role?",
          answer:
            "Yes. Role-based permissions ensure executives see full profitability while branch managers see only their scoped KPIs.",
        },
        {
          question: "Can automated summary digests be scheduled?",
          answer:
            "Yes. Scheduled daily or weekly summaries can be delivered automatically to authorized stakeholders.",
        },
      ],
      interestArea: "Data Intelligence & Analytics",
    },
  },
  {
    slug: "ai-dokumen-invoice",
    id: {
      seoTitle: "AI Pembaca Invoice, PO & Dokumen Bisnis (OCR AI) — Aureon Intelligence Group",
      seoDescription:
        "Otomatiskan pembacaan PDF invoice, faktur pajak, PO, dan kontrak ke sistem akuntansi atau ERP Anda dengan validasi otomatis tanpa ketik manual.",
      eyebrow: "Kecerdasan Dokumen (Document AI)",
      headline: "AI Pembaca Invoice, Purchase Order & Dokumen Bisnis",
      directAnswer:
        "Sistem Document Intelligence dari Aureon Intelligence Group mengekstrak data penting dari PDF invoice, faktur, surat jalan, purchase order, dan kontrak secara otomatis lalu memvalidasi kesesuaian angkanya sebelum masuk ke sistem akuntansi atau ERP Anda — memangkas waktu input manual dan human error.",
      bestFor:
        "Sangat bermanfaat bagi tim finance, pengadaan, logistik, dan perusahaan dengan ratusan hingga ribuan dokumen transaksi per bulan.",
      modules: [
        "Ekstraksi otomatis nomor invoice, vendor, item, pajak, dan total nominal",
        "Pencocokan otomatis (3-way matching) antara PO, surat jalan, dan invoice",
        "Antarmuka verifikasi cepat untuk meninjau dokumen dengan tingkat keyakinan rendah",
        "Ekspor langsung ke ERP, software akuntansi, atau database internal",
        "Arsip dokumen terindeks yang mudah dicari kembali saat audit",
      ],
      comparison: [
        {
          aspect: "Input Data Transaksi",
          before: "Staf mengetik ulang baris demi baris dari puluhan PDF setiap hari",
          after: "Ekstraksi terstruktur dalam hitungan detik dengan cek validasi otomatis",
        },
        {
          aspect: "Risiko Salah Ketik",
          before: "Kesalahan angka nominal atau nomor PO memicu selisih pembayaran",
          after: "Validasi silang otomatis menandai ketidaksesuaian sebelum disetujui",
        },
        {
          aspect: "Pencarian Arsip",
          before: "Dokumen tersebar di email, WhatsApp, dan folder komputer berbeda",
          after: "Tersimpan terpusat dan langsung bisa dicari berdasarkan vendor/nomor",
        },
      ],
      faqs: [
        {
          question: "Apakah tetap akurat jika format invoice setiap vendor berbeda-beda?",
          answer:
            "Ya. Pendekatan AI modern mampu membaca tata letak dokumen yang beragam, dan setiap dokumen yang ragu-ragu otomatis ditandai untuk verifikasi cepat oleh staf Anda.",
        },
        {
          question: "Apakah hasil pembacaan langsung masuk tanpa dicek?",
          answer:
            "Anda dapat memilih alur verifikasi manusia (human review) sebelum data diposting final ke sistem akuntansi atau ERP agar akurasi tetap terjaga.",
        },
        {
          question: "Bagaimana kerahasiaan dokumen keuangan dan kontrak kami dijaga?",
          answer:
            "Akses dibatasi berdasarkan peran, pemrosesan mengikuti ruang lingkup proyek yang disepakati, dan kebijakan penyedia AI ditinjau bersama sebelum digunakan.",
        },
      ],
      interestArea: "AI & Sistem Cerdas",
    },
    en: {
      seoTitle: "Automated Invoice, PO & Document AI Reader — Aureon Intelligence Group",
      seoDescription:
        "Automate extraction and validation of PDF invoices, purchase orders, receipts, and contracts directly into your ERP or accounting platform.",
      eyebrow: "Document Intelligence",
      headline: "AI Invoice, PO & Business Document Processing",
      directAnswer:
        "Aureon Intelligence Group builds document intelligence pipelines that extract structured line items from PDF invoices, purchase orders, delivery notes, and contracts, cross-check figures automatically, and route validated records into your ERP or accounting system with minimal manual typing.",
      bestFor:
        "Built for finance, procurement, logistics, and operations teams processing high monthly volumes of vendor documents.",
      modules: [
        "Structured extraction of vendor details, line items, taxes, and totals",
        "Automated cross-checking (PO vs. delivery receipt vs. invoice matching)",
        "Fast human-review queue for flagged exceptions or low-confidence scans",
        "Direct API integration into ERP, accounting tools, or internal databases",
        "Searchable centralized document archive for rapid audit retrieval",
      ],
      comparison: [
        {
          aspect: "Data Entry Time",
          before: "Staff manually re-type line items from PDFs and scans every day",
          after: "Structured extraction completed in seconds with automated validation",
        },
        {
          aspect: "Error Prevention",
          before: "Manual typos cause billing discrepancies and delayed reconciliations",
          after: "Cross-check rules flag mismatches before payment approval",
        },
        {
          aspect: "Audit Readiness",
          before: "Documents scattered across email attachments and local folders",
          after: "Centralized, searchable records linked directly to transactions",
        },
      ],
      faqs: [
        {
          question: "Does it work across different vendor invoice layouts?",
          answer:
            "Yes. Modern document intelligence handles diverse vendor templates and flags edge cases for quick human verification.",
        },
        {
          question: "Can our finance team review extracted figures before posting?",
          answer:
            "Yes. We build clean human-in-the-loop approval queues so your team retains final control before ledger posting.",
        },
        {
          question: "How is sensitive financial document privacy protected?",
          answer:
            "Access is role-restricted, credentials are isolated, and third-party AI processing terms are explicitly reviewed and agreed upon per project.",
        },
      ],
      interestArea: "AI & Intelligent Systems",
    },
  },
];

export function getSolutionBySlug(slug: string): ProgrammaticSolution | undefined {
  return PROGRAMMATIC_SOLUTIONS.find((s) => s.slug === slug);
}

export function getLocalizedSolution(
  solution: ProgrammaticSolution,
  locale: Locale
): LocalizedSolutionContent {
  return locale === "id" ? solution.id : solution.en;
}
