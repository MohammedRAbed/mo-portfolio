"use client";

import { useState, type ReactNode } from "react";
import DisclosureIcon from "./DisclosureIcon";
import DisclosurePanel from "./DisclosurePanel";

export default function ExperienceDisclosure({ id, summary, skills, children }: {
    id: string;
    summary: ReactNode;
    skills: ReactNode;
    children: ReactNode;
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className="timeline-role">
            <button type="button" className="timeline-toggle disclosure-trigger" aria-expanded={open}
                aria-controls={id} onClick={() => setOpen((current) => !current)}>
                {summary}
                <DisclosureIcon />
            </button>
            <DisclosurePanel id={id} open={open}>
                {children}
                {skills}
            </DisclosurePanel>
        </div>
    );
}
