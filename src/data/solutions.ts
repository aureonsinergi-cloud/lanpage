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
      seoTitle: "Jasa Pembuatan AI WhatsApp CS & Sales 24/7 | Aureon Intelligence Group",
      seoDescription:
        "Buat sistem CS dan sales AI WhatsApp 24/7 yang membalas pelanggan cepat berdasarkan info resmi bisnis Anda, mencatat prospek, dan meneruskan kasus rumit ke admin.",
      eyebrow: "AI WhatsApp CS & Sales",
      headline: "Sistem AI WhatsApp CS & Sales 24/7",
      directAnswer:
        "Aureon Intelligence Group membuat sistem AI WhatsApp CS dan sales yang membalas chat pelanggan dalam hitungan detik sepanjang 24 jam. Jawabannya mengikuti katalog, harga, dan aturan resmi bisnis Anda, mencatat calon pembeli ke CRM atau spreadsheet, dan langsung mengoper percakapan rumit ke admin manusia.",
      bestFor:
        "Cocok untuk toko ritel, klinik, properti, distributor, lembaga kursus, dan bisnis jasa yang chat WhatsApp-nya ramai setiap hari.",
      modules: [
        "Balasan otomatis yang selalu mengacu pada katalog, harga, dan SOP resmi Anda",
        "Penyaringan calon pembeli dan pencatatan otomatis ke CRM atau Google Sheets",
        "Oper chat otomatis ke admin manusia saat ada komplain atau negosiasi khusus",
        "Pengingat follow-up otomatis dan ringkasan chat harian untuk pemilik bisnis",
        "Batas aturan yang ketat supaya AI tidak mengarang jawaban di luar data resmi",
      ],
      comparison: [
        {
          aspect: "Kecepatan Balas",
          before: "Pelanggan menunggu berjam-jam di malam hari atau saat admin sedang sibuk",
          after: "Balasan awal masuk dalam hitungan detik selama 24 jam penuh",
        },
        {
          aspect: "Kesamaan Info",
          before: "Info harga, promo, atau syarat sering beda antara admin satu dan lainnya",
          after: "Semua jawaban mengacu ke satu sumber data resmi yang mudah diubah",
        },
        {
          aspect: "Data Prospek",
          before: "Nomor calon pembeli tertimbun di riwayat chat dan lupa di-follow-up",
          after: "Nama, kebutuhan, dan kontak prospek langsung tercatat rapi",
        },
      ],
      faqs: [
        {
          question: "Bisa disambungkan ke katalog stok atau CRM yang sudah kami pakai?",
          answer:
            "Bisa. Kami hubungkan lewat API agar asisten AI bisa mengecek informasi produk atau menyimpan data prospek langsung ke CRM, ERP, atau Google Sheets Anda.",
        },
        {
          question: "Kalau pelanggan komplain atau tanya hal yang rumit bagaimana?",
          answer:
            "Sistem langsung meneruskan chat ke admin manusia beserta ringkasan percakapannya, jadi pelanggan tidak perlu menjelaskan ulang dari awal.",
        },
        {
          question: "Apakah isi chat pelanggan kami dipakai untuk melatih AI publik?",
          answer:
            "Tidak diasumsikan demikian. Aturan penyimpanan data dan kebijakan penyedia AI selalu kita cek dan sepakati dulu sebelum sistem diaktifkan.",
        },
      ],
      interestArea: "AI & Sistem Cerdas",
    },
    en: {
      seoTitle: "24/7 AI WhatsApp Customer & Sales Desk | Aureon Intelligence Group",
      seoDescription:
        "Build a 24/7 AI WhatsApp assistant that answers customer questions from your official catalog, logs leads into your CRM, and hands off tough cases to staff.",
      eyebrow: "AI WhatsApp CS",
      headline: "24/7 AI WhatsApp Customer & Sales System",
      directAnswer:
        "Aureon Intelligence Group builds 24/7 AI WhatsApp assistants grounded in your official catalog, pricing, and policies. The system answers routine questions in seconds, logs qualified leads into your CRM or spreadsheet, and hands sensitive conversations to human staff with full context.",
      bestFor:
        "Built for retail, clinics, real estate, distributors, education, and service businesses handling heavy daily WhatsApp traffic.",
      modules: [
        "Replies grounded strictly in your approved catalog, pricing, and SOP files",
        "Lead capture and automatic logging into your CRM or Google Sheets",
        "Smooth handoff to human agents for complaints or custom quotes",
        "Automated follow-up reminders and daily chat summaries for managers",
        "Clear response boundaries so the assistant does not invent facts",
      ],
      comparison: [
        {
          aspect: "Reply Speed",
          before: "Customers wait hours after closing time or during busy spikes",
          after: "Accurate first replies go out in seconds, day and night",
        },
        {
          aspect: "Consistent Answers",
          before: "Pricing and policy answers vary depending on who is on shift",
          after: "Every reply draws from one centrally updated company source",
        },
        {
          aspect: "Lead Tracking",
          before: "Warm prospects get buried inside chat threads and forgotten",
          after: "Qualified contacts and requests are logged automatically",
        },
      ],
      faqs: [
        {
          question: "Can it connect to our existing catalog or CRM?",
          answer:
            "Yes. Where your tools support APIs, we connect the assistant so it can check product info and save leads directly.",
        },
        {
          question: "What happens when a customer has a complaint or complex request?",
          answer:
            "The conversation routes straight to your staff along with a short summary so customers do not have to repeat themselves.",
        },
        {
          question: "Will our chat logs be used to train external AI models?",
          answer:
            "We never assume client data can be used for model training. Data handling and provider terms are reviewed and agreed on before launch.",
        },
      ],
      interestArea: "AI & Intelligent Systems",
    },
  },
  {
    slug: "sistem-inventory-gudang",
    id: {
      seoTitle: "Jasa Pembuatan Sistem Inventory & Stok Gudang | Aureon Intelligence Group",
      seoDescription:
        "Buat sistem inventory dan stok gudang real-time multi-cabang lengkap dengan peringatan stok tipis, kartu stok otomatis, dan koneksi ke kasir.",
      eyebrow: "Inventory & Stok Gudang",
      headline: "Sistem Inventory & Stok Gudang Real-Time",
      directAnswer:
        "Aureon Intelligence Group membangun sistem inventory dan gudang yang mencatat barang masuk, keluar, pindah cabang, dan stock opname secara real-time. Pemilik bisnis bisa melihat sisa stok yang akurat kapan saja, menerima peringatan saat barang menipis, dan menyambungkannya ke kasir serta pembukuan.",
      bestFor:
        "Pas untuk distributor, pabrik, bisnis F&B banyak cabang, toko grosir, dan toko online yang sering pusing karena stok selisih.",
      modules: [
        "Kartu stok langsung per gudang, cabang, nomor batch, atau tanggal kedaluwarsa",
        "Peringatan otomatis saat stok menyentuh batas minimum belanja ulang",
        "Alur pengajuan beli (PO), terima barang, dan pindah stok antar cabang",
        "Dukungan scan barcode atau QR supaya stock opname jauh lebih cepat",
        "Koneksi ke kasir (POS), marketplace, dan software pembukuan yang sudah ada",
      ],
      comparison: [
        {
          aspect: "Ketepatan Stok",
          before: "Catatan di Excel sering berbeda dengan jumlah barang di rak gudang",
          after: "Setiap barang masuk dan keluar langsung tercatat dengan nama petugasnya",
        },
        {
          aspect: "Cegah Barang Kosong",
          before: "Baru sadar barang habis ketika pembeli sudah terlanjur pesan",
          after: "Notifikasi muncul otomatis sebelum stok menyentuh batas aman",
        },
        {
          aspect: "Pantau Banyak Cabang",
          before: "Harus menunggu laporan manual dari admin di masing-masing cabang",
          after: "Semua gudang dan cabang terlihat langsung dari satu layar",
        },
      ],
      faqs: [
        {
          question: "Bisa mengikuti aturan gudang kami seperti satuan dus/pcs atau resep bahan?",
          answer:
            "Bisa. Sebelum mulai membuat sistem, kami pelajari dulu aturan satuan, komposisi bahan, dan alur persetujuan di gudang Anda.",
        },
        {
          question: "Apakah bisa disambungkan dengan kasir atau toko online kami?",
          answer:
            "Bisa, selama platform kasir atau marketplace yang dipakai menyediakan jalur API untuk sinkronisasi pesanan dan potongan stok.",
        },
        {
          question: "Bagaimana membatasi akses staf gudang agar data aman?",
          answer:
            "Akses dibagi sesuai jabatan. Misalnya staf gudang hanya bisa mencatat keluar-masuk barang tanpa melihat harga modal atau menghapus riwayat lama.",
        },
      ],
      interestArea: "Pembuatan Software & Aplikasi",
    },
    en: {
      seoTitle: "Custom Inventory & Warehouse System | Aureon Intelligence Group",
      seoDescription:
        "Build a live multi-branch inventory and warehouse app with low-stock alerts, clean stock ledgers, barcode support, and POS or accounting sync.",
      eyebrow: "Inventory & Warehouse",
      headline: "Live Inventory & Warehouse Management System",
      directAnswer:
        "Aureon Intelligence Group builds custom inventory systems that track incoming stock, sales, branch transfers, and stocktakes in real time. Owners get accurate counts across every location, early low-stock alerts, and direct links to POS, purchasing, and bookkeeping tools.",
      bestFor:
        "Made for distributors, manufacturers, multi-outlet F&B or retail operators, and e-commerce brands tired of stock discrepancies.",
      modules: [
        "Live stock ledger by warehouse, branch, batch, or expiry date",
        "Low-stock alerts tied to reorder thresholds and purchase orders",
        "Inter-branch transfer requests with clear approval and audit logs",
        "Barcode and QR scanning support for faster stocktakes",
        "API connections to existing POS, marketplace, and accounting tools",
      ],
      comparison: [
        {
          aspect: "Stock Accuracy",
          before: "Spreadsheets rarely match what is physically sitting on shelves",
          after: "Every movement updates automatically with user-level history",
        },
        {
          aspect: "Avoiding Stockouts",
          before: "Teams notice items are gone only after a customer orders",
          after: "Alerts trigger automatically before inventory drops too low",
        },
        {
          aspect: "Multi-Branch Control",
          before: "Waiting on manual end-of-day updates from each outlet",
          after: "One live screen showing stock across every warehouse",
        },
      ],
      faqs: [
        {
          question: "Can it handle box-to-unit conversions or recipe deductions?",
          answer:
            "Yes. We map your units of measure, bills of materials, and approval steps before writing any code.",
        },
        {
          question: "Can it sync with our existing POS or accounting software?",
          answer:
            "Where APIs are available, we connect your existing platforms instead of forcing you to replace them.",
        },
        {
          question: "How do you stop unauthorized stock edits?",
          answer:
            "We set role-based access and keep permanent movement logs so every adjustment shows who made it and when.",
        },
      ],
      interestArea: "Software & Application Engineering",
    },
  },
  {
    slug: "ai-automation-social-media",
    id: {
      seoTitle: "AI Automation Social Media untuk Bisnis | Aureon Intelligence Group",
      seoDescription:
        "Bangun alur kerja AI automation social media untuk mencari ide konten, membuat draft sesuai gaya brand, pengecekan tim, hingga jadwal posting rutin.",
      eyebrow: "AI Social Media",
      headline: "AI Automation Social Media yang Tetap Sesuai Gaya Brand",
      directAnswer:
        "Aureon Intelligence Group membangun alur kerja AI automation social media yang membantu tim mencari ide topik, menyiapkan draft caption dan kalender konten sesuai gaya bicara bisnis Anda, menyediakan tahap pengecekan tim, lalu menjadwalkan tayang rutin tanpa harus repot mengurus semuanya secara manual.",
      bestFor:
        "Pas untuk bisnis yang ingin media sosialnya aktif teratur, sementara tim marketing masih kecil atau merangkap banyak tugas.",
      modules: [
        "Pencarian ide dan topik rutin yang relevan dengan target pasar Anda",
        "Penulisan draft caption dan skrip video pendek mengikuti gaya bahasa brand",
        "Tahap cek dan persetujuan tim sebelum konten masuk jadwal tayang",
        "Penjadwalan posting otomatis dan ringkasan performa konten berkala",
        "Terhubung dengan ruang kerja tim seperti Notion, Google Drive, atau spreadsheet",
      ],
      comparison: [
        {
          aspect: "Rutinitas Posting",
          before: "Akun langsung sepi setiap kali tim sedang sibuk mengurus hal lain",
          after: "Konten yang sudah disetujui tetap tayang teratur sesuai jadwal",
        },
        {
          aspect: "Waktu Kerja Tim",
          before: "Habis berjam-jam untuk riset dasar, format ulang, dan unggah manual",
          after: "Tim fokus pada ide utama dan kurasi akhir, bukan kerja teknis berulang",
        },
        {
          aspect: "Gaya Bahasa Brand",
          before: "Khawatir konten AI terasa kaku atau tidak cocok dengan karakter usaha",
          after: "Mengikuti panduan bahasa brand Anda dan selalu lewat cek tim dulu",
        },
      ],
      faqs: [
        {
          question: "Apakah kontennya langsung ter-posting tanpa dicek dulu?",
          answer:
            "Tidak. Kami selalu pasang tahap persetujuan tim supaya Anda bisa baca dan edit dulu sebelum dijadwalkan tayang.",
        },
        {
          question: "Bisakah hasil tulisannya mengikuti gaya bahasa bisnis kami?",
          answer:
            "Bisa. Kami masukkan contoh tulisan asli, istilah yang biasa dipakai, dan hal-hal yang harus dihindari agar nadanya tetap natural.",
        },
        {
          question: "Bisa terhubung dengan alat kerja apa saja?",
          answer:
            "Mengikuti API resmi kanal media sosial Anda dan bisa disambungkan ke Notion, Google Drive, Airtable, atau CMS internal.",
        },
      ],
      interestArea: "Otomasi Alur Kerja",
    },
    en: {
      seoTitle: "AI Social Media Automation Workflow | Aureon Intelligence Group",
      seoDescription:
        "Set up an AI social media workflow that handles topic ideas, brand-matched drafts, team approval checks, and scheduled posting.",
      eyebrow: "Social Media AI",
      headline: "Brand-Guided AI Social Media Automation",
      directAnswer:
        "Aureon Intelligence Group builds AI social media workflows that gather relevant topic ideas, draft captions in your brand voice, route posts for team approval, and schedule consistent publishing across channels without losing human oversight.",
      bestFor:
        "Great for lean marketing teams and business owners who want steady social presence without spending hours on repetitive posting tasks.",
      modules: [
        "Regular topic suggestions matched to your audience and offers",
        "Draft captions and short-video scripts written in your brand voice",
        "Built-in human review step before anything is queued to publish",
        "Scheduled cross-channel posting and simple performance recaps",
        "Direct sync with Notion, Google Drive, Airtable, or internal tools",
      ],
      comparison: [
        {
          aspect: "Posting Consistency",
          before: "Channels go quiet whenever the team gets busy with client work",
          after: "Approved content publishes steadily on schedule",
        },
        {
          aspect: "Team Time",
          before: "Hours lost each week to basic prep, reformatting, and manual uploads",
          after: "Staff spend time on creative direction and final edits",
        },
        {
          aspect: "Brand Tone",
          before: "Worry that automated posts will sound generic or off-brand",
          after: "Guided by your real writing examples and signed off by your team",
        },
      ],
      faqs: [
        {
          question: "Does it post live without anyone checking?",
          answer:
            "No. We build an approval step so your team reviews and signs off before anything goes live.",
        },
        {
          question: "Can the drafts match how our company actually speaks?",
          answer:
            "Yes. We configure tone rules, real writing samples, and phrasing limits so drafts sound like your team.",
        },
        {
          question: "Which workspace tools can it plug into?",
          answer:
            "We integrate via official platform APIs alongside Notion, Google Workspace, Airtable, or custom internal tools.",
        },
      ],
      interestArea: "Business Process Automation",
    },
  },
  {
    slug: "erp-operasional-custom",
    id: {
      seoTitle: "Jasa Pembuatan ERP Custom Perusahaan | Aureon Intelligence Group",
      seoDescription:
        "Bangun sistem ERP kustom yang menyatukan pembelian, produksi, gudang, persetujuan atasan, dan keuangan sesuai SOP nyata perusahaan Anda.",
      eyebrow: "ERP Operasional Custom",
      headline: "Sistem ERP Custom Sesuai Alur Kerja Bisnis Anda",
      directAnswer:
        "Aureon Intelligence Group membangun sistem ERP kustom yang mengikuti alur kerja nyata perusahaan Anda. Pembelian, produksi, gudang, penjualan, persetujuan manajemen, dan laporan keuangan menyatu di satu aplikasi tanpa memaksa tim mengubah cara kerja yang sudah efektif.",
      bestFor:
        "Cocok untuk perusahaan berkembang yang sudah kewalahan memakai Excel, namun merasa ERP paket standar terlalu kaku atau mahal biaya per akunnya.",
      modules: [
        "Pengajuan belanja (PR/PO), data supplier, dan persetujuan berjenjang",
        "Pemantauan produksi, jadwal kerja, dan pemakaian bahan baku",
        "Koneksi gudang, pengiriman, tagihan (invoice), dan pantauan piutang",
        "Hak akses sesuai jabatan dan riwayat lengkap setiap perubahan data",
        "Dibangun bertahap per modul sesuai bagian yang paling mendesak",
      ],
      comparison: [
        {
          aspect: "Kecocokan Alur Kerja",
          before: "Tim terpaksa akali software kaku atau akhirnya balik lagi ke Excel",
          after: "Menu dan alur aplikasi mengikuti SOP nyata di perusahaan Anda",
        },
        {
          aspect: "Komunikasi Antar Divisi",
          before: "Sales, gudang, dan finance pegang file sendiri-sendiri yang sering beda angka",
          after: "Semua divisi melihat satu data yang sama dan langsung terbarui",
        },
        {
          aspect: "Kontrol Biaya Jangka Panjang",
          before: "Biaya langganan per pengguna terus naik setiap kali tambah karyawan",
          after: "Sistem dimiliki perusahaan dan bisa ditambah fiturnya sesuai prioritas",
        },
      ],
      faqs: [
        {
          question: "Haruskah semua modul ERP langsung dibuat sekaligus?",
          answer:
            "Tidak. Justru lebih aman dimulai bertahap dari bagian yang paling mendesak, misalnya pembelian dan gudang dulu, agar tim mudah beradaptasi.",
        },
        {
          question: "Bagaimana memindahkan data lama dari Excel ke sistem baru?",
          answer:
            "Kami bantu rapikan, cek ulang, dan pindahkan data master Anda, lalu jalankan uji coba berdampingan sebelum berpindah penuh.",
        },
        {
          question: "Apakah tim kami akan dilatih cara pakainya?",
          answer:
            "Ya. Setiap proyek sudah termasuk panduan tertulis, sesi pelatihan tim, dan opsi dukungan perawatan setelah sistem jalan.",
        },
      ],
      interestArea: "Pembuatan Software & Aplikasi",
    },
    en: {
      seoTitle: "Custom Operations ERP Development | Aureon Intelligence Group",
      seoDescription:
        "Build a modular custom ERP uniting purchasing, production, warehouse, approvals, and finance around how your business actually operates.",
      eyebrow: "Custom ERP",
      headline: "Custom Operations ERP Built Around Your Workflows",
      directAnswer:
        "Aureon Intelligence Group builds modular custom ERP software matched to how your company works. Purchasing, production, warehouse stock, approvals, invoicing, and reporting live in one maintainable system without forcing rigid off-the-shelf workarounds.",
      bestFor:
        "Ideal for growing companies that have outgrown spreadsheets but find packaged ERP software too rigid or expensive per seat.",
      modules: [
        "Purchase requests, vendor tracking, and multi-step manager approvals",
        "Production tracking, job costs, and raw material usage",
        "Connected warehouse, shipping, invoicing, and receivables",
        "Role-based permissions and full transaction history",
        "Modular rollout so you launch the highest-priority piece first",
      ],
      comparison: [
        {
          aspect: "Workflow Fit",
          before: "Staff work around rigid software in side spreadsheets",
          after: "Screens and rules match your real approvals and pricing",
        },
        {
          aspect: "Team Alignment",
          before: "Sales, warehouse, and finance reconcile separate files every week",
          after: "Every department works from the same live numbers",
        },
        {
          aspect: "Long-Term Cost",
          before: "Per-user license fees grow every time you hire",
          after: "You own the roadmap and expand modules on your schedule",
        },
      ],
      faqs: [
        {
          question: "Do we need to build every module at once?",
          answer:
            "No. Launching in phases, starting with your biggest bottleneck, keeps adoption smooth and risk low.",
        },
        {
          question: "How do you move data out of our current spreadsheets?",
          answer:
            "We clean, map, and test your master data migration with your team before switching over.",
        },
        {
          question: "Do you provide training and documentation?",
          answer:
            "Yes. Every rollout includes practical documentation, team onboarding, and optional ongoing support.",
        },
      ],
      interestArea: "Software & Application Engineering",
    },
  },
  {
    slug: "dashboard-keuangan-bisnis",
    id: {
      seoTitle: "Dashboard Keuangan, Omzet & Profit Bisnis | Aureon Intelligence Group",
      seoDescription:
        "Ubah catatan kasir, marketplace, dan biaya operasional yang terpisah menjadi dashboard laporan harian yang mudah dibaca pemilik bisnis.",
      eyebrow: "Dashboard Keuangan",
      headline: "Dashboard Omzet, Biaya & Profit Bisnis Harian",
      directAnswer:
        "Aureon Intelligence Group menyatukan data kasir, toko online, biaya operasional, dan pembukuan ke dalam satu dashboard harian yang mudah dibaca. Pemilik bisnis bisa langsung memantau omzet, margin keuntungan, dan arus kas tiap cabang tanpa menunggu rekap akhir bulan.",
      bestFor:
        "Dibuat untuk pemilik bisnis, tim keuangan, dan manajer operasional yang memegang banyak cabang, produk, atau kanal jualan.",
      modules: [
        "Tarik data otomatis dari kasir (POS), marketplace, ERP, dan pembukuan",
        "Tampilan harian omzet, modal barang (HPP), margin kotor, dan arus kas",
        "Perbandingan hasil antar cabang, produk paling laku, dan kinerja sales",
        "Tanda peringatan otomatis jika biaya melonjak atau penjualan turun tajam",
        "Ringkasan angka utama yang dikirim terjadwal ke pimpinan",
      ],
      comparison: [
        {
          aspect: "Kecepatan Laporan",
          before: "Harus menunggu awal bulan depan untuk lihat laporan yang rapi",
          after: "Angka penjualan dan biaya terbarui otomatis setiap hari",
        },
        {
          aspect: "Kejelasan Untung-Rugi",
          before: "Omzet terlihat ramai tapi tidak jelas produk atau cabang mana yang untung",
          after: "Margin tiap cabang dan kategori produk terlihat jelas untuk atur strategi",
        },
        {
          aspect: "Kerja Tim Admin",
          before: "Tim finance habis berhari-hari menggabungkan file CSV dan cek rumus",
          after: "Sistem menggabungkan data otomatis sehingga tim fokus ke analisa",
        },
      ],
      faqs: [
        {
          question: "Apakah kami harus ganti software kasir atau akuntansi sekarang?",
          answer:
            "Tidak perlu. Kami sambungkan jalur datanya dari aplikasi yang sudah Anda pakai supaya tim tidak perlu belajar alat input baru.",
        },
        {
          question: "Siapa saja yang bisa melihat angka laba bersih di dashboard?",
          answer:
            "Kami atur sesuai jabatan. Owner bisa melihat seluruh laporan keuangan, sedangkan kepala cabang hanya melihat angka operasional cabangnya.",
        },
        {
          question: "Bisa kirim ringkasan otomatis lewat email atau WhatsApp tiap pagi?",
          answer:
            "Bisa. Jadwal pengiriman dan metrik yang ingin dipantau setiap pagi atau setiap minggu dapat disesuaikan.",
        },
      ],
      interestArea: "Dashboard & Analitik Data",
    },
    en: {
      seoTitle: "Executive Profit & Cashflow Dashboard | Aureon Intelligence Group",
      seoDescription:
        "Pull scattered POS, e-commerce, and expense records into one daily business intelligence dashboard built for owners and finance teams.",
      eyebrow: "Finance BI Dashboard",
      headline: "Daily Profit, Cashflow & Branch Performance Dashboard",
      directAnswer:
        "Aureon Intelligence Group combines scattered POS, e-commerce, expense, and accounting data into one clear daily dashboard. Owners and finance teams can track revenue, margins, and branch performance anytime instead of waiting for month-end spreadsheets.",
      bestFor:
        "Built for business owners, directors, and finance teams running multiple branches, product lines, or sales channels.",
      modules: [
        "Automated data sync from POS, online stores, ERP, and bookkeeping apps",
        "Daily views of sales, cost of goods, gross margin, and cashflow",
        "Side-by-side comparisons across branches, top SKUs, and sales reps",
        "Alerts when expenses spike or branch sales dip unexpectedly",
        "Scheduled summary digests delivered to leadership",
      ],
      comparison: [
        {
          aspect: "Reporting Speed",
          before: "Waiting weeks after month-end for reconciled Excel sheets",
          after: "Clean daily figures updated automatically",
        },
        {
          aspect: "Margin Visibility",
          before: "Sales look busy, but true profit by branch or item stays fuzzy",
          after: "Clear margin breakdowns help guide pricing and cost cuts",
        },
        {
          aspect: "Finance Effort",
          before: "Days spent merging CSV exports and fixing broken formulas",
          after: "Automated pipelines let staff focus on decisions, not cleanup",
        },
      ],
      faqs: [
        {
          question: "Do we have to change our current POS or accounting app?",
          answer:
            "No. We pull data from the software you already use wherever integrations are supported.",
        },
        {
          question: "Can we hide net profit numbers from branch-level staff?",
          answer:
            "Yes. Role permissions ensure owners see full financials while branch managers only see their own metrics.",
        },
        {
          question: "Can daily summaries be sent automatically?",
          answer:
            "Yes. We can schedule daily or weekly recaps straight to authorized stakeholders.",
        },
      ],
      interestArea: "Data Intelligence & Analytics",
    },
  },
  {
    slug: "ai-dokumen-invoice",
    id: {
      seoTitle: "AI Pembaca Invoice, PO & Dokumen Bisnis | Aureon Intelligence Group",
      seoDescription:
        "Otomatiskan pembacaan PDF invoice, nota, PO, dan kontrak ke sistem akuntansi atau ERP Anda dengan pengecekan angka otomatis tanpa ketik ulang.",
      eyebrow: "AI Dokumen & Invoice",
      headline: "AI Pembaca Invoice, PO & Dokumen Transaksi",
      directAnswer:
        "Aureon Intelligence Group membuat sistem pembaca dokumen otomatis yang mengambil data penting dari PDF invoice, faktur, surat jalan, dan PO, mencocokkan angkanya secara otomatis, lalu mengirimkannya ke software pembukuan atau ERP Anda sehingga tim tidak perlu mengetik ulang setiap hari.",
      bestFor:
        "Sangat membantu tim finance, pembelian, dan logistik yang menangani ratusan hingga ribuan nota atau invoice setiap bulan.",
      modules: [
        "Pembacaan otomatis nomor invoice, nama vendor, daftar barang, pajak, dan total",
        "Pencocokan otomatis antara PO, surat jalan, dan tagihan vendor",
        "Layar cek cepat bagi staf untuk memeriksa dokumen yang tulisannya kurang jelas",
        "Kirim langsung ke ERP, aplikasi akuntansi, atau database perusahaan",
        "Arsip digital rapi yang mudah dicari kembali saat pemeriksaan atau audit",
      ],
      comparison: [
        {
          aspect: "Input Data Nota",
          before: "Staf mengetik ulang baris demi baris dari puluhan PDF tiap hari",
          after: "Data terbaca rapi dalam hitungan detik dan langsung tervalidasi",
        },
        {
          aspect: "Salah Ketik Angka",
          before: "Salah satu digit nominal atau nomor PO bikin tagihan meleset",
          after: "Pengecekan silang otomatis menandai selisih sebelum dibayar",
        },
        {
          aspect: "Cari Arsip Lama",
          before: "File tercecer di email, grup WhatsApp, dan folder komputer staf",
          after: "Semua dokumen tersimpan terpusat dan mudah dicari lewat nama vendor",
        },
      ],
      faqs: [
        {
          question: "Bagaimana kalau bentuk invoice tiap supplier berbeda-beda?",
          answer:
            "Sistem dirancang untuk membaca berbagai format dokumen. Jika ada bagian yang buram atau ragu-ragu, sistem menandainya supaya langsung dicek staf Anda.",
        },
        {
          question: "Apakah angka yang terbaca langsung masuk pembukuan tanpa dicek?",
          answer:
            "Anda bisa memilih tahap pengecekan cepat oleh tim finance sebelum data disimpan final ke akuntansi atau ERP.",
        },
        {
          question: "Bagaimana keamanan dokumen keuangan dan kontrak kami?",
          answer:
            "Akses dibatasi sesuai jabatan, penyimpanan kredensial terpisah, dan aturan layanan AI pihak ketiga selalu dibahas serta disetujui sebelum dipakai.",
        },
      ],
      interestArea: "AI & Sistem Cerdas",
    },
    en: {
      seoTitle: "AI Invoice, PO & Document Reader | Aureon Intelligence Group",
      seoDescription:
        "Extract line items from PDF invoices, purchase orders, receipts, and contracts into your ERP or bookkeeping software without manual typing.",
      eyebrow: "Document AI",
      headline: "AI Invoice, PO & Business Document Reader",
      directAnswer:
        "Aureon Intelligence Group builds document reading pipelines that pull vendor details, line items, and totals from PDF invoices, delivery notes, and POs, cross-check the math automatically, and send verified records straight into your ERP or accounting app.",
      bestFor:
        "Built for finance, purchasing, and logistics teams handling hundreds or thousands of vendor documents every month.",
      modules: [
        "Extracts invoice numbers, vendors, line items, tax, and totals automatically",
        "Cross-checks POs, delivery receipts, and vendor bills for mismatches",
        "Quick review screen for blurry scans or flagged edge cases",
        "Direct sync into your ERP, accounting tool, or internal database",
        "Searchable central archive ready for audits",
      ],
      comparison: [
        {
          aspect: "Manual Entry",
          before: "Staff re-type line items from PDFs and photos every single day",
          after: "Fields are captured in seconds with built-in math checks",
        },
        {
          aspect: "Billing Mistakes",
          before: "Typos in amounts or PO numbers lead to payment errors",
          after: "Automated matching flags discrepancies before approval",
        },
        {
          aspect: "Finding Old Files",
          before: "Bills sit scattered across email attachments and chat threads",
          after: "Every document is indexed and searchable by vendor or number",
        },
      ],
      faqs: [
        {
          question: "Does it work when every vendor uses a different invoice layout?",
          answer:
            "Yes. It handles varied layouts and flags anything uncertain for a quick human check.",
        },
        {
          question: "Can our finance team review numbers before they hit accounting?",
          answer:
            "Yes. We include a clean approval queue so staff keep final say before posting.",
        },
        {
          question: "How is sensitive financial document privacy handled?",
          answer:
            "Access is limited by role, credentials stay isolated, and third-party AI processing terms are agreed on before implementation.",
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
  return locale === "en" ? solution.en : solution.id;
}
