import Image from "next/image";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import DevMarks from "./DevMarks";
import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import { skillIcons } from "@/lib/skillIcons";
import type { Locale } from "@/lib/locale";

const stack = [
    { name: "Laravel" },
    { name: "PHP", artwork: "php" },
    { name: "PostgreSQL", artwork: "postgresql" },
    { name: "Next.js", artwork: "nextjs" },
    { name: "WordPress" },
    { name: "Android" },
    { name: "Kotlin", artwork: "kotlin" },
];

export default function Hero({ locale }: { locale: Locale }) {
    const { personalInfo } = portfolioData;
    const { hero: text, socials } = portfolioCopy[locale];

    return (
        <section className="hero" aria-labelledby="portfolio-title">
            <div className="wrap hero-layout">
                <div className="intro">
                    <div className="hero-meta">
                        <span className="availability"><i aria-hidden="true" />{text.availability}</span>
                        <span className="hero-location"><MapPin size={16} aria-hidden="true" />{text.location}</span>
                    </div>
                    <h1 id="portfolio-title">{text.firstName} <span>{text.lastName}</span></h1>
                    <p className="role-line">{text.role}</p>
                    <p className="hero-bio">{text.bio}</p>
                    <div className="hero-actions">
                        <a href="#projects" className="button primary">{text.projects}<ArrowDown size={18} /></a>
                        <a href={personalInfo.resumeUrl} className="button secondary" download>{text.cv}<Download size={17} /></a>
                        <div className="hero-socials">
                            <a href={personalInfo.socials.GitHub} aria-label={socials.GitHub} title={socials.GitHub}
                                target="_blank" rel="noreferrer"><SiGithub size={21} /></a>
                            <a href={personalInfo.socials.LinkedIn} aria-label={socials.LinkedIn} title={socials.LinkedIn}
                                target="_blank" rel="noreferrer"><SiLinkedin size={19} /></a>
                        </div>
                    </div>
                </div>
                <figure className="hero-portrait">
                    <div className="print-disc" />
                    <Image src={personalInfo.avatarImage} alt={text.avatar} width={960} height={1200}
                        sizes="(min-width: 1340px) 425px, (min-width: 761px) 32vw, 280px" preload fetchPriority="high" />
                    <DevMarks />
                </figure>
            </div>
            <div className="specialties">
                <ul className="wrap specialties-inner" lang="en">
                    {stack.map(({ name, artwork }) => {
                        const Icon = skillIcons[name];
                        return (
                            <li key={name} data-tool={name} dir="ltr">
                                {artwork ? (
                                    <Image className="tool-art" src={`/assets/icons/devicon/${artwork}.svg`}
                                        width={32} height={32} alt="" unoptimized />
                                ) : <Icon aria-hidden="true" />}
                                <span className={name === "PHP" ? "sr-only" : undefined}>{name}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
