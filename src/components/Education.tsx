import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import { formatNumber, type Locale } from "@/lib/locale";
import { CornerCubes } from "./DevMarks";
import SectionTitle from "./SectionTitle";

export default function Education({ locale }: { locale: Locale }) {
    const text = portfolioCopy[locale].education;

    return (
        <section id="education" className="wrap section history">
            <div className="education-heading">
                <SectionTitle reveal>{text.heading}</SectionTitle>
                <CornerCubes stacked />
            </div>
            <div className="history-items">
                {portfolioData.education.map((item) => (
                    <article key={item.degree.en} data-reveal>
                        <p className="date">{item.period.map((year) => formatNumber(year, locale)).join(" – ")}</p>
                        <h3>{item.degree[locale]}</h3>
                        <p className="institution">{item.institution[locale]}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
