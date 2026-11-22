import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import ScrollReveals from "@/components/ScrollReveals";
import { portfolioCopy } from "@/data/portfolioCopy";
import { portfolioData } from "@/data/portfolioData";
import type { Locale } from "@/lib/locale";

export default function Portfolio({ locale }: { locale: Locale }) {
    return (
        <>
            <Hero locale={locale} />
            <Projects locale={locale} />
            <About locale={locale} />
            <Skills locale={locale} />
            <Experience locale={locale} />
            <Education locale={locale} />
            <Contact locale={locale} text={portfolioCopy[locale].contact}
                links={portfolioData.personalInfo.socials} channelNames={portfolioCopy[locale].socials} />
            <ScrollReveals />
        </>
    );
}
