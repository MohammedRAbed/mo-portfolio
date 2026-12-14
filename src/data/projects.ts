import type { Localized } from "@/lib/locale";
import type { ProjectMediaId } from "./projectScreenshots";

export const projectFilters = ["all", "backend", "web", "android"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
    id: ProjectMediaId;
    groups: Exclude<ProjectFilter, "all">[];
    mostaqlUrl: string;
    title: Localized;
    category: Localized;
    role: Localized;
    description: Localized;
    techStack: [string, ...string[]];
    details: Localized[];
    link?: string;
    videoId?: string;
};

export const projects: Project[] = [
    {
      id: "samir-mansour",
      groups: ["web", "backend"],
      mostaqlUrl: "https://mostaql.com/portfolio/3960628-تطوير-منصة-تجارة-إلكترونية-لمكتبة-سمير-منصور",
      title: { en: "Samir Mansour Bookshop", ar: "مكتبة سمير منصور" },
      category: { en: "E-commerce", ar: "تجارة الكتب" },
      role: { en: "Full-Stack Developer", ar: "مطوّر واجهات أمامية وخلفية" },
      description: { en: "Readers can find a book and order it online. Staff can check payment and process the order in the same place they manage the catalogue.", ar: "يختار القارئ كتابه ويطلبه عبر الموقع، ويتحقّق فريق المكتبة من الدفع ويُتابع الطلب من لوحة إدارة الفهرس نفسها." },
      techStack: ["Laravel", "PHP", "PostgreSQL", "Next.js", "REST APIs", "Laravel Sanctum"],
      details: [
        { en: "Connected a Next.js storefront to Laravel and PostgreSQL APIs for the catalog, checkout, and orders.", ar: "ربطت واجهة المتجر المبنية بـ Next.js بواجهات برمجية مبنية على Laravel وPostgreSQL لإدارة الفهرس وإتمام الشراء والطلبات." },
        { en: "Built an administration workflow for catalog updates, manual payment verification, and order processing.", ar: "بنيت لوحة لإدارة الفهرس والتحقّق من المدفوعات اليدوية ومعالجة الطلبات." },
        { en: "Implemented role-based access and secure digital downloads, with 338 passing tests and 2,453 assertions.", ar: "نفّذت صلاحيات مبنية على الأدوار وتنزيلات رقمية آمنة، واجتازت الوظائف ٣٣٨ اختبارًا و٢٬٤٥٣ تحققًا آليًا." },
      ],
    },
    {
      id: "elyaa",
      groups: ["web"],
      mostaqlUrl: "https://mostaql.com/portfolio/2990819-إيلياء-منصة-تجارة-إلكترونية-متعددة-البائعين",
      title: { en: "Elyaa Store", ar: "متجر إيلياء" },
      category: { en: "Marketplace", ar: "سوق إلكتروني" },
      role: { en: "WordPress Developer", ar: "مطوّر WordPress" },
      description: { en: "Shoppers can browse Jerusalem’s Old City markets in several languages. Each merchant manages their own shop within the marketplace.", ar: "يتجوّل الزائر بين متاجر البلدة القديمة في القدس بلغته، ويتولّى كلّ تاجر إدارة متجره وعرض منتجاته بنفسه." },
      techStack: ["WordPress", "WooCommerce", "Dokan", "PHP", "MySQL"],
      details: [
        { en: "Customized the vendor experience so independent merchants could maintain individual storefronts.", ar: "خصّصت واجهات البائعين ليتمكّن التجّار المستقلون من إدارة متاجرهم الخاصة." },
        { en: "Adapted localization and multilingual product management for businesses across approximately ten traditional markets.", ar: "كيّفت الترجمة وإدارة المنتجات بلغات متعددة لاحتياجات التجّار في نحو عشرة أسواق تقليدية." },
      ],
    },
    {
      id: "luqta",
      groups: ["android"],
      mostaqlUrl: "https://mostaql.com/portfolio/2990905-لقطة-تطوير-تطبيق-أندرويد-لبيع-وشراء-السلع-المستعملة",
      title: { en: "Luqta", ar: "لقطة" },
      category: { en: "Mobile App", ar: "تطبيق جوّال" },
      role: { en: "Android Engineer", ar: "مهندس أندرويد" },
      description: { en: "A second-hand market for Android where people can list what they no longer use and find what they need from other sellers.", ar: "سوق للمستعمل على أندرويد، يعرض فيه الناس ما لم يعودوا بحاجة إليه ويشترون ما يحتاجونه من الآخرين." },
      techStack: ["Kotlin", "Jetpack Compose", "MVVM", "Clean Architecture", "Koin", "Retrofit", "OkHttp", "REST APIs"],
      link: "https://github.com/MohammedRAbed/LuqtaAndroidEcommerce",
      videoId: "TQR5NMoQviI",
      details: [
        { en: "Designed a modular Android client using Clean Architecture + MVVM.", ar: "صمّمت تطبيق أندرويد بوحدات مستقلة وفق Clean Architecture ونمط MVVM." },
        { en: "Built secure token storage with Android Keystore and AES-based protection.", ar: "خزّنت رموز المصادقة بأمان باستخدام Android Keystore وتشفير AES." },
        { en: "Structured networking with Retrofit/OkHttp and Koin dependency injection.", ar: "نظّمت طبقة الشبكة باستخدام Retrofit وOkHttp، وحقن التبعيات باستخدام Koin." },
      ],
    },
    {
      id: "volunteers",
      groups: ["web", "backend"],
      mostaqlUrl: "https://mostaql.com/portfolio/2990793-تطوير-نظام-لإدارة-المتطوعين-وتنسيق-المهام-باستخدام-laravel",
      title: { en: "Volunteer Management System", ar: "نظام إدارة المتطوّعين" },
      category: { en: "Website", ar: "موقع ويب" },
      role: { en: "Backend Developer", ar: "مطوّر واجهات خلفية" },
      description: { en: "Coordinators can see who is volunteering, assign tasks and keep track of where each person is needed.", ar: "يستطيع المنسّق توزيع المهام على المتطوّعين وتحديد موقع كلّ مهمّة ومراجعة التكليفات من مكان واحد." },
      techStack: ["Laravel", "PHP", "MySQL", "Sneat Admin", "Bootstrap 5", "HTML", "CSS", "JavaScript"],
      link: "https://github.com/MohammedRAbed/Volunteer-Management-System-Laravel-Sneat-Admin",
      details: [
        { en: "Developed role-based admin workflows for volunteers and assignments.", ar: "طوّرت إجراءات إدارية قائمة على الأدوار لإدارة المتطوّعين والتكليفات." },
        { en: "Implemented secure authentication and modular CRUD panels.", ar: "نفّذت مصادقة آمنة ووحدات مستقلة لإضافة السجلات وعرضها وتعديلها وحذفها." },
        { en: "Organized backend logic for scalable task management operations.", ar: "نظّمت منطق النظام الخلفي لدعم التوسّع في عمليات إدارة المهام." },
      ],
    },
    {
      id: "expense",
      groups: ["backend"],
      mostaqlUrl: "https://mostaql.com/portfolio/2990897-تطوير-واجهة-rest-لإدارة-المصروفات-باستخدام-nodejs",
      title: { en: "Expense Tracker API", ar: "واجهة برمجية لتتبّع المصروفات" },
      category: { en: "Backend API", ar: "واجهة برمجية خلفية" },
      role: { en: "Backend Developer", ar: "مطوّر واجهات خلفية" },
      description: { en: "An API that lets people sign in and record expenses, with consistent feedback when an entry needs correcting.", ar: "واجهة برمجية تتيح للمستخدم تسجيل الدخول وتدوين مصروفاته، وتوضّح له أيّ مدخلات تحتاج إلى تصحيح." },
      techStack: ["Node.js", "Express.js", "JavaScript", "REST APIs", "MongoDB", "Mongoose", "JWT"],
      link: "https://github.com/MohammedRAbed/expense-tracker-api-nodejs",
      details: [
        { en: "Built JWT-based authentication for user and expense management.", ar: "بنيت مصادقة تعتمد على JWT لإدارة المستخدمين والمصروفات." },
        { en: "Structured controllers, middleware, and validators for separation of concerns.", ar: "فصلت وحدات التحكّم والبرمجيات الوسيطة والتحقّق من المدخلات لتوضيح المسؤوليات." },
        { en: "Implemented input validation and standardized API error responses.", ar: "نفّذت التحقّق من المدخلات ووحّدت استجابات الأخطاء." },
      ],
    },
    {
      id: "corners",
      groups: ["android"],
      mostaqlUrl: "https://mostaql.com/portfolio/3202342-كورنرز-تطوير-تطبيق-أندرويد-لتوصيل-الوجبات",
      title: { en: "Corners", ar: "كورنرز" },
      category: { en: "Mobile App", ar: "تطبيق جوّال" },
      role: { en: "Android Developer", ar: "مطوّر أندرويد" },
      description: { en: "Diners can pick a restaurant, put together a meal, choose a delivery address and look up past orders on their phone.", ar: "يختار المستخدم المطعم والوجبات ويحدّد عنوان التوصيل من هاتفه، ويمكنه الرجوع إلى طلباته السابقة." },
      techStack: ["Kotlin", "Android XML", "Retrofit", "Glide", "Firebase Authentication", "Google Maps"],
      link: "https://github.com/MohammedRAbed/Corners",
      details: [
        { en: "Implemented restaurant, meal, cart, and address management flows.", ar: "نفّذت مسارات تصفّح المطاعم والوجبات وإدارة السلة والعناوين." },
        { en: "Built app screens for order browsing and order history.", ar: "بنيت شاشات تصفّح الطلبات وعرض سجلّها." },
        { en: "Integrated image loading and HTTP networking for production-style data flows.", ar: "دمجت تحميل الصور واتصالات HTTP لدعم تدفق بيانات التطبيق." },
      ],
    },
    {
      id: "cloud-analyzer",
      groups: ["web", "backend"],
      mostaqlUrl: "https://mostaql.com/portfolio/2990799-تطوير-نظام-لتحليل-المستندات-السحابية-باستخدام-fastapi",
      title: { en: "Cloud Document Analyzer", ar: "محلّل المستندات السحابي" },
      category: { en: "Document processing", ar: "معالجة المستندات" },
      role: { en: "Backend Developer", ar: "مطوّر واجهات خلفية" },
      description: { en: "People can search the text inside uploaded documents and see how the files are grouped by subject.", ar: "يبحث المستخدم في نصوص المستندات التي يرفعها ويستعرض تصنيفاتها وملخّصاتها في لوحة واحدة." },
      techStack: ["FastAPI", "Python", "Firebase", "Cloud Firestore", "Bootstrap 5", "Chart.js", "scikit-learn"],
      details: [
        { en: "Built FastAPI endpoints for document uploads, extraction, search, and classification.", ar: "طوّرت واجهات برمجية باستخدام FastAPI لرفع المستندات واستخلاص البيانات منها والبحث فيها وتصنيفها." },
        { en: "Added drag-and-drop uploads and a dashboard for document metrics and classification summaries.", ar: "أضفت رفع المستندات بالسحب والإفلات ولوحة لعرض مؤشرات المستندات وملخّصات التصنيف." },
      ],
    },
    {
      id: "gotech",
      groups: ["web"],
      mostaqlUrl: "https://mostaql.com/portfolio/2990778-gotech-تطوير-صفحة-هبوط-متجاوبة-لخدمات-شركة-تقنية",
      title: { en: "GoTech", ar: "GoTech" },
      category: { en: "Responsive website", ar: "موقع ويب متجاوب" },
      role: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
      description: { en: "Visitors can explore GoTech’s services and send the company a question from the same page, on a phone or desktop.", ar: "يتعرّف الزائر على خدمات الشركة ويرسل استفساره من الصفحة نفسها، سواء تصفّحها من الهاتف أو الحاسوب." },
      techStack: ["Bootstrap", "HTML", "CSS", "JavaScript"],
      details: [
        { en: "Built the landing page with Bootstrap and adapted its layout to different screen sizes.", ar: "طوّرت صفحة الهبوط باستخدام Bootstrap وكيّفت تصميمها مع أحجام الشاشات المختلفة." },
        { en: "Organized the service overview and built an inquiry form.", ar: "نظّمت عرض الخدمات وطوّرت نموذجًا لإرسال الاستفسارات." },
      ],
    },
    {
      id: "classimax",
      groups: ["web", "backend"],
      mostaqlUrl: "https://mostaql.com/portfolio/3202359-classimax-تطوير-دليل-متاجر-ولوحة-تحكم-باستخدام-php",
      title: { en: "Classimax", ar: "Classimax" },
      category: { en: "Web directory", ar: "دليل متاجر على الويب" },
      role: { en: "Backend Developer", ar: "مطوّر واجهات خلفية" },
      description: { en: "Visitors can find shops and read reviews. Administrators manage listings, categories and reviews in one dashboard.", ar: "يبحث الزائر عن المتاجر ويقرأ آراء الآخرين، ويدير المشرف بيانات المتاجر وتصنيفاتها ومراجعاتها من لوحة واحدة." },
      techStack: ["PHP", "MariaDB", "SQL", "HTML", "CSS", "JavaScript", "Bootstrap", "SB Admin 2"],
      details: [
        { en: "Built the PHP backend and connected the store listings and dashboard to MariaDB.", ar: "طوّرت البنية الخلفية باستخدام PHP وربطت دليل المتاجر ولوحة الإدارة بقاعدة بيانات MariaDB." },
        { en: "Built administrator sign-in and tools for managing categories, stores, and reviews.", ar: "طوّرت تسجيل الدخول للمشرفين وأدوات إدارة التصنيفات والمتاجر والتقييمات." },
      ],
    },
];
