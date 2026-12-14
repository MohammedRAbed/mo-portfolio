import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { portfolioCopy } from "@/data/portfolioCopy";
import type { Locale } from "@/lib/locale";
import aboutPortrait from "../../public/assets/images/about-print.webp";
import SectionTitle from "./SectionTitle";

export default function About({ locale }: { locale: Locale }) {
    const { about: text, hero } = portfolioCopy[locale];

    return (
        <section id="about" className="about-section">
            <div className="wrap section about-layout">
                <figure className="portrait" data-reveal="print">
                    <div className="portrait-cutout">
                        <Image src={aboutPortrait} sizes="(min-width: 801px) 30vw, 80vw" alt={hero.name}
                            loading="lazy" fetchPriority="low" placeholder="blur" />
                    </div>
                    <figcaption><MapPin size={15} />{text.location}</figcaption>
                </figure>
                <div className="about-copy" data-reveal>
                    <SectionTitle locale={locale}>{text.heading}</SectionTitle>
                    <h3>
                        {text.lead.intro}<strong>{text.lead.launch}</strong>
                        {text.lead.bridge}<strong>{text.lead.growth}</strong>{text.lead.end}
                    </h3>
                    <p>{text.bio}</p>
                    <p>{text.approach}</p>
                    <a href="#contact" className="text-link">{text.contact} <ArrowUpRight className="directional" size={19} /></a>
                </div>
            </div>
        </section>
    );
}
