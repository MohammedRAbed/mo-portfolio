import Image from "next/image";
import { Braces, MapPin } from "lucide-react";
import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import type { Locale } from "@/lib/locale";

export default function About({ locale }: { locale: Locale }) {
    const { personalInfo } = portfolioData;
    const { about: text, hero } = portfolioCopy[locale];

    return (
        <section id="about" className="about-section">
            <div className="wrap section about-layout">
                <figure className="portrait" data-reveal="print">
                    <div className="portrait-cutout">
                        <Braces className="portrait-mark" aria-hidden="true" strokeWidth={.65} />
                        <Image src={personalInfo.aboutImage} width={720} height={720} sizes="(min-width: 801px) 30vw, 80vw" alt={hero.name} />
                    </div>
                    <figcaption><MapPin size={15} />{text.location}</figcaption>
                </figure>
                <div className="about-copy" data-reveal>
                    <h2>{text.heading[0]} <em>{text.heading[1]}</em></h2>
                    <h3>{text.lead[0]} <em>{text.lead[1]}</em>{text.lead[2]}</h3>
                    <p>{text.bio}</p>
                    <div className="graduate">
                        <span className="label">{text.graduate}</span>
                        <strong>{text.degree}</strong>
                        <span>{text.institution}</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
