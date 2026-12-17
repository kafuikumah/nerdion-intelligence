import Image from "next/image";

/** A screenshot in a minimal browser chrome. */
export function BrowserFrame({
    src,
    alt,
    url,
    priority,
    sizes = "(max-width: 1024px) 100vw, 60vw",
    className = "",
}: {
    src: string;
    alt: string;
    url: string;
    priority?: boolean;
    sizes?: string;
    className?: string;
}) {
    const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return (
        <figure className={`bf ${className}`}>
            <div className="bf-bar" aria-hidden>
                <span />
                <span />
                <span />
                <em>{host}</em>
            </div>
            <div className="bf-shot">
                <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
            </div>
        </figure>
    );
}
