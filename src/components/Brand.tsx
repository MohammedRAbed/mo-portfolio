import Link from "next/link";
import { portfolioCopy } from "@/data/portfolioCopy";
import { localePaths, type Locale } from "@/lib/locale";

export default function Brand({ locale }: { locale: Locale }) {
    const { brand } = portfolioCopy[locale];
    return (
        <Link href={localePaths[locale]} className="brand" aria-label={brand.home}>
            <span className="monogram" aria-hidden="true">{brand.initial}</span>
            <span>{brand.name}<bdi lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className="brand-ext"> .dev</bdi></span>
        </Link>
    );
}
