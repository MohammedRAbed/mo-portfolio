import { portfolioCopy } from "@/data/portfolioCopy";
import type { Locale } from "@/lib/locale";
import ProjectGrid from "./ProjectGrid";

export default function Projects({ locale }: { locale: Locale }) {
    const text = portfolioCopy[locale].projects;

    return (
        <section id="projects" className="section wrap">
            <div className="section-heading" data-reveal>
                <h2>{text.heading[0]} <em>{text.heading[1]}</em></h2>
                <p>{text.description}</p>
            </div>
            <ProjectGrid locale={locale} />
        </section>
    );
}
