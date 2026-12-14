export const portfolioData = {
  personalInfo: {
    name: "Mohammed Abed",
    resumeUrl: "/assets/docs/mohammed-abed-cv.pdf",
    avatarImage: "/assets/images/hero-print.webp",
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
    { label: { en: "WooCommerce & CMS", ar: "أنظمة إدارة المحتوى" }, items: ["WordPress", "WooCommerce"] },
    { label: { en: "Android", ar: "تطبيقات أندرويد" }, items: ["Android", "Kotlin", "Java", "Jetpack Compose"] },
    { label: { en: "Version Control", ar: "التحكّم بالإصدارات" }, items: ["Git", "GitHub"] },
  ],
  education: [
    {
      degree: { en: "BSc in Software Development", ar: "بكالوريوس تطوير البرمجيات" },
      institution: { en: "Islamic University of Gaza", ar: "الجامعة الإسلامية بغزة" },
      period: [2021, 2025],
    },
    {
      degree: { en: "Secondary Diploma in Mobile App Development", ar: "الثانوية العامة في تطوير تطبيقات الهواتف الذكية" },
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
