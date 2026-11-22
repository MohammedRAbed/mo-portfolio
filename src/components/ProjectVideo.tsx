"use client";

import { ArrowUpRight, Play, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { VideoLabels } from "@/data/portfolioCopy";

export default function ProjectVideo({ title, videoId, labels, triggerId }: {
    title: string;
    videoId: string;
    labels: VideoLabels;
    triggerId?: string;
}) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button type="button" id={triggerId} className="gallery-trigger" aria-haspopup="dialog" onClick={() => {
                dialogRef.current?.showModal();
                setIsOpen(true);
            }}>
                <Play size={17} aria-hidden="true" />
                {labels.video}<span className="sr-only">: {title}</span>
            </button>
            <dialog ref={dialogRef} className="gallery-dialog project-video-dialog" aria-labelledby={titleId}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                onClose={(event) => {
                    if (!event.currentTarget.open) setIsOpen(false);
                }}>
                <div className="gallery-frame">
                    <header className="gallery-header">
                        <h2 id={titleId}>{title}</h2>
                        <button type="button" autoFocus className="icon-button gallery-close"
                            aria-label={labels.closeVideo} onClick={() => dialogRef.current?.close()}>
                            <X size={22} />
                        </button>
                    </header>
                    <div className="project-video-stage">
                        {isOpen && (
                            <iframe src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                                title={`${labels.video}: ${title}`}
                                referrerPolicy="strict-origin-when-cross-origin"
                                allow="encrypted-media; picture-in-picture" allowFullScreen />
                        )}
                    </div>
                    <a className="source-link" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noreferrer">
                        {labels.watchOnYouTube} <ArrowUpRight className="directional" size={15} aria-hidden="true" />
                    </a>
                </div>
            </dialog>
        </>
    );
}
