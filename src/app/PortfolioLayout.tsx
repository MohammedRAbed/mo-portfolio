import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollControls from "@/components/ScrollControls";
import { Providers } from "@/components/Providers";
import { portfolioCopy } from "@/data/portfolioCopy";
import { localePaths, type Locale } from "@/lib/locale";

const display = localFont({ src: "./fonts/gloock.woff2", variable: "--display", weight: "400", preload: false });
const subtitle = localFont({ src: "./fonts/baskervville-italic.woff2", variable: "--subtitle", weight: "400", style: "italic", preload: false });
const body = localFont({ src: "./fonts/hedvig.woff2", variable: "--body", weight: "400", preload: false });
const sans = localFont({ src: "./fonts/dm-sans.woff2", variable: "--sans", weight: "100 1000" });
const arabic = localFont({
    src: "./fonts/alexandria.woff2", variable: "--arabic", weight: "100 900",
    preload: false, adjustFontFallback: false,
});

const arabicDisplay = localFont({
    src: "./fonts/amiri-arabic.woff2", variable: "--arabic-display", weight: "700", preload: false, adjustFontFallback: false,
});
const arabicBody = localFont({
    src: "./fonts/ibm-plex-sans-arabic.woff2", variable: "--arabic-body", weight: "400", preload: false, adjustFontFallback: false,
});
const arabicBold = localFont({
    src: "./fonts/tajawal-bold.woff2", variable: "--arabic-bold", weight: "700", preload: false, adjustFontFallback: false,
});
const fonts = [display, subtitle, body, sans, arabicDisplay, arabic, arabicBody, arabicBold]
    .map(font => font.variable).join(" ");

export function portfolioMetadata(locale: Locale): Metadata {
    return { ...portfolioCopy[locale].metadata, alternates: { languages: localePaths } };
}

export default function PortfolioLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
    return (
        <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning className={fonts}>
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
