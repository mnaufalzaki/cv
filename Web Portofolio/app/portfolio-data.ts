export type Language = "en" | "id";

export type LocalizedText = {
  en: string;
  id: string;
};

export type ProjectGithubLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  description: LocalizedText;
  category: string;
  year: string;
  tags: string[];
  github: string;
  githubLinks?: ProjectGithubLink[];
  demo?: string;
  featured: boolean;
};

export const profile = {
  name: "Muhammad Naufal Zaki",
  handle: "@naufallzakki",
  title: {
    en: "Information Systems Student",
    id: "Mahasiswa Sistem Informasi",
  },
  bio: {
    en: "Information Systems undergraduate at Airlangga University and BSI Scholarship awardee with experience in leadership, stakeholder coordination, partnerships, and operational project management. Developing a career at the intersection of technology, business, and organizational transformation, with interests in enterprise systems, technology risk, financial technology, and emerging technologies. Strong in communication, analytical thinking, cross-functional collaboration, and structured problem-solving.",
    id: "Mahasiswa Sistem Informasi di Universitas Airlangga dan penerima beasiswa BSI Scholarship. Memiliki pengalaman dalam kepemimpinan, koordinasi berbagai pihak, kemitraan strategis, serta pengelolaan proyek operasional. Tertarik mengembangkan karier yang menghubungkan teknologi, bisnis, dan perubahan organisasi, khususnya dalam sistem enterprise, risiko teknologi, fintech, dan perkembangan teknologi baru. Didukung kemampuan komunikasi, berpikir analitis, kolaborasi lintas fungsi, serta pemecahan masalah secara terstruktur.",
  },
  location: "Surabaya, Indonesia",
  email: "naufalz562@gmail.com",
  github: "https://github.com/mnaufalzaki",
  linkedin: "https://www.linkedin.com/in/naufalz/",
  cv: "/muhammad-naufal-zaki-cv.pdf",
};

export const experiences = [
  {
    organization: "BSI Scholarship UNAIR",
    role: {
      en: "Coordinator of BSI Scholarship Inspirasi UNAIR",
      id: "Koordinator BSI Scholarship Inspirasi UNAIR",
    },
    type: { en: "Contract", id: "Kontrak" },
    period: { en: "Nov 2025 — Present", id: "Nov 2025 — Sekarang" },
    location: "Surabaya",
    tags: [
      "Leadership",
      "Stakeholder Coordination",
      "Community Engagement",
      "Program Operations",
    ],
    bullets: [
      {
        en: "Initiated and led the BSI Scholarship UNAIR Iftar Gathering, bringing together 32 awardees across scholarship categories and creating an inclusive space to strengthen trust, connection, and a shared sense of belonging.",
        id: "Menginisiasi dan memimpin BSI Scholarship UNAIR Iftar Gathering yang mempertemukan 32 penerima beasiswa lintas kategori, serta menciptakan ruang inklusif untuk memperkuat rasa percaya, koneksi, dan rasa saling memiliki.",
      },
      {
        en: "Structured team responsibilities, delegated tasks, and directed the overall execution of the event, including venue selection, reservations, operational planning, and coordination of event requirements.",
        id: "Menyusun pembagian tanggung jawab tim, mendelegasikan tugas, dan mengarahkan keseluruhan eksekusi acara mulai dari pemilihan lokasi, manajemen reservasi, perencanaan operasional, hingga koordinasi logistik.",
      },
      {
        en: "Led the coordination and ongoing support of BSI Scholarship Inspirasi awardees across scholarship disbursement, blazer distribution, training, mentoring, development sessions, and program responsibilities, while ensuring clear communication and accessible support.",
        id: "Mengoordinasikan dan mendampingi penerima BSI Scholarship Inspirasi secara berkelanjutan dalam proses pencairan dana, distribusi jas almamater/blazer, pelatihan, mentoring, sesi pengembangan diri, hingga pemenuhan tanggung jawab program dengan komunikasi yang jelas dan responsif.",
      },
      {
        en: "Initiated the BSI Scholarship UNAIR Company Profile initiative for an 80+ awardee community across three scholarship tracks, coordinating availability polling with 72 respondents and coordinating 50+ participants throughout the photoshoot execution.",
        id: "Menginisiasi pembuatan Company Profile BSI Scholarship UNAIR bagi 80+ penerima beasiswa dari tiga jalur seleksi, mengoordinasikan survei ketersediaan waktu bersama 72 responden, serta memandu 50+ peserta selama pelaksanaan sesi pemotretan.",
      },
      {
        en: "Collaborated with scholarship coordinators, the design team, vendors, and participants to align communication, schedules, budgets, and execution quality, while building familiarity and improving the quality of relationships.",
        id: "Berkolaborasi aktif dengan koordinator beasiswa, tim desain, vendor, dan partisipan untuk menyelaraskan komunikasi, jadwal kerja, alokasi anggaran, serta mutu eksekusi demi menjaga kelancaran program dan memperkuat relasi antarpemangku kepentingan.",
      },
    ],
  },
  {
    organization: "Loka Coffee",
    role: {
      en: "Marketing & Partnerships Associate",
      id: "Marketing & Partnerships Associate",
    },
    type: { en: "Part-time", id: "Part-time" },
    period: { en: "Jun 2025 — Mar 2026", id: "Jun 2025 — Mar 2026" },
    location: "Surabaya",
    tags: [
      "Partnerships",
      "Brand Marketing",
      "Social Media Strategy",
      "Community Management",
    ],
    bullets: [
      {
        en: "Secured and managed partnerships with 5 external organizations, aligning collaboration objectives, deliverables, timelines, and operational requirements.",
        id: "Menjalin dan mengelola kemitraan dengan 5 organisasi eksternal, menyelaraskan tujuan kolaborasi, deliverables, linimasa kerja, serta kebutuhan operasional.",
      },
      {
        en: "Coordinated 3 partner and community events from planning through on-site execution, managing partner requirements, timelines, and operational logistics.",
        id: "Mengoordinasikan 3 acara mitra dan komunitas mulai dari tahap perencanaan hingga eksekusi di lokasi, mengelola kebutuhan mitra, jadwal acara, serta logistik operasional.",
      },
      {
        en: "Negotiated collaboration arrangements between Loka Coffee and external partners, balancing business objectives with partner needs to establish mutually beneficial partnerships.",
        id: "Menegosiasikan kesepakatan kolaborasi antara Loka Coffee dan mitra eksternal, menyeimbangkan target bisnis dengan kebutuhan mitra guna membangun kerja sama yang saling menguntungkan.",
      },
      {
        en: "Monitored monthly Instagram performance and adjusted content strategies, contributing to a 321% increase in monthly views from 9.5K to 40K, with peak account reach of 8,787.",
        id: "Memantau performa bulanan Instagram dan menyesuaikan strategi konten, berkontribusi pada peningkatan tayangan bulanan sebesar 321% dari 9,5K menjadi 40K dengan jangkauan akun tertinggi mencapai 8.787.",
      },
    ],
  },
  {
    organization: "American Corner",
    role: { en: "Media Production", id: "Produksi Media" },
    type: { en: "Internship", id: "Magang" },
    period: { en: "Dec 2024 — Dec 2025", id: "Des 2024 — Des 2025" },
    location: "Surabaya",
    tags: [
      "Video Production",
      "Audiovisual Production",
      "Creative Content",
    ],
    bullets: [
      {
        en: "Produced and edited approximately 3 video projects per month, translating creative concepts into polished outputs aligned with program objectives.",
        id: "Memproduksi dan menyunting sekitar 3 proyek video per bulan, menerjemahkan konsep kreatif menjadi karya visual berkualitas yang selaras dengan tujuan program.",
      },
      {
        en: "Supported technical production for approximately 4 routine programs per month, handling camera feeds, audio mixing, lighting, and recording setup.",
        id: "Mendukung produksi teknis untuk sekitar 4 program rutin per bulan, meliputi penanganan input kamera, audio mixing, tata pencahayaan, dan persiapan rekaman.",
      },
      {
        en: "Collaborated with program and content teams to coordinate production requirements and ensure smooth execution of live and recorded activities.",
        id: "Berkolaborasi dengan tim program dan konten untuk mengoordinasikan kebutuhan produksi guna memastikan kelancaran kegiatan, baik siaran langsung maupun rekaman.",
      },
      {
        en: "Troubleshot technical issues in real time during live events, helping maintain uninterrupted program execution.",
        id: "Mengatasi kendala teknis secara real-time saat acara siaran langsung untuk menjaga kelancaran program tanpa gangguan.",
      },
    ],
  },
  {
    organization: "Organizing Committee, Class of 2024 SMA 1 Tawangsari",
    role: { en: "Treasurer", id: "Bendahara" },
    type: { en: "Committee", id: "Kepanitiaan" },
    period: { en: "Nov 2023 — May 2024", id: "Nov 2023 — Mei 2024" },
    location: "Sukoharjo",
    tags: ["Budgeting", "Cost Optimization", "Financial Reporting"],
    bullets: [
      {
        en: "Managed a budget of IDR 60 million for batch activities over 7 months, ensuring 100% accuracy in financial records and transaction tracking.",
        id: "Mengelola anggaran kegiatan angkatan sebesar Rp60 juta selama 7 bulan dengan akurasi pencatatan dan pelacakan transaksi 100%.",
      },
      {
        en: "Designed and supervised budget allocation strategies for various events, achieving cost savings of approximately 12% while maintaining quality.",
        id: "Merancang dan mengawasi alokasi anggaran berbagai program kerja, berhasil mencapai efisiensi biaya sekitar 12% tanpa menurunkan mutu kegiatan.",
      },
      {
        en: "Prepared detailed financial reports periodically, enhancing transparency and accountability within the committee.",
        id: "Menyusun laporan pertanggungjawaban keuangan berkala secara terperinci guna menjaga transparansi dan akuntabilitas kepanitiaan.",
      },
      {
        en: "Coordinated with the management team to organize successful event prom attended by 345 participants, receiving positive feedback for smooth execution and memorable experiences.",
        id: "Bekerja sama dengan tim inti dalam menyelenggarakan acara prom kelulusan yang diikuti 345 peserta, serta meraih apresiasi positif atas kelancaran dan keberhasilan acara.",
      },
    ],
  },
  {
    organization: "Organizing Committee, Class of 2024 SMA 1 Tawangsari",
    role: {
      en: "Screenwriter & Story Development",
      id: "Penulis Skenario & Pengembangan Cerita",
    },
    type: { en: "Committee", id: "Kepanitiaan" },
    period: { en: "Dec 2023 — Jul 2024", id: "Des 2023 — Jul 2024" },
    location: "Sukoharjo",
    tags: ["Storytelling", "Production", "Team Coordination"],
    bullets: [
      {
        en: "Conceptualized and developed storyline for high school graduation film, creating meaningful memories for 300+ graduating students.",
        id: "Merancang dan mengembangkan konsep cerita untuk film kelulusan angkatan, mempersembahkan karya kenangan bermakna bagi 300+ siswa.",
      },
      {
        en: "Authored the majority of the screenplay, ensuring cohesive narrative structure and authentic dialogue that effectively reflected the student experience.",
        id: "Menulis naskah skenario utama dengan struktur narasi yang kohesif serta dialog autentik yang merefleksikan dinamika kehidupan sekolah.",
      },
      {
        en: "Supervised the entire production process from pre-production through completion, ensuring 100% adherence to storyboard specifications and script requirements.",
        id: "Mengawasi alur produksi secara menyeluruh dari praproduksi hingga pascaproduksi, memastikan kesesuaian 100% terhadap storyboard dan naskah.",
      },
      {
        en: "Coordinated with the production team to manage a rigorous filming schedule, guaranteeing all scenes were completed on time while maintaining fidelity to the original creative vision.",
        id: "Mengatur jadwal pengambilan gambar yang padat bersama kru produksi, memastikan seluruh adegan tuntas tepat waktu sesuai visi kreatif yang ditargetkan.",
      },
    ],
  },
  {
    organization: "Rohani Islam · SMA 1 Tawangsari",
    role: { en: "Public Relations", id: "Hubungan Masyarakat" },
    type: { en: "Organization", id: "Organisasi" },
    period: { en: "Apr 2023 — Nov 2023", id: "Apr 2023 — Nov 2023" },
    location: "Sukoharjo",
    tags: [
      "Public Relations",
      "Stakeholder Communication",
      "Event Coordination",
    ],
    bullets: [
      {
        en: "Coordinated communication and information dissemination for organizational programs while collaborating with OSIS, MPK, and school representatives.",
        id: "Mengoordinasikan alur komunikasi dan diseminasi informasi program organisasi sekaligus berkolaborasi aktif dengan perwakilan OSIS, MPK, dan pihak sekolah.",
      },
      {
        en: "Supported the coordination of Pesantren Kilat and Tadarus activities, organizing participant schedules, activity flow, and Quran recitation sessions.",
        id: "Mendukung koordinasi kegiatan Pesantren Kilat dan Tadarus, mengatur jadwal peserta, alur kegiatan, hingga pelaksanaan sesi tilawah Al-Qur'an.",
      },
      {
        en: "Collaborated with fellow committee members on event logistics and on-site coordination, helping programs run according to schedule and resolving operational issues as they arose.",
        id: "Berkolaborasi dengan sesama panitia dalam penanganan logistik dan koordinasi lapangan, memastikan seluruh program terlaksana sesuai jadwal serta menyelesaikan kendala operasional secara langsung.",
      },
    ],
  },
];

const repositoryBase =
  "https://github.com/mnaufalzaki/CS-Fundamentals-UNAIR/tree/main";

const personalRepositoryBase =
  "https://github.com/mnaufalzaki/Project-Portfolio/tree/main";

export const projects: Project[] = [
  {
    slug: "yaping",
    title: "Yaping: Voice Dictation for macOS",
    description: {
      en: "A native macOS dictation app that turns speech into text directly in the application being used. Designed for a mix of Indonesian and English, with cloud or offline transcription options, processing while recording, and automatic AI switching when a failure occurs.",
      id: "Aplikasi dikte native macOS yang mengubah ucapan menjadi teks langsung di aplikasi yang sedang digunakan. Dirancang untuk bahasa campuran Indonesia dan Inggris, dengan pilihan transkripsi cloud atau offline, pemrosesan sambil merekam, dan perpindahan AI otomatis saat terjadi kegagalan.",
    },
    category: "macOS App",
    year: "2026",
    tags: ["Swift", "AppKit", "SwiftUI", "whisper.cpp"],
    github: `${personalRepositoryBase}/Yaping`,
    featured: true,
  },
  {
    slug: "hebat-mcp",
    title: "HEBAT MCP & Agent Skill",
    description: {
      en: "A read-only local MCP server and reusable Agent Skill bridging AI coding and chat agents with HEBAT UNAIR (Moodle LMS). Supports deadline prioritization, assignment breakdowns, submission history, and course material reading while storing campus credentials securely in macOS Keychain.",
      id: "Server MCP lokal read-only dan Agent Skill yang menghubungkan agen AI dengan HEBAT UNAIR (LMS Moodle). Mendukung prioritas tenggat tugas, rincian instruksi tugas, riwayat pengumpulan, dan pembacaan materi kuliah dengan kredensial kampus tersimpan aman di macOS Keychain.",
    },
    category: "AI Tooling & MCP",
    year: "2026",
    tags: ["Python", "MCP", "Agent Skills", "macOS Keychain"],
    github: `${personalRepositoryBase}/HEBAT-UNAIR`,
    featured: true,
  },
  {
    slug: "arus",
    title: "ARUS: Energy-Aware Compute Intelligence",
    description: {
      en: "A system concept and MVP design for recommending compute nodes based on predicted energy use and runtime requirements. Covers node telemetry, workload profiling, prediction models, and a validation plan for machines with different hardware. Includes a technical architecture and pitch deck, with the project at the concept and technical-design stage.",
      id: "Konsep sistem dan rancangan MVP untuk merekomendasikan mesin komputasi berdasarkan perkiraan konsumsi energi dan kebutuhan waktu eksekusi. Mencakup pemantauan kondisi mesin, profil beban kerja, model prediksi, serta rencana validasi pada perangkat dengan spesifikasi berbeda. Dilengkapi arsitektur teknis dan pitch deck, dengan proyek pada tahap konsep dan perancangan teknis.",
    },
    category: "System Design & MVP Concept",
    year: "2026",
    tags: ["Python", "System Design", "MVP Planning", "Canva"],
    github: `${personalRepositoryBase}/ARUS`,
    featured: true,
  },
  {
    slug: "nusacarbon-blockchain-platform",
    title: "NusaCarbon: Carbon Credit Marketplace & MRV Verification",
    description: {
      en: "A web and mobile carbon credit marketplace prototype connecting project owners, buyers, verifiers, and administrators. Supports project submissions, MRV verification, token issuance and transactions, and carbon credit retirement, with a simulated ledger using transaction hashes.",
      id: "Prototipe marketplace kredit karbon berbasis web dan mobile yang menghubungkan pemilik proyek, pembeli, verifikator, dan administrator. Mendukung pengajuan proyek, verifikasi MRV, penerbitan dan transaksi token, serta retirement kredit karbon, dengan simulasi ledger menggunakan hash transaksi.",
    },
    category: "Web & Mobile",
    year: "2026",
    tags: ["Java", "Dart", "Flutter", "Prototype", "Web App", "PHP", "MySQL"],
    github: `${repositoryBase}/NusaCarbonWEB`,
    githubLinks: [
      { label: "Web", url: `${repositoryBase}/NusaCarbonWEB` },
      { label: "Mobile", url: `${repositoryBase}/Nusa%20Carbon%20Mobile` },
    ],
    featured: true,
  },
  {
    slug: "stock-price-prediction-ga-rf",
    title: "BBCA Stock Direction Modeling: Genetic Algorithm & Random Forest",
    description: {
      en: "An empirical machine-learning study leveraging Genetic Algorithms for optimal feature selection in Random Forest models to classify daily price movement trends on Bank Central Asia (BBCA.JK) equities.",
      id: "Studi komparasi machine learning yang memanfaatkan Genetic Algorithm untuk seleksi fitur optimal pada model Random Forest dalam mengklasifikasikan tren pergerakan saham Bank Central Asia (BBCA.JK).",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "Genetic Algorithm", "Random Forest", "Finance"],
    github: `${repositoryBase}/Stock%20Price%20Prediction%20(GA%20%2B%20RF)`,
    featured: true,
  },
  {
    slug: "academic-advising-decision-support-system",
    title: "Academic Advising Decision Support System (AADSS)",
    description: {
      en: "A lightweight, rule-based Academic Advising Decision Support System designed for faculty academic advisors at Universitas Airlangga, featuring automated KRS credit ceiling calculations, multi-semester cohort progress tracking, milestone checkpoint risk detection, and ad-hoc advising simulation.",
      id: "Sistem pendukung keputusan berbasis aturan yang membantu dosen wali Sistem Informasi Universitas Airlangga dalam perwalian akademik. Mendukung perhitungan batas maksimal SKS secara otomatis, pemantauan perkembangan akademik setiap angkatan dari semester ke semester, deteksi dini risiko pada evaluasi studi, serta simulasi perwalian tanpa memerlukan dataset.",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "Streamlit", "Plotly", "Pandas", "Data Analytics"],
    github: `${repositoryBase}/Academic%20Advising%20Decision%20Support%20System%20(AADSS)`,
    featured: true,
  },
  {
    slug: "rossmann-sales-forecasting",
    title: "Rossmann Sales Forecasting: Preprocessing & Feature Ablation",
    description: {
      en: "An empirical demand-forecasting study reproducing Albassam et al. (2026) across 7 tree-based models and 3 classical baselines on 1,115 Rossmann stores (844,338 operational rows). Evaluates 5 preprocessing pipelines (C1 to C5) and feature ablations under leak-free chronological splits, Diebold-Mariano significance tests, and SHAP interpretability.",
      id: "Studi empiris peramalan permintaan ritel yang mereproduksi metodologi Albassam et al. (2026) pada 7 model tree-based dan 3 baseline klasik di 1.115 toko Rossmann (844.338 baris operasional). Mengevaluasi 5 konfigurasi preprocessing (C1 sampai C5) dan ablasi fitur dengan pembagian kronologis bebas kebocoran data, uji signifikansi Diebold-Mariano, dan interpretabilitas SHAP.",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "XGBoost", "scikit-learn", "SHAP", "Time Series"],
    github: `${repositoryBase}/Rossmann%20Sales%20Forecasting`,
    featured: false,
  },
  {
    slug: "credit-default-risk-ai",
    title: "Credit Default Risk AI",
    description: {
      en: "A credit default risk analysis dashboard comparing DNN and Hybrid PCA-DNN models across three train-test split scenarios. Supports model evaluation, individual predictions based on 23 customer attributes, and prediction history stored in SQLite.",
      id: "Dashboard analisis risiko gagal bayar kredit yang membandingkan model DNN dan Hybrid PCA-DNN pada tiga skenario pembagian data. Mendukung evaluasi model, prediksi individual berdasarkan 23 atribut nasabah, serta riwayat prediksi menggunakan SQLite.",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "Machine Learning", "Streamlit"],
    github: `${repositoryBase}/CreditDefaultRiskAI`,
    featured: false,
  },
  {
    slug: "z-sharia",
    title: "Z-Sharia: Gamified Islamic Finance Learning",
    description: {
      en: "A learning app concept and UI design for Muslim university students to explore Islamic economics and finance through short lessons, everyday cases, and quizzes. Includes seven screen mockups, a learning path, and gamification through XP, streaks, badges, and leagues. The project is at the concept and interface-design stage.",
      id: "Konsep aplikasi dan desain antarmuka untuk membantu mahasiswa Muslim mempelajari ekonomi dan keuangan syariah melalui materi singkat, kasus sehari-hari, dan kuis. Mencakup tujuh rancangan layar, jalur belajar, serta gamifikasi melalui XP, streak, lencana, dan liga. Proyek berada pada tahap konsep dan desain antarmuka.",
    },
    category: "Product Concept & UI/UX",
    year: "2026",
    tags: ["UI/UX Design", "User Flow", "Canva"],
    github: `${personalRepositoryBase}/Z-Sharia`,
    featured: false,
  },
  {
    slug: "showup",
    title: "ShowUp: Daily Consistency Tracker",
    description: {
      en: "A web app for building consistency in four daily habits through an 18-week heatmap and an animated hold-to-check-in interaction. Can be installed on phones and laptops, supports offline activity, and synchronizes across devices using Supabase.",
      id: "Aplikasi web untuk membangun konsistensi empat kebiasaan harian melalui heatmap 18 minggu dan interaksi tahan untuk check-in dengan animasi. Dapat dipasang di HP maupun laptop, mendukung aktivitas offline, sinkronisasi antarperangkat menggunakan Supabase.",
    },
    category: "Web App",
    year: "2026",
    tags: ["HTML/CSS", "JavaScript", "Supabase", "PostgreSQL"],
    github: `${personalRepositoryBase}/ShowUp-Web`,
    featured: false,
  },
  {
    slug: "computer-networks-packet-tracer",
    title: "Computer Networks Lab (Cisco Packet Tracer)",
    description: {
      en: "A collection of 11 Cisco Packet Tracer (.pkt) topologies and 5 practicum modules from UNAIR Computer Networks coursework, progressing from LAN setup and IPv4 subnetting to DHCP, static/dynamic routing, midterm, and final exams.",
      id: "Kumpulan 11 topologi Cisco Packet Tracer (.pkt) dan 5 modul praktikum mata kuliah Jaringan Komputer UNAIR, mulai dari dasar LAN dan subnetting IPv4 hingga DHCP, routing statis dan dinamis, UTS, serta UAS.",
    },
    category: "Networking",
    year: "2026",
    tags: ["Cisco Packet Tracer", "Subnetting", "DHCP", "Routing"],
    github: `${repositoryBase}/Computer%20Networks%20(Packet%20Tracer)`,
    featured: false,
  },
  {
    slug: "sistem-informasi-perpustakaan",
    title: "Library Management System (Laravel & MySQL)",
    description: {
      en: "A full-stack Laravel 11 and MySQL (InnoDB) library management system built for Information Systems Analysis and Design coursework at UNAIR. Handles book and category catalogs, role-based access, multi-item borrowing and return workflows, automated overdue fine calculation, and Railway Nixpacks deployment.",
      id: "Sistem informasi perpustakaan full-stack berbasis Laravel 11 dan MySQL (InnoDB) untuk mata kuliah Analisis dan Perancangan Sistem Informasi di UNAIR. Mengelola katalog buku dan kategori, akses berbasis peran, transaksi peminjaman dan pengembalian multi-buku, perhitungan denda keterlambatan otomatis, serta konfigurasi deploy Railway.",
    },
    category: "Full-Stack Web",
    year: "2026",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "Railway"],
    github: `${repositoryBase}/Sistem%20Informasi%20Perpustakaan`,
    featured: false,
  },
  {
    slug: "jadwal-ujian-mobile",
    title: "Jadwal Ujian Mobile",
    description: {
      en: "A cross-platform Flutter mobile application for managing university exam schedules on Android and iOS. Organizes grouped exam lists with filter chips, detailed exam views, local favorites persistence, and reminder tracking.",
      id: "Aplikasi mobile lintas platform berbasis Flutter untuk mengelola jadwal ujian kuliah di Android dan iOS. Menyediakan daftar ujian terkelompok dengan filter chip, tampilan detail, penyimpanan favorit lokal, serta pengingat jadwal ujian.",
    },
    category: "Mobile App",
    year: "2026",
    tags: ["Flutter", "Dart", "Android", "iOS"],
    github: `${repositoryBase}/Jadwal%20Ujian%20Mobile`,
    featured: false,
  },
  {
    slug: "customer-segmentation",
    title: "Customer Segmentation with K-Means & K-Modes",
    description: {
      en: "Customer segmentation analysis using K-Means and K-Modes to identify distinct behavioral and spending profiles across numerical and categorical customer data.",
      id: "Analisis segmentasi pelanggan menggunakan K-Means dan K-Modes untuk mengidentifikasi profil perilaku serta pola pengeluaran pelanggan pada data numerik dan kategorikal.",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "Clustering", "Data Analysis"],
    github: `${repositoryBase}/Clustering%20%26%20Customer%20Segmentation`,
    featured: false,
  },
  {
    slug: "car-price-prediction",
    title: "Car Price Prediction",
    description: {
      en: "A regression project for estimating vehicle prices and evaluating prediction performance.",
      id: "Penerapan model regresi untuk estimasi valuasi harga kendaraan dan evaluasi performa prediksi metrik data.",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "Regression", "Model Evaluation"],
    github: `${repositoryBase}/Car%20Price%20Prediction`,
    featured: false,
  },
  {
    slug: "wine-quality-classification",
    title: "Wine Quality Classification",
    description: {
      en: "A classification exercise exploring data preparation, model training, and performance interpretation.",
      id: "Studi klasifikasi kualitas berbasis data yang berfokus pada persiapan data, pelatihan model, dan interpretasi akurasi.",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "Classification", "Data Preparation"],
    github: `${repositoryBase}/Wine%20Quality%20Classification`,
    featured: false,
  },
  {
    slug: "deep-learning-classification",
    title: "Deep Learning Classification",
    description: {
      en: "Supervised tabular classification using a TensorFlow Sequential Dense Neural Network with fixed random seeding (seed=42), StandardScaler preprocessing, confusion matrix diagnostics, and a technical report.",
      id: "Klasifikasi tabular terawasi menggunakan TensorFlow Sequential Dense Neural Network dengan seed tetap (seed=42), preprocessing StandardScaler, diagnostik confusion matrix, dan laporan teknis.",
    },
    category: "Data & ML",
    year: "2026",
    tags: ["Python", "TensorFlow", "scikit-learn"],
    github: `${repositoryBase}/Deep%20Learning%20Classification`,
    featured: false,
  },
  {
    slug: "decision-tree-classification",
    title: "Decision Tree Classification",
    description: {
      en: "A focused implementation of a decision-tree classification workflow.",
      id: "Implementasi terfokus dari alur klasifikasi menggunakan algoritma decision tree.",
    },
    category: "Fundamentals",
    year: "2026",
    tags: ["Python", "Decision Tree", "Classification"],
    github: `${repositoryBase}/Decision%20Tree%20Classification`,
    featured: false,
  },
  {
    slug: "imbalanced-data-handling",
    title: "Imbalanced Data Handling",
    description: {
      en: "An academic exploration of techniques for preparing and learning from imbalanced datasets.",
      id: "Eksplorasi teknik penanganan ketidakseimbangan data (class imbalance) dalam pemodelan machine learning.",
    },
    category: "Fundamentals",
    year: "2026",
    tags: ["Python", "Data Preparation", "Machine Learning"],
    github: `${repositoryBase}/Imbalanced%20Data%20Handling`,
    featured: false,
  },
  {
    slug: "feature-extraction-selection",
    title: "Feature Extraction & Selection",
    description: {
      en: "A practical study of reducing, extracting, and selecting useful features for modeling.",
      id: "Studi rekayasa fitur (feature engineering) untuk reduksi dimensi dan pemilihan fitur optimal dalam pemodelan data.",
    },
    category: "Fundamentals",
    year: "2026",
    tags: ["Python", "Feature Engineering", "Data Preparation"],
    github: `${repositoryBase}/Feature%20Extraction%20%26%20Selection`,
    featured: false,
  },
  {
    slug: "data-normalization",
    title: "Data Normalization",
    description: {
      en: "A fundamentals exercise focused on normalization techniques and their role in data preparation.",
      id: "Implementasi berbagai teknik normalisasi data sebagai tahapan penting dalam pra-pemrosesan data (data preprocessing).",
    },
    category: "Fundamentals",
    year: "2026",
    tags: ["Python", "Normalization", "Data Preparation"],
    github: `${repositoryBase}/Data%20Normalization`,
    featured: false,
  },
  {
    slug: "blockchain-simulation",
    title: "Blockchain Simulation with Smart Contract",
    description: {
      en: "An educational blockchain implemented from scratch using only Python's standard library, modeling SHA-256 block chaining, Proof-of-Work mining, chain tampering validation, and smart contract transitions.",
      id: "Simulasi blockchain edukatif yang dibangun dari nol hanya dengan pustaka standar Python, memodelkan rantai blok SHA-256, penambangan Proof-of-Work, validasi manipulasi data, dan transisi smart contract.",
    },
    category: "Fundamentals",
    year: "2026",
    tags: ["Python", "SHA-256", "Proof-of-Work", "Smart Contract"],
    github: `${repositoryBase}/Blockchain%20Simulation`,
    featured: false,
  },
  {
    slug: "student-information-portal",
    title: "Student Information Portal",
    description: {
      en: "A responsive single-page student information portal built with semantic HTML5, custom CSS3 layout, and vanilla JavaScript contact form validation, accompanied by technical PDF documentation.",
      id: "Portal informasi mahasiswa satu halaman yang responsif menggunakan HTML5 semantik, tata letak CSS3 kustom, dan validasi formulir kontak JavaScript vanilla beserta dokumentasi teknis PDF.",
    },
    category: "Web Frontend",
    year: "2026",
    tags: ["HTML5", "CSS3", "JavaScript", "Frontend"],
    github: `${repositoryBase}/Student%20Information%20Portal`,
    featured: false,
  },
  {
    slug: "oop-fundamentals-java-python",
    title: "OOP Fundamentals (Java & Python)",
    description: {
      en: "Semester 2 and 3 Object-Oriented Programming practicum consolidating 19 Java OOP classes (abstract classes, interfaces, inheritance, polymorphism), console mini-games (TicTacToe and NimGame), and Python vector/matrix/3D array structures.",
      id: "Praktikum Pemrograman Berorientasi Objek semester 2 dan 3 yang menghimpun 19 kelas OOP Java (abstract class, interface, pewarisan, polimorfisme), mini-game konsol (TicTacToe dan NimGame), serta struktur vektor, matriks, dan array 3D di Python.",
    },
    category: "Fundamentals",
    year: "2026",
    tags: ["Java", "Python", "OOP", "Design Patterns"],
    github: `${repositoryBase}/OOP%20Fundamentals%20(Java%20%26%20Python)`,
    featured: false,
  },
];

export const stackGroups = [
  {
    number: "01",
    title: { en: "Technical foundations", id: "Fondasi Teknis & Data" },
    items: [
      "Python",
      "Tableau",
      "Machine Learning",
      "Data Preparation",
      "Git & GitHub",
    ],
  },
  {
    number: "02",
    title: { en: "Application & delivery", id: "Aplikasi & Pengembangan Produk" },
    items: [
      "Java",
      "Flutter",
      "Dart",
      "Docker",
      "Streamlit",
      "Web Development",
    ],
  },
  {
    number: "03",
    title: { en: "Leadership & operations", id: "Kepemimpinan & Operasional" },
    items: [
      "Stakeholder Coordination",
      "Partnerships",
      "Event Operations",
      "Budgeting",
      "Media Production",
    ],
  },
];

export const impactStats = [
  {
    value: "50+",
    label: {
      en: "awardees coordinated in a cross-scholarship initiative across three categories",
      id: "penerima beasiswa dikoordinasikan dalam inisiatif lintas kategori",
    },
  },
  {
    value: "IDR 60M",
    label: {
      en: "activity budget managed with accountable records",
      id: "anggaran kegiatan angkatan dikelola secara akuntabel dan transparan",
    },
  },
  {
    value: "5",
    label: {
      en: "external partnerships established through strategic collaboration",
      id: "kemitraan eksternal berhasil dibangun melalui kolaborasi strategis",
    },
  },
  {
    value: "+321%",
    label: {
      en: "monthly Instagram views growth from 9.5K to 40K",
      id: "pertumbuhan tayangan bulanan Instagram dari 9,5 ribu ke 40 ribu",
    },
  },
];
