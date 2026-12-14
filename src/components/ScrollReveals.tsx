"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
    useEffect(() => {
        if (!("IntersectionObserver" in window)) return;

        const availability = document.querySelector(".availability");
        let availabilityVisible = false;

        function syncAvailabilityPulse() {
            availability?.toggleAttribute("data-pulsing", availabilityVisible && !document.hidden);
        }

        // Prepare only offscreen content so the first paint and restored scroll positions stay visible.
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const belowViewport = reducedMotion.matches
            ? []
            : [...document.querySelectorAll<HTMLElement>("[data-reveal]")]
                .filter((element) =>
                    !element.hasAttribute("data-entered") && element.getBoundingClientRect().top >= window.innerHeight);
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.target === availability) {
                    availabilityVisible = entry.isIntersecting;
                    syncAvailabilityPulse();
                    continue;
                }
                if (!entry.isIntersecting || !entry.target.hasAttribute("data-reveal-pending")) continue;
                reveal(entry.target, !entry.target.contains(document.activeElement));
            }
        });

        function reveal(element: Element, animate: boolean) {
            observer.unobserve(element);
            element.removeAttribute("data-reveal-pending");
            element.setAttribute("data-entered", animate ? "animated" : "instant");
        }

        function showRemaining() {
            if (!reducedMotion.matches) return;
            for (const element of belowViewport) {
                if (element.hasAttribute("data-reveal-pending")) reveal(element, false);
            }
        }

        function revealOnFocus(event: FocusEvent) {
            if (!(event.target instanceof Element)) return;
            const element = event.target.closest("[data-reveal-pending]");
            if (element) reveal(element, false);
        }

        if (availability) {
            observer.observe(availability);
            document.addEventListener("visibilitychange", syncAvailabilityPulse);
        }
        for (const element of belowViewport) {
            element.setAttribute("data-reveal-pending", "");
            observer.observe(element);
        }
        if (belowViewport.length > 0) document.addEventListener("focusin", revealOnFocus);
        reducedMotion.addEventListener("change", showRemaining);

        return () => {
            observer.disconnect();
            reducedMotion.removeEventListener("change", showRemaining);
            document.removeEventListener("visibilitychange", syncAvailabilityPulse);
            document.removeEventListener("focusin", revealOnFocus);
            availability?.removeAttribute("data-pulsing");
            belowViewport.forEach((element) => element.removeAttribute("data-reveal-pending"));
        };
    }, []);

    return null;
}
