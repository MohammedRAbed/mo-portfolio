import type { Localized } from "@/lib/locale";

type Screenshot = { file: string; caption: Localized };

const mostaqlScreenshots = {
    "samir-mansour": [
        { file: "detail-01-catalog", caption: { en: "Catalog and browsing", ar: "فهرس الكتب والتصفّح" } },
        { file: "detail-02-book", caption: { en: "Book details and purchase options", ar: "تفاصيل الكتاب وخيارات الشراء" } },
        { file: "detail-03-community", caption: { en: "Readers and community", ar: "القرّاء والمجتمع" } },
    ],
    "elyaa": [
        { file: "detail-01-products", caption: { en: "Product listings", ar: "قوائم المنتجات" } },
        { file: "detail-02-shops", caption: { en: "Merchant storefronts", ar: "واجهات متاجر التجّار" } },
        { file: "detail-03-vendor-admin", caption: { en: "Vendor administration", ar: "لوحة إدارة البائع" } },
    ],
    "luqta": [
        { file: "detail-01-browse", caption: { en: "Browsing and discovery", ar: "تصفّح المنتجات واكتشافها" } },
        { file: "detail-02-listing-and-review", caption: { en: "Listing details and reviews", ar: "تفاصيل المنتج والتقييمات" } },
    ],
    "volunteers": [
        { file: "detail-01-assignments", caption: { en: "Volunteer assignments", ar: "تكليفات المتطوّعين" } },
        { file: "detail-02-intake-and-tasks", caption: { en: "Volunteer intake and tasks", ar: "تسجيل المتطوّعين وإدارة المهام" } },
    ],
    "expense": [
        { file: "detail-01-create-and-read", caption: { en: "Create and retrieve expense records", ar: "إضافة سجلات المصروفات واسترجاعها" } },
        { file: "detail-02-update-and-delete", caption: { en: "Update and delete expense records", ar: "تعديل سجلات المصروفات وحذفها" } },
    ],
    "corners": [
        { file: "detail-01-menu", caption: { en: "Restaurant menus and orders", ar: "قوائم المطاعم والطلبات" } },
        { file: "detail-02-onboarding", caption: { en: "App onboarding", ar: "الشاشات التعريفية بالتطبيق" } },
    ],
    "cloud-analyzer": [
        { file: "detail-01-upload-and-search", caption: { en: "Document upload and search", ar: "رفع المستندات والبحث فيها" } },
        { file: "detail-02-classification", caption: { en: "Document classification", ar: "تصنيف المستندات" } },
    ],
    "cryptotracker": [
        { file: "detail-01-dark-mode", caption: { en: "Price tracking in dark mode", ar: "تتبّع الأسعار في الوضع الداكن" } },
        { file: "detail-02-light-mode", caption: { en: "Price tracking in light mode", ar: "تتبّع الأسعار في الوضع الفاتح" } },
    ],
    "gotech": [
        { file: "detail-01-services", caption: { en: "Company services", ar: "خدمات الشركة" } },
        { file: "detail-02-contact", caption: { en: "Contact section", ar: "قسم التواصل" } },
    ],
    "classimax": [
        { file: "detail-01-marketplace", caption: { en: "Store marketplace", ar: "دليل المتاجر" } },
        { file: "detail-02-admin", caption: { en: "Directory administration", ar: "لوحة إدارة الدليل" } },
    ],
} satisfies Record<string, Screenshot[]>;

export type ProjectMediaId = keyof typeof mostaqlScreenshots;

export function projectCover(id: ProjectMediaId) {
    return `/assets/projects/${id}/mostaql-cover.webp`;
}

export function projectScreenshots(id: ProjectMediaId) {
    return mostaqlScreenshots[id].map(({ file, caption }) => ({
        src: `/assets/projects/${id}/mostaql-${file}.webp`, caption,
    }));
}
