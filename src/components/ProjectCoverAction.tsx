"use client";

import { ArrowUpRight } from "lucide-react";

export default function ProjectCoverAction({ targetId, label }: { targetId: string; label: string }) {
    return (
        <button type="button" className="project-cover-action" aria-label={label}
            onClick={() => document.getElementById(targetId)?.click()}>
            <span className="project-cover-action-label" aria-hidden="true">
                {label}<ArrowUpRight className="directional" size={16} />
            </span>
        </button>
    );
}
