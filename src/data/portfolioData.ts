import type { GalleryKey } from "./projectScreenshots";
import type { Localized } from "@/lib/locale";

export type Project = {
  id: string;
  cover?: string;
  title: Localized;
  category: Localized;
  role: Localized;
  description: Localized;
  techStack: string[];
  details: Localized[];
} & (
  | { gallery: GalleryKey; banner?: never; link?: never; videoId?: never }
  | { gallery?: never; banner: string; link: string; videoId?: string }
);

export const portfolioData = {
  personalInfo: {
    name: "Mohammed Abed",
    resumeUrl: "/assets/docs/mohammed-abed-cv.pdf",
    avatarImage: "/assets/images/engraved-avatar.webp",
    aboutImage: "/assets/images/about-avatar.webp",
    socials: {
      Email: "mailto:abedmohammed2004@gmail.com",
      LinkedIn: "https://linkedin.com/in/mohammed-r-abed",
      WhatsApp: "https://wa.me/972594746206",
      GitHub: "https://github.com/MohammedRAbed",
    },
  },
  skills: [
    { label: { en: "Backend & APIs", ar: "الأنظمة الخلفية والواجهات البرمجية" }, items: ["PHP", "Laravel", "Node.js", "Express.js", "REST APIs"] },
    { label: { en: "Databases", ar: "قواعد البيانات" }, items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"] },
    { label: { en: "Frontend", ar: "الواجهات الأمامية" }, items: ["JavaScript", "Next.js", "React"] },
    { label: { en: "WordPress & Commerce", ar: "ووردبريس والتجارة الإلكترونية" }, items: ["WordPress", "WooCommerce", "Dokan"] },
    { label: { en: "Android", ar: "تطبيقات أندرويد" }, items: ["Android", "Kotlin", "Java", "Jetpack Compose", "Retrofit"] },
    { label: { en: "Version Control", ar: "التحكّم بالإصدارات" }, items: ["Git", "GitHub"] },
  ],
  projects: [
    {
      id: "samir-mansour",
      title: { en: "Samir Mansour Bookshop", ar: "مكتبة سمير منصور" },
      category: { en: "Book commerce", ar: "تجارة الكتب" },
      role: { en: "Full-Stack Developer", ar: "مطوّر واجهات أمامية وخلفية" },
      description: { en: "An Arabic bookstore connecting its catalog, checkout, and order management to a single Laravel backend.", ar: "متجر كتب عربي يربط الفهرس وإتمام الشراء وإدارة الطلبات بنظام خلفي موحّد مبني على Laravel." },
      techStack: ["Laravel", "PHP", "PostgreSQL", "Next.js"],
      gallery: "samir-mansour",
      cover: "/assets/banners/samir-mansour-20261122.webp",
      details: [
        { en: "Connected a Next.js storefront to Laravel and PostgreSQL APIs for the catalog, checkout, and orders.", ar: "ربطت واجهة المتجر المبنية بـ Next.js بواجهات برمجية مبنية على Laravel وPostgreSQL لإدارة الفهرس وإتمام الشراء والطلبات." },
        { en: "Built an administration workflow for catalog updates, manual payment verification, and order processing.", ar: "بنيت لوحة لإدارة الفهرس والتحقّق من المدفوعات اليدوية ومعالجة الطلبات." },
        { en: "Implemented role-based access and secure digital downloads, with 338 passing tests and 2,453 assertions.", ar: "نفّذت صلاحيات مبنية على الأدوار وتنزيلات رقمية آمنة، واجتازت الوظائف ٣٣٨ اختبارًا و٢٬٤٥٣ تحققًا آليًا." },
      ],
    },
    {
      id: "elyaa",
      title: { en: "Elyaa Store", ar: "متجر إيلياء" },
      category: { en: "Marketplace", ar: "سوق إلكتروني" },
      role: { en: "WordPress Developer", ar: "مطوّر WordPress" },
      description: { en: "A multilingual marketplace bringing independent merchants from Jerusalem’s Old City into one shared storefront.", ar: "سوق إلكتروني متعدّد اللغات يجمع التجّار المستقلين في البلدة القديمة بالقدس في واجهة متجر واحدة." },
      techStack: ["WordPress", "WooCommerce", "Dokan"],
      gallery: "elyaa",
      cover: "/assets/banners/elyaa-20261122.webp",
      details: [
        { en: "Customized the vendor experience so independent merchants could maintain individual storefronts.", ar: "خصّصت واجهات البائعين ليتمكّن التجّار المستقلون من إدارة متاجرهم الخاصة." },
        { en: "Adapted localization and multilingual product management for businesses across approximately ten traditional markets.", ar: "كيّفت الترجمة وإدارة المنتجات بلغات متعددة لاحتياجات التجّار في نحو عشرة أسواق تقليدية." },
      ],
    },
    {
      id: "luqta",
      title: { en: "Luqta", ar: "لقطة" },
      category: { en: "Mobile App", ar: "تطبيق جوّال" },
      role: { en: "Android Engineer", ar: "مهندس أندرويد" },
      description: { en: "Android e-commerce app for second-hand trading with secure auth, product flows, and scalable feature modules.", ar: "تطبيق تجارة إلكترونية لأندرويد لتداول المنتجات المستعملة، يتضمّن مصادقة آمنة ومسارات للمنتجات ووحدات قابلة للتوسّع." },
      techStack: ["Kotlin", "Jetpack Compose", "MVVM", "Clean Architecture", "Koin", "Retrofit"],
      link: "https://github.com/MohammedRAbed/LuqtaAndroidEcommerce",
      banner: "/assets/banners/luqta.png",
      videoId: "TQR5NMoQviI",
      details: [
        { en: "Designed a modular Android client using Clean Architecture + MVVM.", ar: "صمّمت تطبيق أندرويد بوحدات مستقلة وفق Clean Architecture ونمط MVVM." },
        { en: "Built secure token storage with Android Keystore and AES-based protection.", ar: "خزّنت رموز المصادقة بأمان باستخدام Android Keystore وتشفير AES." },
        { en: "Structured networking with Retrofit/OkHttp and Koin dependency injection.", ar: "نظّمت طبقة الشبكة باستخدام Retrofit وOkHttp، وحقن التبعيات باستخدام Koin." },
      ],
    },
    {
      id: "volunteers",
      title: { en: "Volunteer Management System", ar: "نظام إدارة المتطوّعين" },
      category: { en: "Website", ar: "موقع ويب" },
      role: { en: "Backend Developer", ar: "مطوّر واجهات خلفية" },
      description: { en: "Laravel admin dashboard for managing volunteers, assignments, locations, and role-based operations.", ar: "لوحة تحكّم مبنية على Laravel لإدارة المتطوّعين والتكليفات والمواقع والصلاحيات." },
      techStack: ["Laravel", "Bootstrap 5", "MySQL"],
      link: "https://github.com/MohammedRAbed/Volunteer-Management-System-Laravel-Sneat-Admin",
      banner: "/assets/banners/volunteers.png",
      details: [
        { en: "Developed role-based admin workflows for volunteers and assignments.", ar: "طوّرت إجراءات إدارية قائمة على الأدوار لإدارة المتطوّعين والتكليفات." },
        { en: "Implemented secure authentication and modular CRUD panels.", ar: "نفّذت مصادقة آمنة ووحدات مستقلة لإضافة السجلات وعرضها وتعديلها وحذفها." },
        { en: "Organized backend logic for scalable task management operations.", ar: "نظّمت منطق النظام الخلفي لدعم التوسّع في عمليات إدارة المهام." },
      ],
    },
    {
      id: "expense",
      title: { en: "Expense Tracker API", ar: "واجهة برمجية لتتبّع المصروفات" },
      category: { en: "Backend API", ar: "واجهة برمجية خلفية" },
      role: { en: "Backend Developer", ar: "مطوّر واجهات خلفية" },
      description: { en: "RESTful API for user and expense management with authentication, validation, and standardized errors.", ar: "واجهة REST لإدارة المستخدمين والمصروفات، مع مصادقة والتحقّق من المدخلات واستجابات أخطاء موحّدة." },
      techStack: ["Node.js", "Express", "MongoDB", "JWT"],
      link: "https://github.com/MohammedRAbed/expense-tracker-api-nodejs",
      banner: "/assets/banners/expense-js-api.png",
      details: [
        { en: "Built JWT-based authentication for user and expense management.", ar: "بنيت مصادقة تعتمد على JWT لإدارة المستخدمين والمصروفات." },
        { en: "Structured controllers, middleware, and validators for separation of concerns.", ar: "فصلت وحدات التحكّم والبرمجيات الوسيطة والتحقّق من المدخلات لتوضيح المسؤوليات." },
        { en: "Implemented input validation and standardized API error responses.", ar: "نفّذت التحقّق من المدخلات ووحّدت استجابات الأخطاء." },
      ],
    },
    {
      id: "gaza-map",
      title: { en: "Gaza Map", ar: "خريطة غزة" },
      category: { en: "Mobile App", ar: "تطبيق جوّال" },
      role: { en: "Android Developer", ar: "مطوّر أندرويد" },
      description: { en: "Interactive Android visualization of Dijkstra's algorithm.", ar: "تطبيق أندرويد تفاعلي يوضّح خوارزمية ديكسترا." },
      techStack: ["Java", "Android SDK", "Algorithms"],
      link: "https://github.com/MohammedRAbed/Dijekstra-Gaza-Map",
      banner: "/assets/banners/dijekstra.png",
      details: [
        { en: "Loads graph data from assets and visualizes nodes/edges on a map.", ar: "يقرأ بيانات الرسم البياني من ملفات التطبيق ويعرض العُقد والحواف على الخريطة." },
        { en: "Highlights the shortest path between selected cities in Gaza.", ar: "يحدّد أقصر مسار بين مدن مختارة في غزة." },
        { en: "Demonstrates algorithms, data parsing, and custom drawing on Android.", ar: "يعرض تطبيقًا عمليًا للخوارزميات ومعالجة البيانات والرسم المخصّص على أندرويد." },
      ],
    },
    {
      id: "corners",
      title: { en: "Corners", ar: "كورنرز" },
      category: { en: "Mobile App", ar: "تطبيق جوّال" },
      role: { en: "Android Developer", ar: "مطوّر أندرويد" },
      description: { en: "Food delivery Android application with restaurants, meals, cart, addresses, and order history.", ar: "تطبيق أندرويد لتوصيل الطعام يضمّ المطاعم والوجبات وسلة التسوّق والعناوين وسجلّ الطلبات." },
      techStack: ["Kotlin", "XML", "Glide", "Retrofit"],
      link: "https://github.com/MohammedRAbed/Corners",
      banner: "/assets/banners/corners.png",
      details: [
        { en: "Implemented restaurant, meal, cart, and address management flows.", ar: "نفّذت مسارات تصفّح المطاعم والوجبات وإدارة السلة والعناوين." },
        { en: "Built app screens for order browsing and order history.", ar: "بنيت شاشات تصفّح الطلبات وعرض سجلّها." },
        { en: "Integrated image loading and HTTP networking for production-style data flows.", ar: "دمجت تحميل الصور واتصالات HTTP لدعم تدفق بيانات التطبيق." },
      ],
    },
  ] satisfies Project[],
  education: [
    {
      degree: { en: "Bachelor of Software Development", ar: "بكالوريوس تطوير البرمجيات" },
      institution: { en: "Islamic University of Gaza", ar: "الجامعة الإسلامية بغزة" },
      period: [2021, 2025],
    },
    {
      degree: { en: "High School of Mobile Apps Development", ar: "الثانوية العامة في تطوير تطبيقات الجوّال" },
      institution: { en: "Soaad Al-Sabbah Secondary School", ar: "مدرسة سعاد الصباح الثانوية" },
      period: [2019, 2021],
    },
  ],
  credentials: [
    "Meta Android Developer - Coursera (2024)",
    "System Design and Architecture - Manara Tech (2025)",
    "AWS 1: Intro to Cloud Computing - Manara Tech (2025)",
    "PHP Bootcamp - Gaza Sky Geeks (2023)",
  ],
};
