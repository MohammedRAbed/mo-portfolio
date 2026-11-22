"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeSwitcher({ label }: { label: string }) {
    const { setTheme } = useTheme();
    return (
        <button type="button" className="icon-button theme-toggle" aria-label={label}
            onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}>
            <Moon className="moon" size={18} /><Sun className="sun" size={18} />
        </button>
    );
}
