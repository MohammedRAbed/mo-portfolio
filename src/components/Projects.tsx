import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolioData";
import { portfolioCopy } from "@/data/portfolioCopy";
import { projectScreenshots, screenshotPath } from "@/data/projectScreenshots";
import type { Locale } from "@/lib/locale";
import DisclosureIcon from "./DisclosureIcon";
import ProjectGallery from "./ProjectGallery";
import ProjectVideo from "./ProjectVideo";
import ProjectCoverAction from "./ProjectCoverAction";

function Notes({ project, locale }: { project: Project; locale: Locale }) {
    return (
        <div className="project-notes">
            <p className="label">{project.role[locale]}</p>
            <ul className="notes-list">
                {project.details.map((detail) => <li key={detail.en}>{detail[locale]}</li>)}
            </ul>
            <p className="stack"><bdi lang="en" dir="ltr">{project.techStack.join(" / ")}</bdi></p>
            {project.link && (
                <a className="source-link" href={project.link} target="_blank" rel="noreferrer">
                    {portfolioCopy[locale].projects.source} <ArrowUpRight className="directional" size={15} />
                </a>
            )}
        </div>
    );
}

function FeaturedProject({ project, locale }: { project: Project; locale: Locale }) {
    const text = portfolioCopy[locale].projects;
    const gallery = project.gallery;
    const slides = gallery && projectScreenshots[gallery].map(({ file, caption }) => ({
        src: screenshotPath(gallery, file),
        caption: caption[locale],
    }));
    const cover = project.cover ?? (project.gallery ? screenshotPath(project.gallery, projectScreenshots[project.gallery][0].file) : project.banner);
    const title = project.title[locale];
    const mediaTriggerId = `${project.id}-media-trigger`;
    const mediaLabel = slides ? text.gallery : text.video;

    return (
        <article className="project-feature" data-reveal="print">
            <div className="project-cover">
                <Image src={cover} alt="" fill sizes="(min-width: 801px) 30vw, 91vw" />
                {(slides || project.videoId) && (
                    <div className="project-cover-actions">
                        <ProjectCoverAction targetId={mediaTriggerId} label={mediaLabel} />
                    </div>
                )}
            </div>
            <p className="project-meta">
                <span className="label">{project.category[locale]}</span>
                <bdi lang="en" className="stack">{project.techStack[0]}</bdi>
            </p>
            <h3>{title}</h3>
            <p className="description">{project.description[locale]}</p>
            {slides && <ProjectGallery title={title} locale={locale} slides={slides} labels={text} triggerId={mediaTriggerId} />}
            {project.videoId && <ProjectVideo title={title} videoId={project.videoId} labels={text} triggerId={mediaTriggerId} />}
            <details className="project-details">
                <summary>{text.details}<span className="sr-only">: {title}</span><DisclosureIcon /></summary>
                <Notes project={project} locale={locale} />
            </details>
        </article>
    );
}

export default function Projects({ locale }: { locale: Locale }) {
    const text = portfolioCopy[locale].projects;
    const { projects } = portfolioData;

    return (
        <section id="projects" className="section wrap">
            <div className="section-heading" data-reveal>
                <h2>{text.heading[0]} <em>{text.heading[1]}</em></h2>
                <p>{text.description}</p>
            </div>
            <div className="feature-grid">
                {projects.slice(0, 3).map((project) => (
                    <FeaturedProject key={project.id} project={project} locale={locale} />
                ))}
            </div>
            <div className="archive" data-reveal>
                {projects.slice(3).map((project) => project.banner && (
                    <details className="archive-entry" key={project.id}>
                        <summary>
                            <span className="archive-title">{project.title[locale]}</span>
                            <span className="label">{project.category[locale]}</span>
                            <DisclosureIcon />
                        </summary>
                        <div className="archive-body">
                            <Image src={project.banner} alt="" width={560} height={315} sizes="(min-width: 801px) 28vw, 91vw" />
                            <div>
                                <p className="description">{project.description[locale]}</p>
                                <Notes project={project} locale={locale} />
                            </div>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}
