import type { ReactNode } from "react";

export default function DisclosurePanel({ id, open, labelledBy, children }: {
    id: string;
    open: boolean;
    labelledBy?: string;
    children?: ReactNode;
}) {
    return (
        <div id={id} className="disclosure-panel" data-open={open} inert={!open}
            role={labelledBy ? "region" : undefined} aria-labelledby={labelledBy}>
            <div className="disclosure-clip">{children}</div>
        </div>
    );
}
