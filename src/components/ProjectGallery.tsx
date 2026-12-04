"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { GalleryLabels } from "@/data/portfolioCopy";
import { formatNumber, type Locale } from "@/lib/locale";

type Slide = { src: string; caption: string };

export default function ProjectGallery({ title, slides, labels, locale }: {
    title: string;
    slides: Slide[];
    labels: GalleryLabels;
    locale: Locale;
}) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const thumbnailStrip = useRef<HTMLDivElement>(null);
    const titleId = useId();
    const [hasOpened, setHasOpened] = useState(false);
    const [index, setIndex] = useState(0);
    const slide = slides[index];

    function open(firstSlide: number) {
        setIndex(firstSlide);
        setHasOpened(true);
        dialogRef.current?.showModal();
    }

    function step(delta: number) {
        setIndex((current) => (current + delta + slides.length) % slides.length);
    }

    useEffect(() => {
        if (!dialogRef.current?.open) return;
        const strip = thumbnailStrip.current;
        const thumbnail = strip?.children[index];
        if (!strip || !thumbnail) return;
        const viewport = strip.getBoundingClientRect();
        const image = thumbnail.getBoundingClientRect();
        const offset = Math.min(0, image.left - viewport.left) + Math.max(0, image.right - viewport.right);
        strip.scrollBy({ left: offset });
    }, [index, hasOpened]);

    return (
        <>
            <div className="project-screenshots" role="group" aria-label={labels.gallerySuffix}>
                {slides.map(({ src, caption }, slideIndex) => (
                    <figure key={src}>
                        <button type="button" className="screenshot-tile" aria-haspopup="dialog"
                            aria-label={`${labels.enlarge}: ${caption}`} onClick={() => open(slideIndex)}>
                            <Image src={src} alt="" fill sizes="(max-width: 599px) 83vw, (max-width: 1393px) 42vw, 580px" />
                            <span className="screenshot-enlarge"><Maximize size={16} aria-hidden="true" /></span>
                        </button>
                        <figcaption>{caption}</figcaption>
                    </figure>
                ))}
            </div>
            <dialog ref={dialogRef} className="gallery-dialog" aria-labelledby={titleId}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                onKeyDown={(event) => {
                    if (event.altKey || event.metaKey || event.ctrlKey) return;
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    const forward = locale === "ar" ? "ArrowLeft" : "ArrowRight";
                    step(event.key === forward ? 1 : -1);
                }}>
                <div className="gallery-frame">
                    <header className="gallery-header">
                        <h2 id={titleId}>{title}<span className="sr-only"> · {labels.gallerySuffix}</span></h2>
                        <button type="button" autoFocus className="icon-button gallery-close"
                            aria-label={labels.close} onClick={() => dialogRef.current?.close()}>
                            <X size={22} />
                        </button>
                    </header>
                    <figure>
                        <div className="gallery-stage">
                            {hasOpened && (
                                <Image key={slide.src} src={slide.src} alt="" fill loading="eager"
                                    sizes="(min-width: 1100px) 1024px, 92vw" className="gallery-image" />
                            )}
                        </div>
                        <figcaption className="gallery-controls">
                            <p aria-live="polite" aria-atomic="true">
                                <span className="gallery-counter" dir="ltr">
                                    {formatNumber(index + 1, locale)} / {formatNumber(slides.length, locale)}
                                </span>
                                <span>{slide.caption}</span>
                            </p>
                            <div className="gallery-arrows">
                                <button type="button" className="icon-button" aria-label={labels.previous} onClick={() => step(-1)}>
                                    <ArrowLeft size={19} className="directional" />
                                </button>
                                <button type="button" className="icon-button" aria-label={labels.next} onClick={() => step(1)}>
                                    <ArrowRight size={19} className="directional" />
                                </button>
                            </div>
                        </figcaption>
                    </figure>
                    {hasOpened && (
                        <div className="gallery-thumbnails" ref={thumbnailStrip} role="group" aria-label={labels.thumbnails}>
                            {slides.map(({ src, caption }, slideIndex) => (
                                <button type="button" key={src} aria-label={caption} title={caption}
                                    aria-pressed={index === slideIndex} onClick={() => setIndex(slideIndex)}>
                                    <Image src={src} alt="" fill sizes="104px" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </dialog>
        </>
    );
}
