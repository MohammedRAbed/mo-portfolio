"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";

// Move a staircase of square pixels diagonally away from the toggle.
function pixelWipe() {
    const rows = 16;
    const pixel = window.innerHeight / rows;
    const steps = rows + Math.ceil(window.innerWidth / pixel);
    const rtl = document.documentElement.dir === "rtl";
    const edge = rtl ? "0%" : "100%";

    function polygon(step: number) {
        const points = [`${edge} 0%`];
        for (let row = 0; row < rows; row++) {
            const distance = (step - row) * pixel;
            const x = rtl ? distance : window.innerWidth - distance;
            points.push(`${x}px ${row * pixel}px`, `${x}px ${(row + 1) * pixel}px`);
        }
        return `polygon(${points.join(",")}, ${edge} 100%)`;
    }

    document.documentElement.animate(
        { clipPath: [polygon(0), polygon(steps)] },
        { duration: 520, easing: `steps(${steps})`, pseudoElement: "::view-transition-new(root)" },
    );
}

export default function ThemeSwitcher({ label }: { label: string }) {
    const { setTheme } = useTheme();

    function toggleTheme() {
        const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setTheme(next);
            return;
        }

        const transition = document.startViewTransition(() => {
            flushSync(() => setTheme(next));
        });
        // A second click can skip the pending transition.
        transition.ready.then(pixelWipe, () => {});
    }

    return (
        <button type="button" className="icon-button theme-toggle" aria-label={label} onClick={toggleTheme}>
            <Moon className="moon" size={18} /><Sun className="sun" size={18} />
        </button>
    );
}
