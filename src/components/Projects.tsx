import { portfolioCopy } from "@/data/portfolioCopy";
import type { Locale } from "@/lib/locale";
import ProjectGrid from "./ProjectGrid";
import SectionTitle from "./SectionTitle";

export default function Projects({ locale }: { locale: Locale }) {
    const text = portfolioCopy[locale].projects;

    return (
        <section id="projects" className="section wrap">
            <SectionTitle locale={locale} reveal>{text.heading}</SectionTitle>
            <ProjectGrid locale={locale} />
        </section>
    );
}
