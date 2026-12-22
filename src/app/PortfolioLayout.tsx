import type { Metadata } from "next";
import localFont from "next/font/local";
import { preload } from "react-dom";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollControls from "@/components/ScrollControls";
import { Providers } from "@/components/Providers";
import { portfolioCopy } from "@/data/portfolioCopy";
import { localePaths, type Locale } from "@/lib/locale";

const sans = localFont({ src: "./fonts/dm-sans.woff2", variable: "--sans", weight: "100 1000", display: "block" });

// Keep locale-specific preloads out of the shared Next.js CSS bundle.
const localeFonts = {
    en: ["barlow-pixel", "jetbrains-mono", "hedvig", "chakra-petch", "tajawal-bold"],
    ar: ["alexandria", "changa", "ibm-plex-sans-arabic"],
};

export function portfolioMetadata(locale: Locale): Metadata {
    return { ...portfolioCopy[locale].metadata, alternates: { languages: localePaths } };
}

export default function PortfolioLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
    for (const name of localeFonts[locale]) {
        preload(`/fonts/${name}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
    }

    return (
        <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning className={sans.variable}>
            <body id="top">
                <Providers>
                    <a className="skip-link" href="#main">{portfolioCopy[locale].skip}</a>
                    <Navbar locale={locale} />
                    <main id="main">{children}</main>
                    <Footer locale={locale} />
                    <ScrollControls backToTopLabel={portfolioCopy[locale].scroll.backToTop} />
                </Providers>
            </body>
        </html>
    );
}
