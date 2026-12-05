import type { StaticImageData } from "next/image";
import type { Localized } from "@/lib/locale";
import samirMansourCover from "../../public/assets/projects/samir-mansour/mostaql-cover.webp";
import samirMansourCatalog from "../../public/assets/projects/samir-mansour/mostaql-detail-01-catalog.webp";
import samirMansourBook from "../../public/assets/projects/samir-mansour/mostaql-detail-02-book.webp";
import samirMansourCommunity from "../../public/assets/projects/samir-mansour/mostaql-detail-03-community.webp";
import elyaaCover from "../../public/assets/projects/elyaa/mostaql-cover.webp";
import elyaaProducts from "../../public/assets/projects/elyaa/mostaql-detail-01-products.webp";
import elyaaShops from "../../public/assets/projects/elyaa/mostaql-detail-02-shops.webp";
import elyaaVendorAdmin from "../../public/assets/projects/elyaa/mostaql-detail-03-vendor-admin.webp";
import luqtaCover from "../../public/assets/projects/luqta/mostaql-cover.webp";
import luqtaBrowse from "../../public/assets/projects/luqta/mostaql-detail-01-browse.webp";
import luqtaListingAndReview from "../../public/assets/projects/luqta/mostaql-detail-02-listing-and-review.webp";
import volunteersCover from "../../public/assets/projects/volunteers/mostaql-cover.webp";
import volunteersAssignments from "../../public/assets/projects/volunteers/mostaql-detail-01-assignments.webp";
import volunteersIntakeAndTasks from "../../public/assets/projects/volunteers/mostaql-detail-02-intake-and-tasks.webp";
import expenseCover from "../../public/assets/projects/expense/mostaql-cover.webp";
import expenseCreateAndRead from "../../public/assets/projects/expense/mostaql-detail-01-create-and-read.webp";
import expenseUpdateAndDelete from "../../public/assets/projects/expense/mostaql-detail-02-update-and-delete.webp";
import cornersCover from "../../public/assets/projects/corners/mostaql-cover.webp";
import cornersMenu from "../../public/assets/projects/corners/mostaql-detail-01-menu.webp";
import cornersOnboarding from "../../public/assets/projects/corners/mostaql-detail-02-onboarding.webp";
import cloudAnalyzerCover from "../../public/assets/projects/cloud-analyzer/mostaql-cover.webp";
import cloudAnalyzerUploadAndSearch from "../../public/assets/projects/cloud-analyzer/mostaql-detail-01-upload-and-search.webp";
import cloudAnalyzerClassification from "../../public/assets/projects/cloud-analyzer/mostaql-detail-02-classification.webp";
import cryptotrackerCover from "../../public/assets/projects/cryptotracker/mostaql-cover.webp";
import cryptotrackerDarkMode from "../../public/assets/projects/cryptotracker/mostaql-detail-01-dark-mode.webp";
import cryptotrackerLightMode from "../../public/assets/projects/cryptotracker/mostaql-detail-02-light-mode.webp";
import gotechCover from "../../public/assets/projects/gotech/mostaql-cover.webp";
import gotechServices from "../../public/assets/projects/gotech/mostaql-detail-01-services.webp";
import gotechContact from "../../public/assets/projects/gotech/mostaql-detail-02-contact.webp";
import classimaxCover from "../../public/assets/projects/classimax/mostaql-cover.webp";
import classimaxMarketplace from "../../public/assets/projects/classimax/mostaql-detail-01-marketplace.webp";
import classimaxAdmin from "../../public/assets/projects/classimax/mostaql-detail-02-admin.webp";

type Screenshot = { image: StaticImageData; caption: Localized };

const projectMedia = {
    "samir-mansour": {
        cover: samirMansourCover,
        screenshots: [
            { image: samirMansourCatalog, caption: { en: "Catalog and browsing", ar: "فهرس الكتب والتصفّح" } },
            { image: samirMansourBook, caption: { en: "Book details and purchase options", ar: "تفاصيل الكتاب وخيارات الشراء" } },
            { image: samirMansourCommunity, caption: { en: "Readers and community", ar: "القرّاء والمجتمع" } },
        ],
    },
    "elyaa": {
        cover: elyaaCover,
        screenshots: [
            { image: elyaaProducts, caption: { en: "Product listings", ar: "قوائم المنتجات" } },
            { image: elyaaShops, caption: { en: "Merchant storefronts", ar: "واجهات متاجر التجّار" } },
            { image: elyaaVendorAdmin, caption: { en: "Vendor administration", ar: "لوحة إدارة البائع" } },
        ],
    },
    "luqta": {
        cover: luqtaCover,
        screenshots: [
            { image: luqtaBrowse, caption: { en: "Browsing and discovery", ar: "تصفّح المنتجات واكتشافها" } },
            { image: luqtaListingAndReview, caption: { en: "Listing details and reviews", ar: "تفاصيل المنتج والتقييمات" } },
        ],
    },
    "volunteers": {
        cover: volunteersCover,
        screenshots: [
            { image: volunteersAssignments, caption: { en: "Volunteer assignments", ar: "تكليفات المتطوّعين" } },
            { image: volunteersIntakeAndTasks, caption: { en: "Volunteer intake and tasks", ar: "تسجيل المتطوّعين وإدارة المهام" } },
        ],
    },
    "expense": {
        cover: expenseCover,
        screenshots: [
            { image: expenseCreateAndRead, caption: { en: "Create and retrieve expense records", ar: "إضافة سجلات المصروفات واسترجاعها" } },
            { image: expenseUpdateAndDelete, caption: { en: "Update and delete expense records", ar: "تعديل سجلات المصروفات وحذفها" } },
        ],
    },
    "corners": {
        cover: cornersCover,
        screenshots: [
            { image: cornersMenu, caption: { en: "Restaurant menus and orders", ar: "قوائم المطاعم والطلبات" } },
            { image: cornersOnboarding, caption: { en: "App onboarding", ar: "الشاشات التعريفية بالتطبيق" } },
        ],
    },
    "cloud-analyzer": {
        cover: cloudAnalyzerCover,
        screenshots: [
            { image: cloudAnalyzerUploadAndSearch, caption: { en: "Document upload and search", ar: "رفع المستندات والبحث فيها" } },
            { image: cloudAnalyzerClassification, caption: { en: "Document classification", ar: "تصنيف المستندات" } },
        ],
    },
    "cryptotracker": {
        cover: cryptotrackerCover,
        screenshots: [
            { image: cryptotrackerDarkMode, caption: { en: "Price tracking in dark mode", ar: "تتبّع الأسعار في الوضع الداكن" } },
            { image: cryptotrackerLightMode, caption: { en: "Price tracking in light mode", ar: "تتبّع الأسعار في الوضع الفاتح" } },
        ],
    },
    "gotech": {
        cover: gotechCover,
        screenshots: [
            { image: gotechServices, caption: { en: "Company services", ar: "خدمات الشركة" } },
            { image: gotechContact, caption: { en: "Contact section", ar: "قسم التواصل" } },
        ],
    },
    "classimax": {
        cover: classimaxCover,
        screenshots: [
            { image: classimaxMarketplace, caption: { en: "Store marketplace", ar: "دليل المتاجر" } },
            { image: classimaxAdmin, caption: { en: "Directory administration", ar: "لوحة إدارة الدليل" } },
        ],
    },
} satisfies Record<string, { cover: StaticImageData; screenshots: [Screenshot, ...Screenshot[]] }>;

export type ProjectMediaId = keyof typeof projectMedia;

export function projectCover(id: ProjectMediaId) {
    return projectMedia[id].cover;
}

export function projectScreenshots(id: ProjectMediaId) {
    return projectMedia[id].screenshots;
}
