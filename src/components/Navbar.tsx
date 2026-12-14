"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe2, Menu, X } from "lucide-react";
import Brand from "./Brand";
import ThemeSwitcher from "./ThemeSwitcher";
import { portfolioCopy, sectionLinks } from "@/data/portfolioCopy";
import { localePaths, type Locale } from "@/lib/locale";

export default function Navbar({ locale }: { locale: Locale }) {
    const [open, setOpen] = useState(false);
    const header = useRef<HTMLElement>(null);
    const menuButton = useRef<HTMLButtonElement>(null);
    const firstLink = useRef<HTMLAnchorElement>(null);
    const { navigation: text, scroll } = portfolioCopy[locale];
    const language = locale === "en" ? "ar" : "en";

    useEffect(() => {
        if (!open) return;
        firstLink.current?.focus();
        function closeOutside(event: Event) {
            if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
        }
        const desktop = window.matchMedia("(min-width: 961px)");
        const close = () => setOpen(false);
        desktop.addEventListener("change", close);
        document.addEventListener("pointerdown", closeOutside);
        document.addEventListener("focusin", closeOutside);
        return () => {
            desktop.removeEventListener("change", close);
            document.removeEventListener("pointerdown", closeOutside);
            document.removeEventListener("focusin", closeOutside);
        };
    }, [open]);

    return (
        <header ref={header} className="masthead" onKeyDown={(event) => {
            if (event.key === "Escape" && open) {
                setOpen(false);
                menuButton.current?.focus();
            }
        }} onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}>
            <div className="wrap masthead-inner">
                <Brand locale={locale} />
                <nav id="site-navigation" aria-label={text.label} className={open ? "nav-links is-open" : "nav-links"}>
                    {sectionLinks.map((section, index) => (
                        <a key={section} ref={index === 0 ? firstLink : undefined} href={`#${section}`}>
                            {text.links[section]}
                        </a>
                    ))}
                </nav>
                <div className="header-actions">
                    <a className="language-switch" href={localePaths[language]} lang={language} hrefLang={language}
                        title={text.language} onClick={(event) => {
                            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                            const current = header.current?.querySelector(".nav-links [aria-current]")?.getAttribute("href");
                            event.preventDefault();
                            location.assign(localePaths[language] + (current ?? ""));
                        }}>
                        <Globe2 size={17} aria-hidden="true" />
                        <span>{language === "ar" ? "العربية" : "English"}</span>
                    </a>
                    <ThemeSwitcher label={text.theme} />
                    <a className="talk-link button" href="#contact">{text.talk} <ArrowUpRight className="directional" size={17} /></a>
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
