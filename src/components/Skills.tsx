import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import { skillIcons } from "@/lib/skillIcons";
import type { Locale } from "@/lib/locale";
import SectionTitle from "./SectionTitle";

export default function Skills({ locale }: { locale: Locale }) {
    const text = portfolioCopy[locale].skills;

    return (
        <section id="skills" className="wrap section">
            <SectionTitle locale={locale} reveal>{text.heading}</SectionTitle>
            <dl className="skills-index" data-reveal>
                {portfolioData.skills.map(({ label, items }) => (
                    <div className="skills-row" key={label.en}>
                        <dt>{label[locale]}</dt>
                        <dd>
                            <ul className="skills-list">
                                {items.map((skill) => {
                                    const Icon = skillIcons[skill];
                                    return <li key={skill} lang="en" dir="ltr">{Icon && <Icon aria-hidden="true" />}{skill}</li>;
                                })}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
