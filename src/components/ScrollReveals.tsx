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
        const belowViewport = window.matchMedia("(prefers-reduced-motion: reduce)").matches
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
                entry.target.removeAttribute("data-reveal-pending");
                if (!entry.target.contains(document.activeElement)) {
                    entry.target.setAttribute("data-entered", "");
                }
                observer.unobserve(entry.target);
            }
        }, { rootMargin: "0px 0px -72px 0px" });

        function revealOnFocus(event: FocusEvent) {
            if (!(event.target instanceof Element)) return;
            const element = event.target.closest("[data-reveal-pending]");
            if (!element) return;

            element.removeAttribute("data-reveal-pending");
            observer.unobserve(element);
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

        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", syncAvailabilityPulse);
            document.removeEventListener("focusin", revealOnFocus);
            availability?.removeAttribute("data-pulsing");
            belowViewport.forEach((element) => element.removeAttribute("data-reveal-pending"));
        };
    }, []);

    return null;
}
