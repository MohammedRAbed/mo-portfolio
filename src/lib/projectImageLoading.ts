import { getImageProps } from "next/image";

export const screenshotSizes = "(max-width: 599px) 83vw, (max-width: 1393px) 42vw, 580px";
export const galleryImageSizes = "(min-width: 1100px) 1024px, 92vw";

export function preloadProjectImage(source: string, sizes: string) {
    // Reuse Next's responsive URLs so the displayed image can share this request.
    const { props } = getImageProps({ src: source, alt: "", fill: true, sizes });
    const image = new window.Image();
    image.fetchPriority = "low";
    image.sizes = sizes;
    if (props.srcSet) image.srcset = props.srcSet;
    image.src = props.src;
}
