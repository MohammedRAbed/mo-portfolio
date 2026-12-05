import Image from "next/image";
import { ArrowDownRight, Download, Github, MapPin } from "lucide-react";
import { SiAndroid, SiLaravel, SiPhp, SiWordpress } from "react-icons/si";
import DevMarks from "./DevMarks";
import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import type { Locale } from "@/lib/locale";

export default function Hero({ locale }: { locale: Locale }) {
    const { personalInfo } = portfolioData;
    const { hero: text } = portfolioCopy[locale];

    return (
        <section className="hero" aria-labelledby="portfolio-title">
            <div className="wrap hero-layout">
                <div className="intro">
                    <span className="hero-location"><MapPin size={14} aria-hidden="true" />{text.location}</span>
                    <h1 id="portfolio-title">{text.firstName}{locale === "ar" ? " " : <br />}<em>{text.lastName}</em></h1>
                    <p className="role-line">
                        {locale === "ar" ? (
                            <>{text.role} <code dir="ltr" aria-hidden="true">&lt;?php</code></>
                        ) : (
                            <><code dir="ltr" aria-hidden="true">&lt;?php</code> {text.role}</>
                        )}
                    </p>
                    <p className="hero-bio">{text.bio}</p>
                    <div className="hero-actions">
                        <a href="#projects" className="button primary">{text.projects} <ArrowDownRight className="directional" size={17} /></a>
                        <a href={personalInfo.resumeUrl} className="button secondary" download><Download size={16} /> {text.cv}</a>
                        <a href={personalInfo.socials.GitHub} className="icon-button github" aria-label={text.github} title={text.github}
                            target="_blank" rel="noreferrer"><Github size={20} /></a>
                    </div>
                </div>
                <figure className="hero-portrait">
                    <figcaption className="availability-wrap availability label">
                        <i aria-hidden="true" />{text.availability}
                    </figcaption>
                    <div className="hero-portrait-art">
                        <DevMarks />
                        <Image src={personalInfo.avatarImage} alt={text.avatar} width={800} height={1000}
                            sizes="(min-width: 801px) 350px, (min-width: 481px) 275px, 237px" preload fetchPriority="high" />
                    </div>
                </figure>
            </div>
            <div className="specialties">
                <div className="wrap specialties-inner">
                    <span lang="en" dir="ltr"><SiLaravel />Laravel <b>/</b> <SiPhp />PHP</span>
                    <span lang="en" dir="ltr"><SiWordpress />WordPress</span>
                    <span lang="en" dir="ltr"><SiAndroid />Android</span>
                </div>
            </div>
        </section>
    );
}
