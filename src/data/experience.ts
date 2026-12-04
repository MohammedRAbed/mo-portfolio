import type { Localized } from "@/lib/locale";

type Experience = {
    id: string;
    role: Localized;
    company: Localized;
    type: "contract" | "volunteer" | "internship";
    periods: { start: string; end: string }[];
    skills: string[];
    details: Localized[];
};

export const experience: Experience[] = [
    {
        id: "samir-mansour",
        role: { en: "Full-Stack Developer", ar: "مطوّر واجهات أمامية وخلفية" },
        company: { en: "Samir Mansour Bookshop", ar: "مكتبة سمير منصور" },
        type: "contract",
        periods: [{ start: "2026-01", end: "2026-09" }],
        skills: ["Laravel", "PHP", "PostgreSQL", "Next.js", "REST APIs", "Laravel Sanctum"],
        details: [
            {
                en: "Engineered Laravel and PostgreSQL APIs to connect the Arabic bookstore’s catalog, checkout, and order management to a Next.js storefront.",
                ar: "طوّرت واجهات برمجية باستخدام Laravel وPostgreSQL لربط فهرس الكتب وإتمام الشراء وإدارة الطلبات بواجهة متجر مبنية على Next.js.",
            },
            {
                en: "Built and demonstrated a centralized administration workflow for catalog updates, manual payment verification, and order processing during pre-launch testing.",
                ar: "بنيت وعرضت أثناء اختبارات ما قبل الإطلاق لوحة موحّدة لتحديث الفهرس والتحقّق من المدفوعات اليدوية ومعالجة الطلبات.",
            },
            {
                en: "Implemented role-based access and secure digital downloads. Validated core commerce and security workflows with 338 passing automated tests and 2,453 assertions.",
                ar: "نفّذت صلاحيات مبنية على الأدوار وتنزيلات رقمية آمنة. تحقّقت من وظائف التجارة والأمان عبر ٣٣٨ اختبارًا آليًا ناجحًا و٢٬٤٥٣ تحققًا آليًا.",
            },
        ],
    },
    {
        id: "elyaa",
        role: { en: "WordPress Developer", ar: "مطوّر WordPress" },
        company: { en: "Elyaa Marketplace", ar: "سوق إيلياء الإلكتروني" },
        type: "contract",
        periods: [{ start: "2023-06", end: "2023-10" }, { start: "2025-09", end: "2025-11" }],
        skills: ["WordPress", "WooCommerce", "Dokan", "PHP", "MySQL"],
        details: [
            {
                en: "Developed a multilingual, multi-vendor marketplace for Jerusalem’s Old City, giving independent merchants a shared platform to showcase their products.",
                ar: "طوّرت سوقًا إلكترونيًا متعدّد البائعين واللغات للبلدة القديمة بالقدس، ليعرض التجّار المستقلون منتجاتهم على منصة واحدة.",
            },
            {
                en: "Customized WooCommerce vendor and localization features for individual storefronts and multilingual product management across approximately ten traditional markets.",
                ar: "خصّصت خصائص البائعين والترجمة في WooCommerce لتمكين المتاجر الفردية من إدارة المنتجات بلغات متعددة في نحو عشرة أسواق تقليدية.",
            },
        ],
    },
    {
        id: "records-archive",
        role: { en: "Database Developer", ar: "مطوّر قواعد بيانات" },
        company: { en: "Palestinian Detainees’ Families Association (Remote)", ar: "جمعية أهالي الأسرى الفلسطينيين (عن بُعد)" },
        type: "volunteer",
        periods: [{ start: "2023-01", end: "2023-06" }],
        skills: ["MySQL", "SQL"],
        details: [
            {
                en: "Contributed to a web-based records archive that centralizes detainee information for structured documentation and retrieval.",
                ar: "ساهمت في تطوير أرشيف سجلات عبر الويب يجمع بيانات الأسرى في مكان واحد لتوثيقها واسترجاعها.",
            },
            {
                en: "Designed MySQL database components to organize archival records and support record management and information access.",
                ar: "صمّمت مكوّنات قاعدة بيانات MySQL لتنظيم السجلات الأرشيفية وتسهيل إدارتها والوصول إليها.",
            },
        ],
    },
    {
        id: "newline",
        role: { en: "Android Developer Intern", ar: "متدرّب في تطوير أندرويد" },
        company: { en: "NewLine Tech (Gaza, on-site)", ar: "NewLine Tech (غزة، حضوريًا)" },
        type: "internship",
        periods: [{ start: "2021-10", end: "2021-12" }],
        skills: ["Android", "Kotlin", "Android XML", "Retrofit", "REST APIs"],
        details: [
            {
                en: "Developed splash, onboarding, and authentication screens with Kotlin and XML, focusing on consistent interfaces and navigation flows.",
                ar: "طوّرت شاشات بدء التشغيل والتعريف بالتطبيق والمصادقة باستخدام Kotlin وXML، مع التركيز على اتساق الواجهات ومسارات التنقّل.",
            },
            {
                en: "Integrated cryptocurrency data through Retrofit so the app could fetch and display information from an API.",
                ar: "دمجت بيانات العملات الرقمية باستخدام Retrofit ليتمكّن التطبيق من جلب المعلومات وعرضها عبر واجهة برمجية.",
            },
        ],
    },
];
