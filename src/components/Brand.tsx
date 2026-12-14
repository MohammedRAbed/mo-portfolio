import { portfolioCopy } from "@/data/portfolioCopy";
import type { Locale } from "@/lib/locale";

export default function Brand({ locale }: { locale: Locale }) {
    const { brand } = portfolioCopy[locale];
    return (
        <a href="#top" className="brand" aria-label={brand.home}>
            <svg aria-hidden="true" viewBox="0 0 48 28" fill="currentColor">
                <path fillRule="evenodd" d="M0 28 10 0H18L20.5 14 30 0H39L48 28H40L38.5 23H30L28.2 28H20.5L25.4 14 16.8 26H14L12.5 14 8 28Z M31.8 17.5H37L34.65 9Z" />
            </svg>
            <span>{brand.name} <bdi>{brand.suffix}</bdi></span>
        </a>
    );
}
