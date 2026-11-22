import type { Localized } from "@/lib/locale";

type Screenshot = { file: string; caption: Localized };

export const projectScreenshots = {
    "samir-mansour": [
        { file: "01-storefront", caption: { en: "Bookshop homepage", ar: "الصفحة الرئيسية للمكتبة" } },
        { file: "02-featured-books", caption: { en: "Featured and discounted books", ar: "الكتب المميزة والعروض" } },
        { file: "03-catalog", caption: { en: "Book catalog and filters", ar: "فهرس الكتب وخيارات التصفية" } },
        { file: "04-book-details", caption: { en: "Book details and purchase options", ar: "تفاصيل الكتاب وخيارات الشراء" } },
        { file: "05-category", caption: { en: "Novels and literature category", ar: "قسم الروايات والأدب" } },
        { file: "06-about", caption: { en: "About the bookshop", ar: "نبذة عن المكتبة" } },
        { file: "07-book-request", caption: { en: "Book request form", ar: "نموذج طلب كتاب" } },
        { file: "08-author-directory", caption: { en: "Author directory", ar: "دليل المؤلفين" } },
    ],
    elyaa: [
        { file: "01-storefront", caption: { en: "Marketplace homepage", ar: "الصفحة الرئيسية للمتجر" } },
        { file: "02-markets", caption: { en: "Old City market directory", ar: "دليل أسواق البلدة القديمة" } },
        { file: "03-market-page", caption: { en: "Individual market page and its merchants", ar: "صفحة أحد الأسواق وتجارها" } },
        { file: "04-product-catalog", caption: { en: "Product catalog", ar: "دليل المنتجات" } },
        { file: "05-product-details", caption: { en: "Product details and options", ar: "تفاصيل المنتج وخياراته" } },
        { file: "06-featured-products", caption: { en: "Featured products", ar: "المنتجات المميزة" } },
        { file: "07-reviews", caption: { en: "Customer reviews", ar: "آراء العملاء" } },
        { file: "08-vendor-dashboard", caption: { en: "Vendor dashboard", ar: "لوحة تحكّم البائع" } },
        { file: "09-contact", caption: { en: "Marketplace contact page", ar: "صفحة التواصل مع المتجر" } },
    ],
} satisfies Record<string, Screenshot[]>;

export type GalleryKey = keyof typeof projectScreenshots;

export function screenshotPath(gallery: GalleryKey, file: string) {
    const version = gallery === "samir-mansour" || gallery === "elyaa" ? "-20261122" : "";
    return `/assets/projects/${gallery}/${file}${version}.webp`;
}
