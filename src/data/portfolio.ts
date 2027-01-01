export type Lang = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export type ProjectCategory = "all" | "fullstack" | "enterprise" | "data-bi" | "ml";

export interface ProjectImage {
  src: string;
  caption: LocalizedText;
}

export interface ProjectLinks {
  demo?: string;
  github?: string;
  externalLabel?: LocalizedText;
  externalUrl?: string;
  confidentialNote?: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  title: string;
  period: string;
  organization: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  featured?: boolean;
  summary: LocalizedText;
  caseStudy: {
    problem: LocalizedText;
    role: LocalizedText;
    challenge: LocalizedText;
    outcome: LocalizedText;
  };
  highlights: {
    id: string[];
    en: string[];
  };
  techStack: string[];
  images: ProjectImage[];
  links: ProjectLinks;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  workMode: string;
  summary: LocalizedText;
  bullets: {
    id: string[];
    en: string[];
  };
  techStack: string[];
  photos: ProjectImage[];
}

export interface SkillItem {
  name: string;
  logo?: string;
  darkInvert?: boolean;
  isConcept?: boolean;
}

export interface SkillGroup {
  id: string;
  code: string;
  label: LocalizedText;
  description: LocalizedText;
  items: SkillItem[];
}

export interface ValuePillar {
  id: "ba" | "fullstack" | "data" | "ml";
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface WorkflowStep {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface QuickFact {
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export const portfolioData = {
  profile: {
    fullName: "Khoirul Fazri Nurrokhman",
    shortName: "Khoirul Fazri",
    initials: "KF",
    photo: "/images/profile.jpg",
    currentRoleTag: {
      id: "Jr. IT Business Analyst Intern @ PT Rekayasa Industri",
      en: "Jr. IT Business Analyst Intern @ PT Rekayasa Industri",
    },
    availability: {
      id: "Terbuka untuk posisi Full-Time & proyek kolaborasi",
      en: "Available for full-time roles & project collaborations",
    },
    headline: {
      id: "IT Business Analyst, Data Analyst & Junior Full-Stack Developer",
      en: "IT Business Analyst, Data Analyst & Junior Full-Stack Developer",
    },
    subheadline: {
      id: "Lulusan S1 Teknik Informatika Telkom University (IPK 3.80/4.00). Sehari-hari menulis spesifikasi sistem enterprise, mengolah data menjadi dashboard maupun model prediksi, dan membangun aplikasi web yang menggantikan kerja manual di spreadsheet.",
      en: "Informatics Engineering graduate from Telkom University (GPA 3.80/4.00). I write enterprise system specs, turn messy datasets into dashboards and predictive models, and build web apps that replace manual spreadsheet work.",
    },
    location: {
      id: "Jakarta, Indonesia (Siap relokasi)",
      en: "Jakarta, Indonesia (Open to relocation)",
    },
    about: {
      id: [
        "Banyak masalah operasional di kantor sebenarnya bukan butuh sistem raksasa, melainkan alur data yang jelas dan aplikasi yang tidak membingungkan penggunanya. Itu area yang paling saya sukai sejak kuliah S1 Teknik Informatika di Telkom University Purwokerto (IPK 3.80/4.00).",
        "Sekarang saya magang sebagai Junior IT Business Analyst di PT Rekayasa Industri, Jakarta. Pagi bisa habis untuk menyusun BRD, skenario UAT, atau merapikan spesifikasi modul Subcontracting, Tender, Master, dan E-PRO bersama tim developer. Di sela pekerjaan analisis itu, saya juga membangun sendiri beberapa web app internal: portal Rekinnovation 2027, Roomify untuk booking ruang rapat, dan sistem Onboarding Developer.",
        "Sebelumnya saya di Dinas Kominfo Kabupaten Banyumas sebagai Data Science Intern, mengerjakan SIHARGA untuk memantau dan memprediksi harga 37 komoditas pangan 7 hari ke depan. Saya terbiasa memakai Gemini, Claude, dan ChatGPT untuk mempercepat draf dokumentasi maupun kode awal, tapi angka, query, dan logika bisnisnya tetap saya uji sendiri sebelum naik.",
      ],
      en: [
        "Most operational headaches don't need a massive platform. They need clean data rules and software people can actually figure out on a Monday morning. That's what pulled me into business analysis, data work, and web development during my Informatics Engineering degree at Telkom University Purwokerto (GPA 3.80/4.00).",
        "Right now I'm a Junior IT Business Analyst Intern at PT Rekayasa Industri in Jakarta. Part of my week goes into writing BRDs, UAT scenarios, and module specs across Subcontracting, Tender, Master, and E-PRO alongside the engineering team. The rest goes into shipping internal web tools from scratch, including the Rekinnovation 2027 portal, Roomify for meeting room bookings, and an Onboarding Developer app.",
        "Before Jakarta, I spent a summer at Dinas Kominfo Kabupaten Banyumas building SIHARGA, a 7-day price forecasting and monitoring tool covering 37 regional food commodities. I use Gemini, Claude, and ChatGPT heavily to draft specs and prototype faster, then verify every query, edge case, and metric by hand.",
      ],
    },
    pillars: [
      {
        id: "ba",
        index: "01",
        title: {
          id: "Analisis Bisnis & Spesifikasi Sistem",
          en: "Business & System Analysis",
        },
        description: {
          id: "Menulis BRD, skenario UAT, dokumen SKPL/DPPL, serta diagram alur supaya user bisnis dan developer bicara dengan acuan yang sama.",
          en: "Writing BRDs, UAT test cases, SKPL/DPPL specs, and process flows so business users and engineers build from the same page.",
        },
      },
      {
        id: "fullstack",
        index: "02",
        title: {
          id: "Aplikasi Web Full-Stack",
          en: "Full-Stack Web Apps",
        },
        description: {
          id: "Memindahkan alur kerja dari Google Sheets atau chat manual ke aplikasi web berbasis Next.js, TypeScript, Flask, Rust (Axum), dan PostgreSQL.",
          en: "Moving fragile spreadsheet and chat workflows into real web apps using Next.js, TypeScript, Flask, Rust (Axum), and PostgreSQL.",
        },
      },
      {
        id: "data",
        index: "03",
        title: {
          id: "Data Analytics & BI Dashboard",
          en: "Data Analytics & BI",
        },
        description: {
          id: "Membersihkan data mentah lewat Python, SQL, DuckDB, atau Excel, lalu merangkumnya ke dashboard Tableau, Power BI, atau Streamlit.",
          en: "Cleaning raw tables with Python, SQL, DuckDB, and Excel, then shaping them into interactive Tableau, Power BI, and Streamlit views.",
        },
      },
      {
        id: "ml",
        index: "04",
        title: {
          id: "Machine Learning Terapan",
          en: "Applied Machine Learning",
        },
        description: {
          id: "Eksperimen terukur untuk deteksi anomali sensor time-series (LSTM-Autoencoder), klasifikasi SVM, dan peramalan harga jangka pendek.",
          en: "Practical modeling for time-series sensor anomaly detection (LSTM-Autoencoder), SVM classification, and short-horizon price forecasting.",
        },
      },
    ] as ValuePillar[],
    workflow: [
      {
        step: "01",
        title: {
          id: "Petakan Alur Nyatanya Dulu",
          en: "Trace the Real Workflow First",
        },
        description: {
          id: "Sebelum menyentuh kode, saya cek siapa yang memakai data, di mana bottleneck manualnya, lalu kunci aturan bisnisnya lewat flowchart dan dokumen spesifikasi.",
          en: "Before writing code, I map who touches the data, where the manual bottlenecks sit, and lock down edge cases in flowcharts and written specs.",
        },
      },
      {
        step: "02",
        title: {
          id: "Uji Data & Logika di Kasus Pinggiran",
          en: "Test Data & Edge Cases Early",
        },
        description: {
          id: "Baik itu rasio konversi lamaran, bentrok jam booking, maupun threshold anomali baterai, angkanya harus diuji lewat skenario UAT dan data riil.",
          en: "Whether it's room booking overlaps, status conversion math, or battery voltage thresholds, the logic gets checked against real test scenarios.",
        },
      },
      {
        step: "03",
        title: {
          id: "Rilis Antarmuka yang Langsung Dipahami",
          en: "Ship Interfaces People Don't Fight",
        },
        description: {
          id: "Aplikasi internal maupun dashboard BI dianggap selesai kalau user non-teknis bisa langsung memakainya tanpa perlu bolak-balik bertanya.",
          en: "An internal tool or BI dashboard is done when non-technical staff can run their daily tasks without needing a developer standing next to them.",
        },
      },
    ] as WorkflowStep[],
    languages: [
      {
        name: { id: "Bahasa Indonesia", en: "Indonesian" },
        level: { id: "Penutur asli (Native)", en: "Native" },
      },
      {
        name: { id: "Bahasa Inggris", en: "English" },
        level: { id: "Menengah (kerja & dokumentasi teknis)", en: "Intermediate (working & technical docs)" },
      },
    ],
    softSkills: {
      id: [
        "Teliti di detail & edge-case",
        "Penulisan dokumen teknis rapi",
        "Komunikasi user bisnis - developer",
        "Pemecahan masalah terstruktur",
        "Koordinasi lintas fungsi",
      ],
      en: [
        "Detail & edge-case rigor",
        "Clear technical writing",
        "Business-to-engineering translation",
        "Structured problem solving",
        "Cross-team coordination",
      ],
    },
    quickFacts: [
      {
        value: "3.80 / 4.00",
        label: { id: "IPK S1 Informatika", en: "Informatics GPA" },
        detail: { id: "Telkom University Purwokerto", en: "Telkom University Purwokerto" },
      },
      {
        value: "2",
        label: { id: "Magang Industri & Instansi", en: "Industry & Gov Internships" },
        detail: { id: "PT Rekayasa Industri & Kominfo", en: "PT Rekayasa Industri & Kominfo" },
      },
      {
        value: "10",
        label: { id: "Projek & Studi Kasus", en: "Projects & Case Studies" },
        detail: { id: "Enterprise, SaaS, BI & Riset ML", en: "Enterprise, SaaS, BI & ML Research" },
      },
      {
        value: "5",
        label: { id: "Repositori Publik Aktif", en: "Public GitHub Repositories" },
        detail: { id: "Next.js, Flask, Rust, Streamlit", en: "Next.js, Flask, Rust, Streamlit" },
      },
    ] as QuickFact[],
    targetTracks: [
      "Junior Full-Stack Developer",
      "IT Business Analyst / System Analyst",
      "Data Analyst / BI Analyst",
      "Data Scientist / Junior ML Engineer",
    ],
    cvFiles: {
      id: {
        ats: "/cv/CV-Khoirul-Fazri-ID.pdf",
        corporate: "/cv/CV-Khoirul-Fazri-Corporate-ID.pdf",
      },
      en: {
        ats: "/cv/CV-Khoirul-Fazri-EN.pdf",
        corporate: "/cv/CV-Khoirul-Fazri-Corporate-EN.pdf",
      },
    },
  },

  contacts: {
    email: "khoirulfazri16@gmail.com",
    whatsappNumber: "6285221393477",
    whatsappDisplay: "+62 852-2139-3477",
    linkedin: "https://linkedin.com/in/khoirul-fazri-nurrokhman",
    linkedinDisplay: "linkedin.com/in/khoirul-fazri-nurrokhman",
    github: "https://github.com/KhoirulFazri",
    githubDisplay: "github.com/KhoirulFazri",
  },

  education: {
    institution: "Telkom University Purwokerto",
    location: "Purwokerto, Indonesia",
    degree: {
      id: "S1 Teknik Informatika",
      en: "Bachelor of Informatics Engineering",
    },
    period: "2022 - 2026",
    gpa: "3.80 / 4.00",
    thesis: {
      id: "Deteksi Anomali Tegangan Baterai Berbasis LSTM-Autoencoder untuk Sistem Monitoring Panel Surya pada Megadata ISP Banjarsari",
      en: "LSTM-Autoencoder-Based Battery Voltage Anomaly Detection for a Solar Panel Monitoring System at Megadata ISP Banjarsari",
    },
    certificate: {
      title: {
        id: "Sertifikat Kerja Praktik Data Science",
        en: "Data Science Internship Certificate",
      },
      issuer: "Dinas Kominfo Kabupaten Banyumas",
      year: "2025",
      url: "https://drive.google.com/file/d/1WR18Si9A42RwGynTkhbFAsjqBvA4N2k7/view?usp=sharing",
    },
  },

  skills: [
    {
      id: "fullstack",
      code: "01",
      label: { id: "Full-Stack & Web Development", en: "Full-Stack & Web Development" },
      description: {
        id: "Antarmuka web, REST API, autentikasi, dan database relasional.",
        en: "Web frontends, REST APIs, authentication, and relational databases.",
      },
      items: [
        { name: "Next.js", logo: "/icons/tech/nextjs.svg" },
        { name: "React", logo: "/icons/tech/react.svg" },
        { name: "TypeScript", logo: "/icons/tech/typescript.svg" },
        { name: "JavaScript", logo: "/icons/tech/javascript.svg" },
        { name: "Tailwind CSS", logo: "/icons/tech/tailwindcss.svg" },
        { name: "Flask", logo: "/icons/tech/flask.svg", darkInvert: true },
        { name: "Rust (Axum)", logo: "/icons/tech/rust.svg", darkInvert: true },
        { name: "Java (OOP)", logo: "/icons/tech/java.svg" },
        { name: "HTML5", logo: "/icons/tech/html5.svg" },
        { name: "CSS3", logo: "/icons/tech/css3.svg" },
        { name: "PostgreSQL", logo: "/icons/tech/postgresql.svg" },
        { name: "MySQL", logo: "/icons/tech/mysql.svg" },
        { name: "Git", logo: "/icons/tech/git.svg" },
        { name: "GitHub", logo: "/icons/tech/github.svg", darkInvert: true },
      ],
    },
    {
      id: "data-ml",
      code: "02",
      label: { id: "Data Analytics, BI & Machine Learning", en: "Data Analytics, BI & Machine Learning" },
      description: {
        id: "Query analitik, pembersihan data, visualisasi BI, dan model prediktif.",
        en: "Analytical queries, data wrangling, BI dashboards, and predictive models.",
      },
      items: [
        { name: "Python", logo: "/icons/tech/python.svg" },
        { name: "Pandas", logo: "/icons/tech/pandas.svg" },
        { name: "NumPy", logo: "/icons/tech/numpy.svg" },
        { name: "Scikit-learn", logo: "/icons/tech/scikitlearn.svg" },
        { name: "DuckDB", logo: "/icons/tech/duckdb.svg" },
        { name: "Tableau", logo: "/icons/tech/tableau.svg" },
        { name: "Power BI", logo: "/icons/tech/powerbi.svg" },
        { name: "Plotly", logo: "/icons/tech/plotly.svg" },
        { name: "Streamlit", logo: "/icons/tech/streamlit.svg" },
        { name: "Microsoft Excel", logo: "/icons/tech/excel.svg" },
        { name: "Google Sheets", logo: "/icons/tech/gsheets.svg" },
        { name: "LSTM-Autoencoder", isConcept: true },
        { name: "SVM Classification", isConcept: true },
        { name: "Time-Series Forecasting", isConcept: true },
      ],
    },
    {
      id: "ba-docs",
      code: "03",
      label: { id: "IT Business Analysis & Dokumentasi", en: "IT Business Analysis & Documentation" },
      description: {
        id: "Spesifikasi kebutuhan bisnis, pemodelan alur, pengujian UAT, dan prototipe UI.",
        en: "Requirements specs, process modeling, UAT verification, and UI prototyping.",
      },
      items: [
        { name: "Figma", logo: "/icons/tech/figma.svg" },
        { name: "Draw.io", logo: "/icons/tech/drawio.svg" },
        { name: "Trello", logo: "/icons/tech/trello.svg" },
        { name: "BRD & SKPL / DPPL", isConcept: true },
        { name: "UAT Scenarios & Testing", isConcept: true },
        { name: "Business Process Modeling", isConcept: true },
        { name: "UML & Flowcharts", isConcept: true },
        { name: "Milestone Tracking", isConcept: true },
      ],
    },
    {
      id: "ai-automation",
      code: "04",
      label: { id: "AI Workflow & Otomasi", en: "AI Workflow & Automation" },
      description: {
        id: "Riset cepat, drafting dokumen teknis, prototyping berbantuan LLM, dan bot notifikasi.",
        en: "Fast research, technical drafting, LLM-assisted prototyping, and bot automation.",
      },
      items: [
        { name: "Google Gemini", logo: "/icons/tech/gemini.svg" },
        { name: "Claude", logo: "/icons/tech/claude.svg" },
        { name: "ChatGPT / OpenAI", logo: "/icons/tech/chatgpt.svg", darkInvert: true },
        { name: "Telegram Bot", logo: "/icons/tech/telegram.svg" },
        { name: "LLM-Assisted Prototyping", isConcept: true },
        { name: "Spreadsheet-to-Web Migration", isConcept: true },
      ],
    },
  ] as SkillGroup[],

  experience: [
    {
      id: "rekind",
      company: "PT Rekayasa Industri (Rekind)",
      role: {
        id: "Junior IT Business Analyst (Magang)",
        en: "Junior IT Business Analyst (Intern)",
      },
      period: {
        id: "Sep 2026 - Sekarang",
        en: "Sep 2026 - Present",
      },
      location: "Jakarta, Indonesia",
      workMode: "On-site",
      summary: {
        id: "Bekerja langsung di antara divisi bisnis dan tim engineering pada modul enterprise EPC, sambil membangun beberapa aplikasi web internal untuk memangkas proses manual berbasis spreadsheet.",
        en: "Working between business divisions and engineering on enterprise EPC modules, while shipping internal web apps that replace manual spreadsheet workflows.",
      },
      bullets: {
        id: [
          "Menulis Business Requirement Documents (BRD), skenario User Acceptance Testing (UAT), dan pembaruan User Manual bersama developer untuk modul Subcontracting, Tender, Master, serta E-PRO.",
          "Merancang tracker program berbasis tahapan (Milestone Stages) bagi divisi Business Transformation supaya status tiap inisiatif bisa dilacak per fase, bukan hanya lewat rekap mingguan.",
          "Membangun sendiri portal Rekinnovation 2027: memindahkan penyimpanan dari Google Sheets ke database relasional, lengkap dengan RBAC Admin/User, MFA, serta Admin CMS mandiri.",
          "Merilis dua perangkat internal tambahan: Roomify (Flask + PostgreSQL) untuk jadwal peminjaman ruang rapat dan Onboarding Developer untuk merapikan permintaan akses repo maupun database.",
          "Memakai React, Next.js, dan LLM (Gemini, Claude, ChatGPT) untuk mempercepat pembuatan prototipe fungsional saat diskusi kebutuhan dengan user.",
        ],
        en: [
          "Write Business Requirement Documents (BRDs), User Acceptance Testing (UAT) scripts, and updated User Manuals with developers across Subcontracting, Tender, Master, and E-PRO modules.",
          "Designed a stage-gated program tracker (Milestone Stages) for the Business Transformation division so initiative owners can track progress phase by phase.",
          "Independently built the Rekinnovation 2027 portal upgrade, replacing a Google Sheets + Apps Script setup with a relational database, Admin/User RBAC, MFA, and a self-service Admin CMS.",
          "Shipped two smaller internal tools: Roomify (Flask + PostgreSQL) for meeting room reservations and Onboarding Developer to standardize repository and database access requests.",
          "Pair React and Next.js with LLM tooling in daily analysis work to turn rough stakeholder requests into working prototypes quickly.",
        ],
      },
      techStack: ["React", "Next.js", "Flask", "PostgreSQL", "BRD & UAT", "UML", "Apps Script"],
      photos: [
        {
          src: "/images/experience/rekind/rekind-1.jpg",
          caption: {
            id: "Aktivitas magang Junior IT Business Analyst di PT Rekayasa Industri, Jakarta",
            en: "Junior IT Business Analyst internship at PT Rekayasa Industri, Jakarta",
          },
        },
        {
          src: "/images/experience/rekind/rekind-2.jpg",
          caption: {
            id: "Lingkungan kerja tim di kantor pusat PT Rekayasa Industri",
            en: "Office workspace at PT Rekayasa Industri headquarters",
          },
        },
        {
          src: "/images/experience/rekind/rekind-3.jpg",
          caption: {
            id: "Dokumentasi kegiatan selama magang di Rekind",
            en: "On-site internship documentation at Rekind",
          },
        },
      ],
    },
    {
      id: "kominfo",
      company: "Dinas Kominfo Kabupaten Banyumas",
      role: {
        id: "Data Science Intern (Kerja Praktik)",
        en: "Data Science Intern",
      },
      period: {
        id: "Jun 2025 - Agu 2025",
        en: "Jun 2025 - Aug 2025",
      },
      location: "Banyumas, Indonesia",
      workMode: "On-site",
      summary: {
        id: "Membangun alur prediksi harga pangan 7 hari dan antarmuka monitoring SIHARGA untuk 37 komoditas daerah di Kabupaten Banyumas.",
        en: "Built a 7-day food price forecasting pipeline and the SIHARGA monitoring interface covering 37 regional commodities in Banyumas Regency.",
      },
      bullets: {
        id: [
          "Menyiapkan pipeline data historis harga bahan pokok mulai dari pembersihan nilai kosong, pelatihan model time-series 7 hari, sampai pengujian error prediksi.",
          "Merancang halaman daftar 37 komoditas, grafik perbandingan harga harian, dan jendela detail proyeksi harga di aplikasi web SIHARGA.",
          "Menyederhanakan keluaran model menjadi indikator praktis (jumlah hari naik, hari turun, dan rata-rata harga minggu depan) supaya langsung terbaca oleh staf dinas non-teknis.",
        ],
        en: [
          "Cleaned historical staple-food price logs and trained a 7-day forecasting pipeline, handling missing daily entries and evaluating prediction error.",
          "Designed the 37-commodity overview, historical price trend charts, and 7-day forecast breakdown inside the SIHARGA web dashboard.",
          "Turned raw model outputs into plain indicators (projected up days, down days, and weekly average price) that non-technical regional staff could read immediately.",
        ],
      },
      techStack: ["Python", "Machine Learning", "Data Cleaning", "Time-Series", "Web Dashboard"],
      photos: [
        {
          src: "/images/experience/kominfo/kominfo-1.jpg",
          caption: {
            id: "Dokumentasi Kerja Praktik di Dinas Kominfo Kabupaten Banyumas",
            en: "Internship team photo at Dinas Kominfo Kabupaten Banyumas",
          },
        },
        {
          src: "/images/experience/kominfo/kominfo-2.jpg",
          caption: {
            id: "Presentasi hasil proyek SIHARGA bersama pembimbing dan tim",
            en: "Presenting the SIHARGA forecasting dashboard to the team",
          },
        },
        {
          src: "/images/experience/kominfo/kominfo-3.jpg",
          caption: {
            id: "Sesi diskusi teknis selama pengembangan SIHARGA",
            en: "Working session during SIHARGA development",
          },
        },
        {
          src: "/images/experience/kominfo/kominfo-4.jpg",
          caption: {
            id: "Koordinasi lapangan dan dokumentasi tim Kominfo Banyumas",
            en: "Field coordination and team documentation in Banyumas",
          },
        },
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      slug: "rekinnovation-2027",
      title: "Rekinnovation 2027 Portal",
      period: "2026",
      organization: {
        id: "PT Rekayasa Industri (Internal Enterprise)",
        en: "PT Rekayasa Industri (Internal Enterprise)",
      },
      category: "enterprise",
      featured: true,
      summary: {
        id: "Perombakan portal kompetisi inovasi internal dari Google Sheets ke database relasional, dilengkapi RBAC, MFA, Admin CMS mandiri, dan leaderboard juri.",
        en: "Rebuilt an internal corporate innovation portal off Google Sheets onto a relational database with RBAC, MFA, a self-service Admin CMS, and live jury scoring.",
      },
      caseStudy: {
        problem: {
          id: "Versi lama portal inovasi tahunan bertumpu pada Google Sheets dan Apps Script. Saat submit proposal menumpuk menjelang tenggat, akses melambat, jejak perubahan sulit dilacak, dan panitia harus meminta developer mengubah kode setiap kali ganti tema atau jadwal acara.",
          en: "The older annual innovation portal ran on Google Sheets and Apps Script. Heavy deadline traffic slowed it down, audit trails were thin, and organizers had to ask a developer to edit code every time an event theme or deadline changed.",
        },
        role: {
          id: "Pengembang tunggal (Full-Stack & IT BA Intern). Merancang skema database relasional, aturan hak akses Admin/User, alur MFA, CMS pengaturan acara, hingga halaman penjurian.",
          en: "Sole developer and IT BA Intern. Designed the relational schema, Admin/User access rules, MFA flow, event configuration CMS, and jury scoring views from scratch.",
        },
        challenge: {
          id: "Menggabungkan keamanan akun internal (MFA aplikasi autentikator + pemisahan hak akses peserta, panitia, dan juri) serta penguncian tenggat otomatis, tapi panel CMS-nya tetap cukup sederhana untuk dioperasikan panitia non-teknis.",
          en: "Enforcing authenticator-app MFA, strict role separation across participants, organizers, and judges, and automatic deadline cutoffs without making the Admin CMS intimidating for non-technical staff.",
        },
        outcome: {
          id: "Panitia kini bisa mengganti tema tahunan, tagline, dan batas waktu pendaftaran sendiri lewat Admin CMS tanpa menyentuh kode. Seluruh pengajuan proposal, arsip lintas tahun, galeri voting poster, dan skor juri berjalan stabil di database relasional.",
          en: "Organizers now update event themes, active years, and submission cutoffs themselves in the Admin CMS with zero code edits. Proposal uploads, multi-year archives, poster voting, and jury leaderboards all run off a relational database.",
        },
      },
      highlights: {
        id: [
          "Migrasi penuh penyimpanan data dari Google Sheets + Apps Script ke database relasional.",
          "Autentikasi internal menggunakan Role-Based Access Control (Admin/User) dan Multi-Factor Authentication (MFA).",
          "Admin CMS mandiri untuk mengatur tema acara, tahun aktif, pengumuman, dan penutupan submit otomatis.",
          "Modul submit proposal dengan penomoran ID otomatis, arsip pencarian inovasi, voting poster, dan klasemen nilai juri.",
        ],
        en: [
          "Replaced the legacy Google Sheets + Apps Script backend with a structured relational database.",
          "Added Role-Based Access Control (Admin/User) paired with authenticator-app Multi-Factor Authentication (MFA).",
          "Built a self-service Admin CMS for updating event themes, active years, and automated deadline cutoffs.",
          "Included proposal file uploads with auto-generated IDs, searchable innovation archives, poster voting, and live jury rankings.",
        ],
      },
      techStack: ["React", "Next.js", "JavaScript", "Relational DB", "RBAC & MFA", "Admin CMS"],
      images: [
        {
          src: "/images/projects/rekinnovation/preview.png",
          caption: {
            id: "Tampilan arsitektur dan modul utama Rekinnovation 2027 (Admin CMS, Pipeline Proposal, dan Jury Leaderboard)",
            en: "Interface and module overview of Rekinnovation 2027 (Admin CMS, Proposal Pipeline, and Jury Leaderboard)",
          },
        },
      ],
      links: {
        confidentialNote: {
          id: "Sistem internal PT Rekayasa Industri (repositori & akses produksi tertutup).",
          en: "Internal system at PT Rekayasa Industri (repository and live deployment are private).",
        },
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "jobtracker-saas",
      title: "JobTracker SaaS",
      period: "2026",
      organization: {
        id: "Proyek SaaS Personal",
        en: "Personal Full-Stack SaaS",
      },
      category: "fullstack",
      featured: true,
      summary: {
        id: "Aplikasi web pelacak lamaran kerja multi-user dengan tabel riwayat transisi status, jadwal interview bertahap, deteksi Ghosted 30 hari, dan penyimpanan versi CV.",
        en: "Multi-user job application tracker featuring a dedicated status-transition log, multi-round interview schedules, 30-day Ghosted prompts, and a CV version vault.",
      },
      caseStudy: {
        problem: {
          id: "Mencatat puluhan lamaran kerja di spreadsheet cepat berantakan. Jadwal tes sering terlewat, versi CV yang dikirim lupa dicatat, dan rasio panggilan interview jadi meleset kalau lamaran yang sudah sempat interview berakhir dengan status Rejected.",
          en: "Tracking dozens of job applications in a spreadsheet breaks down fast. Interview dates slip, you forget which CV version went where, and conversion stats get skewed whenever an interviewed role later ends in rejection.",
        },
        role: {
          id: "Full-Stack Developer. Merancang aturan logika status, skema Neon PostgreSQL, autentikasi Better Auth, penyimpanan berkas Vercel Blob, serta tampilan Kanban dan List.",
          en: "Full-Stack Developer. Built the status logic, Neon PostgreSQL schema, Better Auth sessions, Vercel Blob file storage, and responsive Kanban/List views.",
        },
        challenge: {
          id: "Menghitung rasio interview dari histori perpindahan status (bukan sekadar membaca kolom status terakhir), menangani banyak tahap jadwal dalam satu lamaran, dan membatasi kuota lamaran aktif per akun secara presisi.",
          en: "Calculating interview conversion from historical status transitions rather than current status alone, supporting multiple interview rounds per application, and enforcing active-application quota rules cleanly.",
        },
        outcome: {
          id: "Aplikasi sudah berjalan publik di Vercel. Setiap perubahan status terekam sejak hari pertama, lamaran tanpa kabar lebih dari 30 hari otomatis ditandai sebagai kandidat Ghosted, dan tiap lamaran terhubung langsung ke file CV yang dipakai.",
          en: "Live on Vercel with per-user data isolation. Every status change is logged chronologically, stale applications past 30 days trigger a Ghosted suggestion, and each entry links directly to the exact CV PDF submitted.",
        },
      },
      highlights: {
        id: [
          "Tampilan papan Kanban di layar desktop dan daftar ringkas di ponsel dengan pemisahan data ketat antar pengguna.",
          "Tabel log transisi status terpisah supaya metrik konversi interview tetap akurat walaupun hasil akhirnya ditolak.",
          "Dukungan banyak jadwal per lamaran (HR, Technical Test, User Interview) serta saran status Ghosted otomatis setelah 30 hari.",
          "Document Vault berbasis Vercel Blob untuk menyimpan dan menautkan versi CV atau surat lamaran.",
        ],
        en: [
          "Desktop Kanban board paired with a compact mobile list view and strict per-user row isolation.",
          "Separate status-history table so interview conversion metrics remain accurate even after a final rejection.",
          "Multi-stage interview scheduling (HR screen, technical test, user round) plus 30-day Ghosted suggestions.",
          "Vercel Blob Document Vault linking specific CV and cover letter versions to each application.",
        ],
      },
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Neon PostgreSQL", "Better Auth", "Vercel Blob"],
      images: [
        {
          src: "/images/projects/jobtracker/preview.png",
          caption: {
            id: "Halaman utama JobTracker SaaS yang berjalan di Vercel (jobtracker-khoirul.vercel.app)",
            en: "Live JobTracker SaaS landing page deployed on Vercel (jobtracker-khoirul.vercel.app)",
          },
        },
      ],
      links: {
        demo: "https://jobtracker-khoirul.vercel.app/",
        github: "https://github.com/KhoirulFazri/JobTracker",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "siharga-kominfo",
      title: "SIHARGA: Monitoring & Prediksi Harga Pangan",
      period: "2025",
      organization: {
        id: "Dinas Kominfo Kabupaten Banyumas",
        en: "Dinas Kominfo Kabupaten Banyumas",
      },
      category: "data-bi",
      featured: true,
      summary: {
        id: "Dashboard pemantauan 37 komoditas pangan Kabupaten Banyumas dengan grafik harga historis, proyeksi machine learning 7 hari, dan halaman admin pembaruan data.",
        en: "Regional price dashboard tracking 37 food commodities in Banyumas Regency with historical trend charts, 7-day ML forecasts, and an admin update portal.",
      },
      caseStudy: {
        problem: {
          id: "Data harga pasar harian sebenarnya sudah dikumpulkan rutin, tapi hanya berhenti sebagai catatan masa lalu. Pengambil kebijakan daerah belum punya gambaran proyeksi seminggu ke depan saat harga komoditas mulai bergerak naik.",
          en: "Daily market prices were already being recorded, but only as backward-looking tables. Regional staff had no short-term projection window when staple prices started climbing.",
        },
        role: {
          id: "Data Science Intern. Membersihkan data historis komoditas, melatih model peramalan 7 hari ke depan, menghubungkan hasilnya ke antarmuka web SIHARGA, dan menyusun ringkasan metrik bagi staf dinas.",
          en: "Data Science Intern. Cleaned historical commodity records, trained the 7-day forecasting pipeline, integrated outputs into the SIHARGA web UI, and shaped the summary indicators for local officials.",
        },
        challenge: {
          id: "Pola gejolak harga beras, daging ayam, bawang, dan cabai sangat berbeda satu sama lain. Angka prediksi mentah saja tidak cukup tanpa konteks selisih harian dan arah tren yang mudah dicerna.",
          en: "Rice, poultry, shallots, and chili move on very different volatility patterns. Showing raw predicted numbers alone wasn't useful without clear day-over-day deltas and trend summaries.",
        },
        outcome: {
          id: "SIHARGA merangkum 37 komoditas pangan daerah dalam satu dashboard: grafik riwayat harga, modal prediksi 7 hari lengkap dengan persentase naik/turun harian, hitungan hari naik vs turun, serta rata-rata harga proyeksi.",
          en: "SIHARGA brought 37 regional commodities into one dashboard combining historical price curves with a 7-day forecast modal that breaks down daily percentage shifts, up/down day counts, and projected weekly averages.",
        },
      },
      highlights: {
        id: [
          "Pemantauan harga untuk 37 komoditas bahan pokok strategis disertai perbandingan terhadap hari sebelumnya.",
          "Jendela prediksi Machine Learning 7 hari ke depan lengkap dengan persentase selisih harga per hari.",
          "Kartu ringkasan cepat jumlah hari naik, hari turun, dan rata-rata harga proyeksi bagi tim pemantau daerah.",
          "Portal Admin Login terpisah untuk input dan pemeliharaan data harga pasar berkala.",
        ],
        en: [
          "Tracks 37 staple food commodities with historical trend lines and day-over-day price deltas.",
          "7-day Machine Learning forecast modal displaying daily projected prices and percentage movements.",
          "Plain-language summary cards counting upward days, downward days, and projected average price.",
          "Separate Admin Login portal for routine market price entry and dataset maintenance.",
        ],
      },
      techStack: ["Python", "Machine Learning", "Time-Series", "Web Dashboard", "Data Visualization"],
      images: [
        {
          src: "/images/projects/siharga/prediction.png",
          caption: {
            id: "Jendela Prediksi Harga 7 hari untuk komoditas Bawang Bombai pada sistem SIHARGA",
            en: "7-day ML price forecast modal for shallots (Bawang Bombai) inside SIHARGA",
          },
        },
        {
          src: "/images/projects/siharga/commodities.png",
          caption: {
            id: "Halaman Daftar 37 Komoditas dan grafik riwayat harga bahan pokok",
            en: "37-commodity directory and historical staple price trend view",
          },
        },
        {
          src: "/images/projects/siharga/login.png",
          caption: {
            id: "Halaman Admin Login SIHARGA untuk petugas pengelola data",
            en: "SIHARGA Admin Login screen for regional data operators",
          },
        },
      ],
      links: {
        confidentialNote: {
          id: "Sistem internal instansi pemerintah daerah (Dinas Kominfo Kabupaten Banyumas).",
          en: "Regional government internal deployment (Dinas Kominfo Kabupaten Banyumas).",
        },
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "battery-anomaly-lstm",
      title: "Deteksi Anomali Tegangan Baterai Surya (Tugas Akhir)",
      period: "2025 - 2026",
      organization: {
        id: "Tugas Akhir S1 - Megadata ISP Banjarsari",
        en: "Undergraduate Thesis - Megadata ISP Banjarsari",
      },
      category: "ml",
      featured: true,
      summary: {
        id: "Model LSTM-Autoencoder untuk mendeteksi anomali tegangan baterai panel surya lewat ambang reconstruction error (MAE Loss) pada 3.819 sampel telemetri ISP.",
        en: "LSTM-Autoencoder model detecting solar battery voltage anomalies via MAE reconstruction loss thresholding across 3,819 ISP telemetry test samples.",
      },
      caseStudy: {
        problem: {
          id: "Pada infrastruktur panel surya Megadata ISP Banjarsari, drop atau lonjakan tegangan baterai kerap baru ketahuan sesudah perangkat jaringan terdampak, sebab log sensor time-series tidak mungkin diawasi manual sepanjang hari.",
          en: "At Megadata ISP Banjarsari, abnormal drops or spikes in solar battery voltage often went unnoticed until network equipment felt the impact, because watching continuous sensor logs by eye isn't realistic.",
        },
        role: {
          id: "Peneliti utama & pengembang model (Tugas Akhir). Menangani eksplorasi data sensor, windowing sekuensial, arsitektur LSTM-Autoencoder, kalibrasi garis ambang MAE Loss, dan evaluasi klasifikasi.",
          en: "Lead researcher and ML developer (undergraduate thesis). Handled sensor EDA, sequence windowing, LSTM-Autoencoder architecture, MAE threshold calibration, and evaluation.",
        },
        challenge: {
          id: "Data tegangan bersifat sekuensial dan sangat timpang: pada data uji terdapat 3.628 sampel kondisi normal berbanding 191 sampel anomali. Salah menaruh threshold sedikit saja langsung memicu banjir false alarm.",
          en: "Voltage readings are sequential and heavily imbalanced: the test split held 3,628 normal windows against 191 anomalous ones. Setting the reconstruction threshold too tight floods operators with false alarms.",
        },
        outcome: {
          id: "Pendekatan reconstruction error berbasis MAE Loss memisahkan pola tegangan normal dan anomali secara konsisten pada 3.819 sampel uji, lengkap dengan Confusion Matrix, Classification Report, dan notebook eksperimen terbuka di Colab.",
          en: "MAE reconstruction-loss thresholding separated normal operation from voltage anomalies cleanly across all 3,819 test samples, backed by full Confusion Matrix diagnostics and a reproducible Google Colab notebook.",
        },
      },
      highlights: {
        id: [
          "Pengolahan data telemetri tegangan baterai panel surya riil dari Megadata ISP Banjarsari.",
          "Pendeteksian titik anomali berbasis kurva reconstruction error (MAE Loss) dan garis threshold terkalibrasi.",
          "Pengujian pada 3.819 sampel evaluasi (3.628 normal dan 191 anomali) menggunakan Confusion Matrix & Classification Report.",
          "Seluruh tahapan kode dan grafik evaluasi dapat dijalankan ulang di Google Colab.",
        ],
        en: [
          "Trained and evaluated on real solar battery telemetry collected from Megadata ISP Banjarsari.",
          "Flagged voltage anomalies using calibrated MAE reconstruction-error thresholding over time.",
          "Validated across 3,819 test samples (3,628 normal, 191 anomalous) with Confusion Matrix and Classification Report.",
          "Full training and evaluation notebook published on Google Colab.",
        ],
      },
      techStack: ["Python", "LSTM-Autoencoder", "TensorFlow / Keras", "Pandas", "Scikit-learn", "Matplotlib"],
      images: [
        {
          src: "/images/projects/ta/anomaly-loss.png",
          caption: {
            id: "Plot MAE Loss sepanjang waktu dengan garis ambang batas dan titik anomali tegangan",
            en: "MAE Loss timeline showing the calibrated threshold and detected voltage anomaly points",
          },
        },
        {
          src: "/images/projects/ta/confusion-matrix.png",
          caption: {
            id: "Confusion Matrix evaluasi model pada 3.628 sampel normal dan 191 sampel anomali",
            en: "Confusion Matrix across 3,628 normal samples and 191 anomaly samples",
          },
        },
        {
          src: "/images/projects/ta/report.png",
          caption: {
            id: "Classification Report hasil pengujian pada total 3.819 sampel",
            en: "Classification Report across all 3,819 evaluation samples",
          },
        },
      ],
      links: {
        externalLabel: { id: "Notebook Colab", en: "Colab Notebook" },
        externalUrl: "https://colab.research.google.com/drive/1ZeDTHX--pG6IzGYkmLM-6XSIMQVy5oMG",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "roomify-booking",
      title: "Roomify: Peminjaman Ruang Rapat",
      period: "2026",
      organization: {
        id: "PT Rekayasa Industri (Internal Tool)",
        en: "PT Rekayasa Industri (Internal Tool)",
      },
      category: "fullstack",
      summary: {
        id: "Aplikasi web ringan berbasis Python Flask dan PostgreSQL untuk mencatat jadwal ruang rapat terpusat dan menolak jam pinjam yang saling bertabrakan.",
        en: "Flask and PostgreSQL meeting room booking app that centralizes office room schedules and blocks overlapping reservations.",
      },
      caseStudy: {
        problem: {
          id: "Peminjaman ruang rapat yang masih dikoordinasikan lewat chat grup sering berujung dua tim datang ke ruangan yang sama pada jam yang beririsan.",
          en: "Coordinating meeting rooms through group chats meant two teams regularly showed up at the same door for overlapping slots.",
        },
        role: {
          id: "Full-Stack Developer. Menulis backend Flask, tabel ruangan dan reservasi di PostgreSQL, pengecekan irisan jam pinjam, serta deployment ke Vercel.",
          en: "Full-Stack Developer. Built the Flask routes, PostgreSQL room and reservation tables, time-overlap validation, and Vercel deployment.",
        },
        challenge: {
          id: "Menjaga validasi bentrok rentang waktu tetap rapat di level query database sambil mempertahankan antarmuka sepraktis formulir satu layar.",
          en: "Catching every partial time-slot overlap cleanly in PostgreSQL while keeping booking fast enough to finish on a single screen.",
        },
        outcome: {
          id: "Karyawan bisa langsung melihat slot kosong per ruangan dan memesan jadwal tanpa risiko tumpuk jam. Repositori kode dibuka publik di GitHub.",
          en: "Staff can check open room slots at a glance and book without double-scheduling. Source code is published openly on GitHub.",
        },
      },
      highlights: {
        id: [
          "Backend Python Flask dengan penyimpanan jadwal relasional di PostgreSQL.",
          "Validasi irisan jam mulai dan jam selesai untuk mencegah double-booking antar divisi.",
          "Kode sumber terbuka di GitHub dan terhubung ke deployment Vercel.",
        ],
        en: [
          "Python Flask backend backed by PostgreSQL tables for rooms and time slots.",
          "Start/end time overlap checks preventing double-bookings across teams.",
          "Open-source codebase on GitHub paired with a Vercel deployment.",
        ],
      },
      techStack: ["Python", "Flask", "PostgreSQL", "HTML5 / CSS3", "Vercel"],
      images: [
        {
          src: "/images/projects/roomify/preview.png",
          caption: {
            id: "Tampilan jadwal dan form peminjaman ruang rapat pada aplikasi Roomify",
            en: "Room schedule and reservation view in Roomify (Flask + PostgreSQL)",
          },
        },
      ],
      links: {
        demo: "https://roomify-khoirul-l.vercel.app",
        github: "https://github.com/KhoirulFazri/Roomify",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "ev-data-analysis",
      title: "Electric Vehicle Population BI Dashboard",
      period: "2025 - 2026",
      organization: {
        id: "Portofolio Data Analytics & BI",
        en: "Data Analytics & BI Portfolio",
      },
      category: "data-bi",
      summary: {
        id: "Dashboard Tableau Public yang membedah 150.422 data kendaraan listrik dari sisi pertumbuhan tahun model, peta sebaran state, rasio BEV vs PHEV, dan merek dominan.",
        en: "Tableau Public dashboard exploring 150,422 registered electric vehicles across model years, state geography, BEV vs PHEV split, and top automakers.",
      },
      caseStudy: {
        problem: {
          id: "Tabel mentah berisi 150.422 baris registrasi kendaraan listrik sulit dipakai menjawab pertanyaan cepat tentang pangsa BEV vs PHEV, kelayakan insentif CAFV, maupun konsentrasi merek per wilayah.",
          en: "A raw 150,422-row vehicle registration table makes it painful to answer quick questions on BEV vs PHEV share, CAFV incentive eligibility, or regional brand concentration.",
        },
        role: {
          id: "Data Analyst & BI Developer. Merapikan data memakai Python, SQL, dan Excel, lalu menyusun tata letak visual interaktifnya di Tableau Public.",
          en: "Data Analyst & BI Developer. Cleaned and shaped the dataset with Python, SQL, and Excel, then designed and published the interactive Tableau Public workbook.",
        },
        challenge: {
          id: "Menempatkan enam komponen analitik (kartu KPI, kurva tahun model, peta state, peringkat Top 15 pabrikan, komposisi CAFV, dan rincian model) dalam satu layar tanpa terasa sesak.",
          en: "Fitting six linked views (KPI strip, model-year curve, state map, Top 15 makers, CAFV breakdown, and model table) onto one canvas without visual clutter.",
        },
        outcome: {
          id: "Dashboard publik merangkum 150.422 unit EV (77,6% BEV / 22,4% PHEV, jarak tempuh rata-rata 67,83 mil) lengkap dengan filter silang berdasarkan tipe EV, status CAFV, model, dan wilayah.",
          en: "Published on Tableau Public, summarizing 150,422 vehicles (77.6% BEV, 22.4% PHEV, 67.83-mile mean electric range) with cross-filtering by EV type, CAFV status, make, and state.",
        },
      },
      highlights: {
        id: [
          "Cakupan 150.422 baris kendaraan: 116.750 unit BEV (77,6%) dan 33.672 unit PHEV (22,4%).",
          "Kurva adopsi tahun model 2011 sampai 2024 disandingkan dengan peta distribusi geografis.",
          "Parameter Top N merek secara dinamis beserta tabel rincian per tipe model kendaraan.",
        ],
        en: [
          "Covers 150,422 vehicle records: 116,750 BEVs (77.6%) and 33,672 PHEVs (22.4%).",
          "Model-year adoption curve (2011 - 2024) linked directly to a state distribution map.",
          "Dynamic Top N manufacturer control paired with a model-level breakdown table.",
        ],
      },
      techStack: ["Tableau Public", "Python", "SQL", "Microsoft Excel", "Data Cleaning"],
      images: [
        {
          src: "/images/projects/ev/dashboard.png",
          caption: {
            id: "Kanvas Electric Vehicle Data Analysis Dashboard yang dipublikasikan di Tableau Public",
            en: "Full Electric Vehicle Data Analysis Dashboard live on Tableau Public",
          },
        },
      ],
      links: {
        externalLabel: { id: "Tableau Public", en: "Tableau Public" },
        externalUrl: "https://public.tableau.com/shared/DYRX63C4J?:display_count=n&:origin=viz_share_link",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "job-hunter-rust",
      title: "Job-Hunter (Rust & Axum)",
      period: "2026",
      organization: {
        id: "Proyek Full-Stack Personal",
        en: "Personal Full-Stack Project",
      },
      category: "fullstack",
      summary: {
        id: "Aplikasi web pengumpul dan penyaring lowongan kerja dengan backend Rust (Axum) serta database Neon PostgreSQL.",
        en: "Personal job aggregation and filtering web app running on a Rust (Axum) backend and Neon PostgreSQL.",
      },
      caseStudy: {
        problem: {
          id: "Membuka banyak situs lowongan satu per satu setiap pagi lalu mengulang filter posisi yang sama membuang banyak waktu saat sedang aktif mencari kerja.",
          en: "Checking half a dozen job boards every morning and re-entering the same role filters wastes hours during an active job hunt.",
        },
        role: {
          id: "Full-Stack Developer. Membangun layanan API dengan Rust dan Axum, skema penyimpanan di Neon PostgreSQL, halaman login terproteksi, dan alur deploy ke Vercel.",
          en: "Full-Stack Developer. Wrote the Rust (Axum) API handlers, Neon PostgreSQL queries, password-gated web UI, and Vercel deployment config.",
        },
        challenge: {
          id: "Menjaga binary backend Rust tetap ringkas untuk dijalankan di lingkungan serverless sambil mempertahankan pengecekan tipe data yang ketat dari query sampai response.",
          en: "Keeping the Rust backend lean enough for serverless deployment while preserving end-to-end type safety between SQL queries and HTTP handlers.",
        },
        outcome: {
          id: "Berjalan sebagai workspace pencarian kerja pribadi yang terproteksi login di Vercel, dengan kode sumber Rust terbuka di GitHub.",
          en: "Runs live on Vercel behind a personal login gate for daily job triage, with the full Rust source repository public on GitHub.",
        },
      },
      highlights: {
        id: [
          "REST API dan routing backend ditulis dengan Rust menggunakan framework Axum.",
          "Penyimpanan lowongan dan filter memakai database cloud Neon PostgreSQL.",
          "Akses pribadi terproteksi kata sandi di Vercel dengan kode sumber publik di GitHub.",
        ],
        en: [
          "Backend API routes and request handling written in Rust with the Axum web framework.",
          "Persistent job listings and filter state stored in Neon PostgreSQL.",
          "Password-protected live instance on Vercel with open source code on GitHub.",
        ],
      },
      techStack: ["Rust", "Axum", "Neon PostgreSQL", "HTML5 / CSS3", "Vercel"],
      images: [
        {
          src: "/images/projects/jobhunter/preview.png",
          caption: {
            id: "Gambaran arsitektur dashboard dan endpoint Rust (Axum) pada Job-Hunter",
            en: "Dashboard and Rust (Axum) API architecture overview for Job-Hunter",
          },
        },
        {
          src: "/images/projects/jobhunter/login.png",
          caption: {
            id: "Halaman akses terproteksi Job-Hunter di Vercel (job-hunt-id.vercel.app)",
            en: "Password-gated login screen of Job-Hunter on Vercel (job-hunt-id.vercel.app)",
          },
        },
      ],
      links: {
        demo: "https://job-hunt-id.vercel.app",
        github: "https://github.com/KhoirulFazri/Job-Hunter",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "my-ps-rental",
      title: "MYPS: Platform Sewa Konsol Game",
      period: "2024 - 2026",
      organization: {
        id: "Proyek Tim Kampus & Rebuild TypeScript",
        en: "University Team Project & TypeScript Rebuild",
      },
      category: "fullstack",
      summary: {
        id: "Berangkat dari proyek rekayasa perangkat lunak tim 5 orang (PM, SKPL/DPPL, Java, Figma, testing), kemudian ditulis ulang menjadi web app TypeScript di Vercel.",
        en: "Started as a 5-person software engineering project (PM, SKPL/DPPL specs, Java, Figma, testing) before I rebuilt it as a modern TypeScript web app on Vercel.",
      },
      caseStudy: {
        problem: {
          id: "Tempat penyewaan konsol sering mencatat durasi sewa, ketersediaan unit PlayStation, dan data penyewa di buku tulis sehingga stok unit yang sedang kosong tidak langsung terlihat.",
          en: "Small console rental shops still log rental hours, unit availability, and customer details on paper, making it hard to see which units are free right now.",
        },
        role: {
          id: "Project Manager tim beranggotakan 5 orang sekaligus developer. Mengatur pembagian sprint di Trello, menulis dokumen SKPL & DPPL, membuat prototipe Figma, menguji black-box/white-box, lalu menulis ulang versi web TypeScript-nya.",
          en: "Project Manager for a 5-student team and developer. Ran Trello sprints, co-wrote SKPL/DPPL specs, built Figma screens, ran black-box/white-box tests, and later rebuilt the web version in TypeScript.",
        },
        challenge: {
          id: "Menjaga kesesuaian antara spesifikasi formal kampus (SKPL/DPPL) dan kode yang dikerjakan lima orang sekaligus, lalu merombak ulang arsitekturnya agar layak diakses langsung lewat browser.",
          en: "Keeping formal software specs (SKPL/DPPL) aligned with code written across five teammates, then refactoring the whole concept into a clean browser-first TypeScript app.",
        },
        outcome: {
          id: "Versi awal lulus pengujian fungsional tepat jadwal, sementara hasil tulis ulangnya kini tayang publik sebagai web storefront penyewaan konsol di Vercel.",
          en: "The original release passed full testing on schedule, and the TypeScript rebuild now runs publicly as a responsive rental storefront on Vercel.",
        },
      },
      highlights: {
        id: [
          "Siklus kerja lengkap dari papan Trello, dokumen spesifikasi SKPL/DPPL, desain UI Figma, hingga skenario testing.",
          "Ditulis ulang ke TypeScript dan Next.js supaya bisa dicoba langsung di web tanpa instalasi lokal.",
          "Demo publik aktif di Vercel beserta kode sumber di GitHub.",
        ],
        en: [
          "End-to-end SDLC artifacts: Trello board, formal SKPL/DPPL documentation, Figma prototypes, and test suites.",
          "Rewritten in TypeScript and Next.js so anyone can try the booking flow in a browser.",
          "Live storefront hosted on Vercel with public source on GitHub.",
        ],
      },
      techStack: ["TypeScript", "Next.js", "Java (OOP)", "Figma", "SKPL / DPPL", "Trello"],
      images: [
        {
          src: "/images/projects/myps/preview.png",
          caption: {
            id: "Tampilan halaman depan MY.PS Console Rental di Vercel (my-ps-ten.vercel.app)",
            en: "Live storefront of MY.PS Console Rental hosted on Vercel (my-ps-ten.vercel.app)",
          },
        },
      ],
      links: {
        demo: "https://my-ps-ten.vercel.app",
        github: "https://github.com/KhoirulFazri/my-ps",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "climate-co-benefits",
      title: "Climate Co-Benefits Geospatial Explorer",
      period: "2025 - 2026",
      organization: {
        id: "Analitik Data & Geospasial",
        en: "Data & Geospatial Analytics",
      },
      category: "data-bi",
      summary: {
        id: "Aplikasi eksplorasi peta dampak tambahan aksi iklim (kesehatan, ekonomi, lingkungan) berbasis DuckDB in-memory SQL, GeoPandas, Plotly, dan Streamlit.",
        en: "Interactive spatial explorer mapping health, economic, and environmental co-benefits of climate policies with DuckDB, GeoPandas, Plotly, and Streamlit.",
      },
      caseStudy: {
        problem: {
          id: "Dataset spasial manfaat aksi iklim menyimpan banyak dimensi indikator per wilayah, namun format file GIS mentah tidak bisa langsung dibuka atau dibandingkan oleh pembaca non-teknis.",
          en: "Geospatial datasets tracking climate policy co-benefits pack rich regional indicators, but raw GIS files can't be opened or compared easily by non-technical readers.",
        },
        role: {
          id: "Pengembang aplikasi data geospasial. Memproses geometri wilayah dengan GeoPandas dan Shapely, mempercepat agregasi lewat DuckDB, serta merakit peta dan grafik di Streamlit + Plotly.",
          en: "Geospatial data app developer. Processed boundary geometries with GeoPandas and Shapely, ran fast aggregations in DuckDB, and built the Streamlit + Plotly views.",
        },
        challenge: {
          id: "Menjaga pergantian filter indikator dan pemuatan poligon peta tetap ringan di browser tanpa membuat pengguna menunggu query ulang yang lama.",
          en: "Keeping map polygon rendering and multi-indicator filtering snappy without making users wait on sluggish spatial recalculations.",
        },
        outcome: {
          id: "Pengguna dapat memilih wilayah dan membandingkan indikator kesehatan, ekonomi, serta lingkungan secara visual di satu halaman Streamlit, dengan kode terbuka di GitHub.",
          en: "Users can filter regions and compare health, economic, and environmental co-benefit indicators side by side in Streamlit, with full code on GitHub.",
        },
      },
      highlights: {
        id: [
          "Eksekusi query agregasi analitik langsung di memori menggunakan DuckDB SQL.",
          "Pengolahan batas geometri spasial lewat GeoPandas & Shapely yang divisualisasikan dengan Plotly.",
          "Kode sumber lengkap dipublikasikan di repositori GitHub.",
        ],
        en: [
          "Fast in-memory SQL filtering and regional aggregation powered by DuckDB.",
          "Spatial boundary processing via GeoPandas and Shapely rendered interactively with Plotly.",
          "Full Python and Streamlit source available on GitHub.",
        ],
      },
      techStack: ["Python", "Streamlit", "DuckDB", "Plotly", "GeoPandas", "Shapely"],
      images: [
        {
          src: "/images/projects/climate/preview.png",
          caption: {
            id: "Antarmuka peta dan grafik analitik Climate Co-Benefits (Streamlit, DuckDB, Plotly)",
            en: "Spatial map and indicator charts in the Climate Co-Benefits explorer",
          },
        },
      ],
      links: {
        github: "https://github.com/KhoirulFazri/climate-co-benefits",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
    {
      slug: "raisin-classification-svm",
      title: "Klasifikasi Varietas Kismis dengan SVM",
      period: "2024",
      organization: {
        id: "Eksperimen Machine Learning",
        en: "Machine Learning Experiment",
      },
      category: "ml",
      summary: {
        id: "Klasifikasi dua varietas kismis (Besni vs Kecimen) berbasis fitur geometri butir dan eksperimen parameter regularisasi C (1 - 100) pada Support Vector Machine.",
        en: "Binary classification of Besni vs Kecimen raisin grains from morphological features, sweeping SVM regularization parameter C (1 - 100) in Scikit-learn.",
      },
      caseStudy: {
        problem: {
          id: "Membedakan varietas kismis Besni dan Kecimen secara kasat mata mudah keliru karena ukuran panjang sumbu, luas area, dan keliling antar butir saling berdekatan.",
          en: "Sorting Besni from Kecimen raisins by eye is inconsistent because grain area, perimeter, and axis lengths overlap closely between varieties.",
        },
        role: {
          id: "ML Developer. Menjalankan normalisasi fitur morfologi, melatih model SVM, menyapu nilai hyperparameter C dari 1 sampai 100, dan mengevaluasi metrik per kelas.",
          en: "ML Developer. Standardized the morphological features, trained the SVM classifier, swept C values from 1 to 100, and analyzed per-class precision/recall.",
        },
        challenge: {
          id: "Mencari titik regularisasi C yang menaikkan akurasi pada sampel uji tanpa membuat batas keputusan terlalu menghafal data latih (overfitting).",
          en: "Picking a regularization value C that lifts test-set accuracy without overfitting the decision boundary to training noise.",
        },
        outcome: {
          id: "Pada 180 sampel pengujian (95 Besni, 85 Kecimen), model baseline mencatat akurasi 83% (F1-score 0,83 dan 0,82), lalu naik ke kisaran 88% setelah penyesuaian parameter C.",
          en: "Across 180 held-out test grains (95 Besni, 85 Kecimen), baseline SVM hit 83% accuracy (0.83 and 0.82 F1) and climbed to roughly 88% after tuning parameter C.",
        },
      },
      highlights: {
        id: [
          "Plot perbandingan Train vs Test Accuracy sepanjang rentang hyperparameter C = 1 hingga 100.",
          "Pengujian pada 180 sampel uji terpisah (95 Besni dan 85 Kecimen) lengkap dengan Confusion Matrix.",
          "Notebook eksperimen Scikit-learn dapat dibuka dan dijalankan ulang lewat Google Colab.",
        ],
        en: [
          "Plotted Train vs Test Accuracy across a full C = 1 to 100 hyperparameter sweep.",
          "Evaluated on 180 test samples (95 Besni, 85 Kecimen) with Confusion Matrix and Classification Report.",
          "Reproducible Scikit-learn notebook shared on Google Colab.",
        ],
      },
      techStack: ["Python", "Scikit-learn", "SVM", "Pandas", "Matplotlib"],
      images: [
        {
          src: "/images/projects/raisin/tuning.png",
          caption: {
            id: "Kurva akurasi Train vs Test terhadap perubahan nilai parameter C pada SVM",
            en: "Train vs Test accuracy curve across SVM regularization values C (1 - 100)",
          },
        },
        {
          src: "/images/projects/raisin/confusion-matrix.png",
          caption: {
            id: "Confusion Matrix pada 180 sampel uji varietas Besni dan Kecimen",
            en: "Confusion Matrix across 180 Besni and Kecimen test samples",
          },
        },
        {
          src: "/images/projects/raisin/report.png",
          caption: {
            id: "Classification Report model baseline SVM (akurasi 0,83)",
            en: "Baseline SVM Classification Report (0.83 accuracy)",
          },
        },
      ],
      links: {
        externalLabel: { id: "Notebook Colab", en: "Colab Notebook" },
        externalUrl: "https://colab.research.google.com/drive/1sMYk9L9GVUQVqiMqipjr_-EzVoHEeLy1?usp=sharing",
      },
      accent: "from-zinc-500/15 via-stone-500/5 to-transparent",
    },
  ] as ProjectItem[],

  categories: [
    { id: "all" as ProjectCategory, label: { id: "Semua", en: "All" } },
    { id: "fullstack" as ProjectCategory, label: { id: "Full-Stack Web", en: "Full-Stack Web" } },
    { id: "enterprise" as ProjectCategory, label: { id: "Enterprise & BA", en: "Enterprise & BA" } },
    { id: "data-bi" as ProjectCategory, label: { id: "Data & BI", en: "Data & BI" } },
    { id: "ml" as ProjectCategory, label: { id: "Machine Learning", en: "Machine Learning" } },
  ],
};

export const uiStrings = {
  nav: {
    about: { id: "Tentang", en: "About" },
    skills: { id: "Keahlian", en: "Stack" },
    experience: { id: "Pengalaman", en: "Experience" },
    projects: { id: "Projek", en: "Work" },
    github: { id: "GitHub", en: "GitHub" },
    contact: { id: "Kontak", en: "Contact" },
  },
  hero: {
    viewProjects: { id: "Lihat Studi Kasus", en: "Read Case Studies" },
    contactMe: { id: "Hubungi Saya", en: "Get in Touch" },
    downloadCv: { id: "Unduh CV (ID)", en: "Download CV (EN)" },
    cvAtsTitle: { id: "CV ATS - 1 Halaman", en: "ATS CV - 1 Page" },
    cvAtsDesc: { id: "Format ringkas teks murni untuk seleksi sistem", en: "Single-page plain layout for ATS screening" },
    cvCorpTitle: { id: "CV Lengkap - 2 Halaman", en: "Full CV - 2 Pages" },
    cvCorpDesc: { id: "Versi detail dengan foto profil & rincian proyek", en: "Two-page edition with portrait & project breakdown" },
    focusLabel: { id: "Target Peran", en: "Target Roles" },
    lanyardHint: {
      id: "Tarik untuk ayun · Klik kartu",
      en: "Drag to swing · Click card",
    },
    flipCard: { id: "Balik 180°", en: "Flip 180°" },
  },
  about: {
    eyebrow: { id: "Profil & Latar Belakang", en: "Profile & Background" },
    title: {
      id: "Berangkat dari masalah operasional, selesai di aplikasi atau analisis yang terpakai",
      en: "Start with the messy workflow, finish with software or data people actually use",
    },
    pillarsTitle: { id: "Cakupan Kerja", en: "Core Capabilities" },
    workflowTitle: { id: "Prinsip Kerja", en: "Working Approach" },
    educationTitle: { id: "Pendidikan", en: "Education" },
    certificationTitle: { id: "Sertifikasi", en: "Certification" },
    languagesTitle: { id: "Bahasa & Kolaborasi", en: "Languages & Working Style" },
    thesisLabel: { id: "Skripsi", en: "Thesis" },
    viewCertificate: { id: "Buka Sertifikat", en: "Open Certificate" },
  },
  skills: {
    eyebrow: { id: "Perangkat & Teknologi", en: "Tools & Stack" },
    title: {
      id: "Bahasa, framework, dan perangkat kerja harian",
      en: "Languages, frameworks, and tools in regular rotation",
    },
    subtitle: {
      id: "Dikelompokkan sesuai empat pekerjaan yang paling sering saya tangani: pengembangan web, pengolahan data/ML, analisis sistem, dan otomasi kerja.",
      en: "Grouped by the four areas I spend my week in: web engineering, data/ML, system specifications, and workflow automation.",
    },
  },
  experience: {
    eyebrow: { id: "Pengalaman Kerja", en: "Work Experience" },
    title: {
      id: "Pengalaman magang di industri EPC dan instansi daerah",
      en: "Hands-on experience across enterprise EPC and regional government",
    },
    photosLabel: { id: "Dokumentasi Lapangan", en: "Field & Office Photos" },
    photoCountUnit: { id: "foto", en: "photos" },
  },
  projects: {
    eyebrow: { id: "Arsip Karya & Studi Kasus", en: "Selected Work & Case Studies" },
    title: {
      id: "Sepuluh proyek dari magang internal, repositori GitHub, dan riset",
      en: "Ten projects across internal tools, public repositories, and ML research",
    },
    subtitle: {
      id: "Klik proyek mana pun untuk membuka catatan kasusnya (konteks masalah, peran, kendala teknis, hasil akhir) atau menyalin tautan langsung ke proyek tersebut.",
      en: "Open any card for the full breakdown (context, role, technical friction, and result) or copy a direct URL to that case study.",
    },
    featuredHeading: {
      id: "Studi Kasus Utama",
      en: "Featured Case Studies",
    },
    archiveHeading: {
      id: "Proyek & Eksperimen Lainnya",
      en: "More Shipped Projects & Experiments",
    },
    filteredCount: {
      id: "Menampilkan {count} dari {total} proyek",
      en: "Showing {count} of {total} projects",
    },
    searchPlaceholder: {
      id: "Filter judul atau stack (mis. Postgres, Flask, Rust, Tableau)...",
      en: "Filter by title or stack (e.g. Postgres, Flask, Rust, Tableau)...",
    },
    featuredBadge: { id: "Utama", en: "Featured" },
    readCaseStudy: { id: "Buka Studi Kasus", en: "Open Case Study" },
    liveDemo: { id: "Demo", en: "Live App" },
    sourceCode: { id: "Kode", en: "Source" },
    internalBadge: { id: "Internal", en: "Private / Internal" },
    emptyTitle: { id: "Tidak ada proyek yang cocok", en: "No matching projects" },
    emptyDesc: {
      id: "Belum ada proyek dengan kombinasi kategori dan kata kunci itu. Hapus filter untuk kembali ke daftar lengkap.",
      en: "Nothing matched that category and search term. Clear the filter to see all ten projects again.",
    },
    resetFilter: { id: "Reset Filter", en: "Reset Filters" },
    modal: {
      problem: { id: "01 / Konteks & Masalah", en: "01 / Context & Problem" },
      role: { id: "02 / Peran & Cakupan", en: "02 / Role & Scope" },
      challenge: { id: "03 / Kendala Teknis", en: "03 / Technical Friction" },
      outcome: { id: "04 / Hasil Akhir", en: "04 / What Changed" },
      highlights: { id: "Rincian Implementasi", en: "Implementation Notes" },
      gallery: { id: "Tangkapan Layar", en: "Visual Documentation" },
      stackLabel: { id: "Perangkat & Teknologi", en: "Tech & Methods" },
      copyLink: { id: "Salin Tautan", en: "Copy URL" },
      linkCopied: { id: "Tersalin", en: "Copied" },
      closeHint: { id: "Esc untuk tutup", en: "Esc to close" },
    },
  },
  github: {
    eyebrow: { id: "Jejak GitHub", en: "GitHub Log" },
    title: {
      id: "Kalender kontribusi & riwayat commit langsung dari GitHub",
      en: "Contribution calendar & commit history pulled live from GitHub",
    },
    liveBadge: { id: "Sinkron langsung", en: "Live sync" },
    refresh: { id: "Muat ulang", en: "Refresh" },
    allYearsTotal: { id: "Akumulasi semua tahun", en: "All-time total" },
    contributionsIn: { id: "kontribusi sepanjang", en: "contributions in" },
    learnCount: {
      id: "Cara GitHub menghitung kontribusi",
      en: "How GitHub counts contributions",
    },
    less: { id: "Sedikit", en: "Less" },
    more: { id: "Banyak", en: "More" },
    activityTitle: { id: "Log Aktivitas Bulanan", en: "Monthly Activity Log" },
    createdCommits: {
      id: "{commits} commit pada {repos} repositori",
      en: "{commits} commits across {repos} repositories",
    },
    createdRepos: {
      id: "Repositori baru dibuat ({repos})",
      en: "New repositories created ({repos})",
    },
    privateContribs: {
      id: "{count} kontribusi pada repositori privat",
      en: "{count} contributions in private repositories",
    },
    privateHint: {
      id: "Saat ini menampilkan kontribusi publik. Angka kontribusi privat otomatis ikut terhitung apabila opsi 'Private contributions' di profil GitHub diaktifkan atau GITHUB_TOKEN disetel.",
      en: "Currently showing public activity. Private contribution counts appear automatically once 'Private contributions' is enabled on GitHub or GITHUB_TOKEN is configured.",
    },
    commitsUnit: { id: "commit", en: "commits" },
    showCommits: { id: "rincian", en: "expand" },
    hideCommits: { id: "tutup", en: "collapse" },
    noContribOn: { id: "0 kontribusi pada", en: "No contributions on" },
    contribOn: { id: "kontribusi pada", en: "contributions on" },
    viewProfile: { id: "Buka GitHub", en: "Open GitHub" },
    emptyActivity: {
      id: "Belum ada commit publik tercatat pada tahun ini.",
      en: "No public commits recorded for this year.",
    },
    loading: { id: "Mengambil riwayat dari GitHub...", en: "Fetching GitHub history..." },
  },
  contact: {
    eyebrow: { id: "Kontak & Diskusi", en: "Contact" },
    title: {
      id: "Sedang mencari anggota tim untuk peran BA, Data, atau Full-Stack?",
      en: "Hiring for a Business Analyst, Data, or Junior Full-Stack role?",
    },
    subtitle: {
      id: "Jalur tercepat adalah email atau WhatsApp. Kalau lebih suka meninggalkan pesan langsung dari halaman ini, gunakan formulir di sebelah kanan.",
      en: "Email or WhatsApp is the quickest way to reach me. Or drop a note right here through the form.",
    },
    directHeading: { id: "Kanal Langsung", en: "Direct Channels" },
    availabilityNote: {
      id: "Berdomisili di Jakarta, terbuka untuk posisi on-site, hybrid, remote, maupun relokasi.",
      en: "Based in Jakarta and open to on-site, hybrid, remote, or relocated full-time roles.",
    },
    copyEmail: { id: "Salin", en: "Copy" },
    copied: { id: "Tersalin", en: "Copied" },
    chatWhatsapp: { id: "Buka Chat", en: "Open Chat" },
    openProfile: { id: "Buka", en: "Open" },
    form: {
      title: { id: "Kirim Pesan", en: "Send a Message" },
      nameLabel: { id: "Nama / Perusahaan", en: "Name / Company" },
      namePlaceholder: { id: "Mis. Budi - Tim Rekrutmen", en: "e.g. Alex - Hiring Team" },
      emailLabel: { id: "Email Balasan", en: "Reply-to Email" },
      emailPlaceholder: { id: "nama@perusahaan.com", en: "name@company.com" },
      subjectLabel: { id: "Subjek", en: "Subject" },
      subjectPlaceholder: { id: "Posisi yang ditawarkan atau topik diskusi", en: "Role opening or project topic" },
      messageLabel: { id: "Pesan", en: "Message" },
      messagePlaceholder: { id: "Tulis konteks singkatnya di sini...", en: "Share a quick note or role details..." },
      submit: { id: "Kirim Pesan", en: "Send Message" },
      sending: { id: "Mengirim...", en: "Sending..." },
      successTitle: { id: "Pesan terkirim", en: "Message delivered" },
      successDesc: {
        id: "Terima kasih, pesan sudah masuk. Saya akan membalas ke alamat email yang dicantumkan.",
        en: "Got it. I'll reply directly to the email address you entered.",
      },
      errorTitle: { id: "Form belum dapat mengirim pesan", en: "Couldn't send through the form" },
      errorFallback: {
        id: "Terjadi gangguan jaringan pada layanan form. Silakan salin alamat email atau hubungi lewat WhatsApp di kolom kiri.",
        en: "The form endpoint didn't respond. Please copy my email address or message via WhatsApp on the left.",
      },
      setupNote: {
        id: "NEXT_PUBLIC_WEB3FORMS_KEY belum diisi di environment. Untuk sementara, gunakan email atau WhatsApp di samping.",
        en: "NEXT_PUBLIC_WEB3FORMS_KEY isn't configured yet. Please reach out via email or WhatsApp on the left.",
      },
    },
  },
  footer: {
    rights: {
      id: "Jakarta, Indonesia. Ditulis dan dibangun dengan Next.js, TypeScript, dan Tailwind CSS.",
      en: "Jakarta, Indonesia. Designed and built with Next.js, TypeScript, and Tailwind CSS.",
    },
    backToTop: { id: "Kembali ke atas", en: "Back to top" },
  },
};
