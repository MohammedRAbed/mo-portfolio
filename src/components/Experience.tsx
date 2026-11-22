import { BriefcaseBusiness } from "lucide-react";
import DisclosureIcon from "./DisclosureIcon";
import { experience } from "@/data/experience";
import { portfolioCopy } from "@/data/portfolioCopy";
import { formatMonth, formatNumber, type Locale } from "@/lib/locale";

export default function Experience({ locale }: { locale: Locale }) {
    const text = portfolioCopy[locale].experience;

    return (
        <section id="experience" className="history-section">
            <div className="wrap section experience-layout">
                <div className="experience-heading" data-reveal>
                    <h2>{text.heading[0]} <em>{text.heading[1]}</em></h2>
                    <p className="label section-caption">{text.caption}</p>
                </div>
                <ol className="experience-timeline">
                    {experience.map((job) => {
                        const year = job.periods[job.periods.length - 1].end.slice(0, 4);
                        return (
                            <li key={job.id} className="timeline-entry" data-reveal>
                                <time className="timeline-year" dateTime={year}>{formatNumber(Number(year), locale)}</time>
                                <details className="timeline-role">
                                    <summary>
                                        <span className="job-summary">
                                            <span className="job-type label">{text[job.type]}</span>
                                            <span className="job-title">{job.role[locale]}</span>
                                            <span className="institution">{job.company[locale]}</span>
                                            <span className="job-dates">
                                                {job.periods.map(({ start, end }) => (
                                                    <span className="date" key={start}>
                                                        <time dateTime={start}>{formatMonth(start, locale)}</time>
                                                        {" – "}
                                                        <time dateTime={end}>{formatMonth(end, locale)}</time>
                                                    </span>
                                                ))}
                                            </span>
                                        </span>
                                        <DisclosureIcon />
                                    </summary>
                                    <ul className="notes-list">
                                        {job.details.map((detail) => <li key={detail.en}>{detail[locale]}</li>)}
                                    </ul>
                                </details>
                            </li>
                        );
                    })}
                </ol>
                <span className="experience-mark" aria-hidden="true">
                    <BriefcaseBusiness strokeWidth={1.1} />
                </span>
            </div>
        </section>
    );
}
