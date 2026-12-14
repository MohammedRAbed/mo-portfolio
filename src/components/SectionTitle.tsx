import type { Locale } from "@/lib/locale";

// Finished lettering rendered in Thmanyah Serif Display Bold with Stylistic Alternates (salt) except for About and Skills.
// The text keys let revised copy fall back to a live heading until its artwork is updated.
const arabicLettering: Record<string, { file: string; width: number }[]> = {
    "من أعمالي": [{ file: "projects", width: 1379 }],
    "من الفكرة إلى حلّ عملي": [{ file: "about", width: 2217 }],
    "تقنيات أبني بها حلولًا عملية": [{ file: "skills", width: 2560 }],
    "مسيرتي المهنية": [{ file: "experience", width: 1597 }],
    "خلفيتي الأكاديمية": [{ file: "education", width: 2085 }],
    "عندك فكرة أو مشروع؟": [{ file: "contact-start", width: 1444 }, { file: "contact-end", width: 984 }],
};

export default function SectionTitle({ children, locale, reveal }: {
    children: string;
    locale: Locale;
    reveal?: boolean;
}) {
    const lettering = locale === "ar" ? arabicLettering[children] : undefined;

    return (
        <h2 className="section-title" data-reveal={reveal ? "" : undefined}>
            <span className={lettering ? "section-title-text has-lettering" : "section-title-text"}>{children}</span>
            {lettering && (
                <span className="section-title-lettering" aria-hidden="true">
                    {lettering.map(({ file, width }) => (
                        <span key={file} style={{
                            inlineSize: `${width / 256}em`,
                            maskImage: `url("/assets/type/ar/${file}.webp")`,
                        }} />
                    ))}
                </span>
            )}
            <svg className="section-title-stroke" viewBox="0 0 120 12" fill="none" aria-hidden="true">
                <path d="M2 7.5C22 3 66 .5 117 4.5C91 4 53 6 35 10" pathLength="1"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </h2>
    );
}
