import { CURSOR, LETTER_PATHS, LOGO_VIEWBOX, MARK, TM_PATH } from "./logo-paths";

/*
 * The Nerdion logo: a rounded square with a terminal cursor cut out of its
 * bottom-right corner. The cursor is a real hole, so it shows whatever sits
 * behind the logo, and a "plug" of the mark's own colour fills it on and off
 * to make it blink. Letters type in one after another on load.
 *
 * Pure SVG + CSS (see .nl-* rules in globals.css): no client JS, so it
 * renders on the server and costs nothing to hydrate.
 */

const { x, y, size, r } = MARK;
const c = CURSOR;

// Rounded square with the cursor slot as an inner subpath (even-odd = hole).
const MARK_WITH_SLOT =
    `M${x + r} ${y}H${x + size - r}A${r} ${r} 0 0 1 ${x + size} ${y + r}` +
    `V${y + size - r}A${r} ${r} 0 0 1 ${x + size - r} ${y + size}` +
    `H${x + r}A${r} ${r} 0 0 1 ${x} ${y + size - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z` +
    `M${c.x} ${c.y}h${c.w}v${c.h}h${-c.w}Z`;

type Tone = "blue" | "white" | "ink";

const TONES: Record<Tone, { mark: string; type: string }> = {
    blue: { mark: "#146EF5", type: "#146EF5" },
    white: { mark: "#FFFFFF", type: "#FFFFFF" },
    ink: { mark: "#0A0A0A", type: "#0A0A0A" },
};

interface LogoProps {
    tone?: Tone;
    /** Colour of the letters if it should differ from the mark. */
    typeColor?: string;
    className?: string;
    /** Type the letters in on mount. */
    animate?: boolean;
    showTm?: boolean;
    title?: string;
}

export function NerdionLogo({
    tone = "blue",
    typeColor,
    className = "",
    animate = true,
    showTm = true,
    title = "Nerdion Systems",
}: LogoProps) {
    const t = TONES[tone];
    return (
        <svg
            viewBox={LOGO_VIEWBOX}
            className={`nl ${animate ? "nl--type" : ""} ${className}`}
            role="img"
            aria-label={title}
            focusable="false"
        >
            <path d={MARK_WITH_SLOT} fill={t.mark} fillRule="evenodd" className="nl-mark" />
            <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={t.mark} className="nl-plug" />
            <g fill={typeColor ?? t.type}>
                {LETTER_PATHS.map((d, i) => (
                    <path key={i} d={d} className="nl-ch" style={{ ["--i" as string]: i }} />
                ))}
                {showTm && <path d={TM_PATH} className="nl-tm" />}
            </g>
        </svg>
    );
}

/** Just the square mark, with its blinking cursor. */
export function NerdionMark({
    tone = "blue",
    className = "",
    title = "Nerdion",
}: {
    tone?: Tone;
    className?: string;
    title?: string;
}) {
    const t = TONES[tone];
    const pad = 0.5;
    return (
        <svg
            viewBox={`${x - pad} ${y - pad} ${size + pad * 2} ${size + pad * 2}`}
            className={`nl ${className}`}
            role="img"
            aria-label={title}
            focusable="false"
        >
            <path d={MARK_WITH_SLOT} fill={t.mark} fillRule="evenodd" className="nl-mark" />
            <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={t.mark} className="nl-plug" />
        </svg>
    );
}
