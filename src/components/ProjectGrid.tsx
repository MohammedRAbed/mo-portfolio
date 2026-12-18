"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown, Minus } from "lucide-react";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { portfolioCopy } from "@/data/portfolioCopy";
import { projectFilters, projects, type Project, type ProjectFilter } from "@/data/projects";
import { projectCover, projectScreenshots } from "@/data/projectScreenshots";
import { formatNumber, type Locale } from "@/lib/locale";
import { galleryImageSizes, preloadProjectImage, screenshotSizes } from "@/lib/projectImageLoading";
import DisclosureIcon from "./DisclosureIcon";
import DisclosurePanel from "./DisclosurePanel";
import ProjectGallery from "./ProjectGallery";
import ProjectVideo from "./ProjectVideo";
import SkillChips from "./SkillChips";

const phone = "(max-width: 599px)";
const tablet = "(max-width: 959px)";
const coverSizes = "(max-width: 599px) 89vw, (max-width: 959px) 44vw, (max-width: 1393px) 29vw, 392px";
const storySizes = "(max-width: 760px) 90vw, (max-width: 1393px) 48vw, 660px";
const filters = ["featured", ...projectFilters] as const;
const featuredCount = 3;

function subscribeToColumns(update: () => void) {
    const queries = [window.matchMedia(phone), window.matchMedia(tablet)];
    for (const query of queries) query.addEventListener("change", update);
    return () => {
        for (const query of queries) query.removeEventListener("change", update);
    };
}

function getColumns() {
    return window.matchMedia(phone).matches ? 1 : window.matchMedia(tablet).matches ? 2 : 3;
}

function matchesFilter(project: Project, filter: ProjectFilter) {
    return filter === "all" || project.groups.includes(filter);
}

function ProjectNotes({ project, locale, onClose }: { project: Project; locale: Locale; onClose: () => void }) {
    const text = portfolioCopy[locale].projects;
    const title = project.title[locale];

    return (
        <div className="project-notes">
            <header className="project-notes-header">
                <h3 id={`${project.id}-notes`} tabIndex={-1}>{title}</h3>
                <button type="button" className="project-close" onClick={onClose}>
                    {text.closeDetails} <Minus size={17} aria-hidden="true" />
                </button>
            </header>
            <div className="project-notes-copy">
                <div>
                    <p className="label">{project.role[locale]}</p>
                    <ul className="notes-list">
                        {project.details.map((detail) => <li key={detail.en}>{detail[locale]}</li>)}
                    </ul>
                </div>
                <div>
                    <SkillChips skills={project.techStack} label={text.skills} />
                    <div className="project-links">
                        <a className="source-link" href={project.mostaqlUrl} target="_blank" rel="noreferrer">
                            {text.mostaql} <ArrowUpRight className="directional" size={15} aria-hidden="true" />
                        </a>
                        {project.link && (
                            <a className="source-link" href={project.link} target="_blank" rel="noreferrer">
                                {text.source} <ArrowUpRight className="directional" size={15} aria-hidden="true" />
                            </a>
                        )}
                        {project.videoId && <ProjectVideo title={title} videoId={project.videoId} labels={text} />}
                    </div>
                </div>
            </div>
            <ProjectGallery title={title} locale={locale} labels={text}
                slides={projectScreenshots(project.id).map(({ image, caption }) => ({ image, caption: caption[locale] }))} />
        </div>
    );
}

export default function ProjectGrid({ locale }: { locale: Locale }) {
    const text = portfolioCopy[locale].projects;
    const gridRef = useRef<HTMLDivElement>(null);
    const columns = useSyncExternalStore(subscribeToColumns, getColumns, () => 3);
    const [filter, setFilter] = useState<ProjectFilter | "featured">("featured");
    const [expandedId, setExpandedId] = useState<Project["id"]>();
    // Keep the last content in each row available for its closing transition.
    const [recentProjects, setRecentProjects] = useState<Project[]>([]);
    const gridStart = filter === "featured" || filter === "all" ? featuredCount : 0;
    const visibleProjects = filter === "featured" ? projects.slice(0, featuredCount)
        : projects.filter((project) => matchesFilter(project, filter));

    useEffect(() => {
        if (!("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver((entries) => {
            for (const { target, isIntersecting } of entries) {
                if (!isIntersecting) continue;
                const source = target.getAttribute("data-first-screenshot");
                if (source) preloadProjectImage(source, screenshotSizes);
                observer.unobserve(target);
            }
        }, { rootMargin: "500px 0px" });

        gridRef.current?.querySelectorAll("[data-first-screenshot]").forEach((card) => observer.observe(card));
        return () => observer.disconnect();
    }, [filter]);

    useEffect(() => {
        if (!expandedId) return;
        const heading = document.getElementById(`${expandedId}-notes`);
        if (!heading) return;
        heading.focus({ preventScroll: true });
        const bounds = heading.getBoundingClientRect();
        if (bounds.bottom > window.innerHeight - 90 || bounds.top < 90) {
            heading.scrollIntoView({ block: "start" });
        }
    }, [expandedId]);

    function changeFilter(next: typeof filter) {
        if (next === filter) return;
        setFilter(next);
        setExpandedId(undefined);
        setRecentProjects([]);
    }

    function toggleCollection() {
        const collapse = filter === "all";
        changeFilter(collapse ? "featured" : "all");
        requestAnimationFrame(() => {
            if (collapse) {
                document.getElementById("projects")?.scrollIntoView();
                document.querySelector<HTMLButtonElement>(".project-filters button")?.focus({ preventScroll: true });
            } else {
                const next = gridRef.current?.querySelectorAll<HTMLElement>(".project-toggle")[featuredCount];
                next?.focus({ preventScroll: true });
                next?.closest("article")?.scrollIntoView({ block: "start" });
            }
        });
    }

    function toggleProject(project: Project) {
        if (expandedId === project.id) {
            setExpandedId(undefined);
            return;
        }
        preloadProjectImage(projectScreenshots(project.id)[0].image.src, galleryImageSizes);
        setRecentProjects((recent) => [project, ...recent.filter(({ id }) => id !== project.id)]);
        setExpandedId(project.id);
    }

    return (
        <>
            <div className="project-filters" role="group" aria-label={text.filterLabel}>
                {filters.map((group) => (
                    <button key={group} type="button" aria-pressed={group === filter}
                        onClick={() => changeFilter(group)}>
                        {text.filters[group]}{group === "all" && <span>{formatNumber(projects.length, locale)}</span>}
                    </button>
                ))}
            </div>
            <p className="sr-only" aria-live="polite">{text.results} {formatNumber(visibleProjects.length, locale)}</p>
            <div id="project-list" className="project-grid" ref={gridRef}>
                {visibleProjects.map((project, index) => {
                    // Full-width stories each own a disclosure row. Start grid grouping afresh after them.
                    const featured = index < gridStart;
                    const firstInRow = featured ? index : index - ((index - gridStart) % columns);
                    const lastInRow = featured ? index : Math.min(firstInRow + columns, visibleProjects.length) - 1;
                    const rowId = `project-row-${visibleProjects[firstInRow].id}`;
                    const rowProject = index === lastInRow
                        ? recentProjects.find(({ id }) => visibleProjects.slice(firstInRow, lastInRow + 1).some((item) => item.id === id))
                        : undefined;
                    const title = project.title[locale];

                    return (
                        <Fragment key={project.id}>
                            <article className={featured ? "project-feature story" : "project-feature"}
                                data-reveal={featured ? "story" : undefined} data-first-screenshot={projectScreenshots(project.id)[0].image.src}>
                                <div className="project-cover">
                                    <Image src={projectCover(project.id)} alt="" fill sizes={featured ? storySizes : coverSizes}
                                        loading="lazy" placeholder="blur" />
                                </div>
                                <div className="project-summary">
                                    <div className="project-meta">
                                        <span className="label">{project.category[locale]}</span>
                                        <bdi className="skill-chip" lang="en" dir="ltr">{project.techStack[0]}</bdi>
                                    </div>
                                    <h3>{title}</h3>
                                    <p className="description">{project.description[locale]}</p>
                                    <button type="button" className="project-toggle disclosure-trigger" id={`${project.id}-toggle`}
                                        aria-expanded={expandedId === project.id} aria-controls={rowId} onClick={() => toggleProject(project)}>
                                        {text.details}<span className="sr-only">{`: ${title}`}</span><DisclosureIcon />
                                    </button>
                                </div>
                            </article>
                            {index === lastInRow && (
                                <DisclosurePanel id={rowId} open={!!rowProject && rowProject.id === expandedId}
                                    labelledBy={rowProject && `${rowProject.id}-notes`}>
                                    {rowProject && <ProjectNotes key={rowProject.id} project={rowProject} locale={locale} onClose={() => {
                                        document.getElementById(`${rowProject.id}-toggle`)?.focus();
                                        setExpandedId(undefined);
                                    }} />}
                                </DisclosurePanel>
                            )}
                        </Fragment>
                    );
                })}
            </div>
            {(filter === "all" || filter === "featured") && (
                <button className="button secondary show-projects" type="button" aria-controls="project-list"
                    aria-expanded={filter === "all"} onClick={toggleCollection}>
                    {filter === "all" ? text.showLess : text.showAll} <ChevronDown size={17} />
                </button>
            )}
        </>
    );
}
