"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand";
import ThemeSwitcher from "./ThemeSwitcher";
import { portfolioCopy, sectionLinks } from "@/data/portfolioCopy";
import { localePaths, type Locale } from "@/lib/locale";

const languageOptions = [
    { code: "en", label: "EN", name: "English" },
    { code: "ar", label: "العربية", name: "العربية" },
] as const;

export default function Navbar({ locale, resumeUrl }: { locale: Locale; resumeUrl: string }) {
    const [open, setOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const firstLink = useRef<HTMLAnchorElement>(null);
    const { navigation: text, scroll } = portfolioCopy[locale];

    useEffect(() => {
        if (open) firstLink.current?.focus();
    }, [open]);

    return (
        <header className="masthead" onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
                setOpen(false);
                menuButton.current?.focus();
            }
        }}>
            <div className="wrap masthead-inner">
                <Brand locale={locale} />
                <nav id="site-navigation" aria-label={text.label} className={open ? "nav-links is-open" : "nav-links"}>
                    {sectionLinks.map((section, index) => (
                        <a key={section} ref={index === 0 ? firstLink : undefined} href={`#${section}`} onClick={() => setOpen(false)}>
                            {text.links[section]}
                        </a>
                    ))}
                </nav>
                <div className="header-actions">
                    <nav className="language-switch" aria-label={text.language} dir="ltr">
                        {languageOptions.map(({ code, label, name }) => {
                            if (code === locale) {
                                return (
                                    <span key={code} lang={code} aria-current="page">
                                        <span className="sr-only">{name}</span>
                                        <span aria-hidden="true">{label}</span>
                                    </span>
                                );
                            }

                            const href = localePaths[code];

                            return (
                                <a key={code} href={href} lang={code} hrefLang={code} aria-label={name}
                                    onClick={(event) => {
                                        if (!location.hash || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                                        event.preventDefault();
                                        location.assign(href + location.hash);
                                    }}>
                                    {label}
                                </a>
                            );
                        })}
                    </nav>
                    <ThemeSwitcher label={text.theme} />
                    <a className="resume-link" href={resumeUrl} target="_blank" rel="noreferrer">{text.resume} <ArrowUpRight className="directional" size={15} /></a>
                    <button ref={menuButton} type="button" className="icon-button menu-toggle" aria-label={open ? text.close : text.open}
                        aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
            <progress className="page-scroll-progress" max={100} aria-label={scroll.position} />
        </header>
    );
}
