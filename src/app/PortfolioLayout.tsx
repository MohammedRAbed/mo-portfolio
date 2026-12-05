import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollControls from "@/components/ScrollControls";
import { Providers } from "@/components/Providers";
import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import { localePaths, type Locale } from "@/lib/locale";

const display = localFont({ src: "./fonts/gloock.woff2", variable: "--display" });
const italic = localFont({ src: "./fonts/baskervville-italic.woff2", variable: "--italic", style: "italic" });
const body = localFont({ src: "./fonts/hedvig.woff2", variable: "--body" });
const labels = localFont({ src: "./fonts/barlow-condensed.woff2", variable: "--labels", weight: "600" });
const code = localFont({ src: "./fonts/courier-prime.woff2", variable: "--code" });
const arabicDisplay = localFont({ src: "./fonts/amiri-arabic.woff2", variable: "--arabic-display", weight: "700", preload: false, adjustFontFallback: false });
const arabicBody = localFont({ src: "./fonts/ibm-plex-sans-arabic.woff2", variable: "--arabic-body", preload: false, adjustFontFallback: false });
const fonts = [display, italic, body, labels, code, arabicDisplay, arabicBody].map((font) => font.variable).join(" ");

export function portfolioMetadata(locale: Locale): Metadata {
    return { ...portfolioCopy[locale].metadata, alternates: { languages: localePaths } };
}

export default function PortfolioLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
    return (
        <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning className={fonts}>
            <body id="top">
                <Providers>
                    <a className="skip-link" href="#main">{portfolioCopy[locale].skip}</a>
                    <Navbar locale={locale} resumeUrl={portfolioData.personalInfo.resumeUrl} />
                    <main id="main">{children}</main>
                    <Footer locale={locale} />
                    <ScrollControls backToTopLabel={portfolioCopy[locale].scroll.backToTop} />
                </Providers>
            </body>
        </html>
    );
}
