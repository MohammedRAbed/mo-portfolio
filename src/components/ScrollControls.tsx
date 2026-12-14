"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";

export default function ScrollControls({ backToTopLabel }: { backToTopLabel: string }) {
    const topLinkRef = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        const topLink = topLinkRef.current;
        if (!topLink) return;

        const root = document.documentElement;
        const progressBar = document.querySelector<HTMLProgressElement>(".page-scroll-progress");
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const listeners = new AbortController();
        const { signal } = listeners;
        const anchors = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-links a"))
            .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }));
        let current: HTMLAnchorElement | undefined;
        let maxScroll = 0;
        let progressFrame = 0;
        let scrollFrame = 0;

        const updateProgress = () => {
            progressFrame = 0;
            const y = window.scrollY;
            const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
            if (progressBar) progressBar.value = progress * 100;
            const threshold = Math.max(120, window.innerHeight * .28);
            const active = y >= maxScroll - 1 ? anchors.at(-1)?.link
                : anchors.filter(({ section }) => section && section.getBoundingClientRect().top <= threshold).at(-1)?.link;
            if (current !== active) {
                current?.removeAttribute("aria-current");
                active?.setAttribute("aria-current", "location");
                current = active;
            }
            topLink.toggleAttribute("data-visible", y >= Math.min(320, maxScroll / 2) && y > 0);
        };

        function queueProgress() {
            if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
        }

        function measurePage() {
            maxScroll = Math.max(0, root.scrollHeight - root.clientHeight);
            queueProgress();
        }

        function stopScrolling() {
            if (!scrollFrame) return;
            cancelAnimationFrame(scrollFrame);
            scrollFrame = 0;
        }

        function animateScroll(destination: number) {
            const start = window.scrollY;
            const distance = destination - start;
            if (Math.abs(distance) < 1) {
                window.scrollTo({ top: destination, behavior: "instant" });
                return;
            }

            const duration = Math.min(900, Math.max(450, Math.abs(distance) * .25));
            const startTime = performance.now();
            function step(now: number) {
                const time = Math.min(1, (now - startTime) / duration);
                const eased = 1 - (1 - time) ** 3;
                window.scrollTo({ top: start + distance * eased, behavior: "instant" });
                scrollFrame = time < 1 ? requestAnimationFrame(step) : 0;
            }
            scrollFrame = requestAnimationFrame(step);
        }

        function scrollToFragment(event: MouseEvent) {
            if (event.defaultPrevented || motion.matches || event.button !== 0 ||
                event.ctrlKey || event.altKey || event.shiftKey || event.metaKey ||
                !(event.target instanceof Element)) return;

            const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
            if (!link?.hash || link.target || link.hasAttribute("download") || link.hash === "#main") return;
            const target = document.getElementById(link.hash.slice(1));
            if (!target) return;

            event.preventDefault();
            stopScrolling();
            if (location.hash !== link.hash) history.pushState(null, "", link.hash);

            const atTop = target === document.body;
            const focusTarget = atTop ? document.getElementById("portfolio-title") : target;
            if (focusTarget && !focusTarget.hasAttribute("tabindex")) focusTarget.tabIndex = -1;
            focusTarget?.focus({ preventScroll: true });

            const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
            const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
            const y = atTop ? 0 : target.getBoundingClientRect().top + window.scrollY - padding - margin;
            animateScroll(Math.max(0, Math.min(maxScroll, y)));
        }

        const resizeObserver = new ResizeObserver(measurePage);
        resizeObserver.observe(document.body);
        window.addEventListener("resize", measurePage, { signal });
        window.addEventListener("scroll", queueProgress, { passive: true, signal });
        window.addEventListener("wheel", stopScrolling, { passive: true, signal });
        window.addEventListener("pointerdown", stopScrolling, { passive: true, signal });
        window.addEventListener("keydown", stopScrolling, { signal });
        window.addEventListener("popstate", stopScrolling, { signal });
        window.addEventListener("pagehide", stopScrolling, { signal });
        document.addEventListener("click", scrollToFragment, { signal });
        motion.addEventListener("change", stopScrolling, { signal });
        measurePage();

        return () => {
            listeners.abort();
            resizeObserver.disconnect();
            stopScrolling();
            cancelAnimationFrame(progressFrame);
        };
    }, []);

    return (
        <a ref={topLinkRef} href="#top" className="back-to-top" aria-label={backToTopLabel} title={backToTopLabel}>
            <ArrowUp size={19} aria-hidden="true" />
        </a>
    );
}
