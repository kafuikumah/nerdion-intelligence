"use client";

import { useEffect, useRef } from "react";
import { CURSOR, LETTER_PATHS, LOGO_VIEWBOX, MARK, TM_PATH } from "./logo-paths";

/*
 * Footer finale: the full Nerdion logo, set large and greyed out. On hover
 * every letter flickers through random glyphs (in place, squeezed to the
 * real letter's width so nothing shifts), then resolves left to right into
 * the true logo letter, turning white as it lands. The mark lights up and
 * its cursor starts blinking. Leaving fades it back to grey.
 *
 * Touch screens get the same reveal once, when it scrolls into view.
 */

// Letter boxes in logo space (from the wordmark paths): N e r d i o n.
const LETTERS = [
    { ch: "N", x0: 674.5, x1: 844.3 },
    { ch: "e", x0: 860.9, x1: 1003.3 },
    { ch: "r", x0: 1015.1, x1: 1102.6 },
    { ch: "d", x0: 1101.3, x1: 1246.8 },
    { ch: "i", x0: 1266.1, x1: 1301.5 },
    { ch: "o", x0: 1313.0, x1: 1460.3 },
    { ch: "n", x0: 1472.6, x1: 1609.6 },
];
const BASELINE = 655;
const FONT_SIZE = 290; // Zalando Sans cap height ≈ 0.715em → matches the 207-unit "N"
const UPPER = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%&*+=<>";
const LOWER = "abcdefghjkmnopqrstuvwxyz0123456789#%&*+=<>";
const STEP = 55; // ms between glyph swaps
const RESOLVE_START = 260; // first letter lands after this
const RESOLVE_EACH = 95; // then one letter every this many ms

const { x, y, size, r } = MARK;
const c = CURSOR;
const MARK_WITH_SLOT =
    `M${x + r} ${y}H${x + size - r}A${r} ${r} 0 0 1 ${x + size} ${y + r}` +
    `V${y + size - r}A${r} ${r} 0 0 1 ${x + size - r} ${y + size}` +
    `H${x + r}A${r} ${r} 0 0 1 ${x} ${y + size - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z` +
    `M${c.x} ${c.y}h${c.w}v${c.h}h${-c.w}Z`;

export function FooterWordmark() {
    const svg = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const el = svg.current;
        if (!el) return;
        const paths = [...el.querySelectorAll<SVGPathElement>(".fw-ch")];
        const glyphs = [...el.querySelectorAll<SVGTextElement>(".fw-gl")];
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
        let timer = 0;
        let live = false;

        const settle = (i: number) => {
            glyphs[i].style.opacity = "0";
            paths[i].style.opacity = "1";
            paths[i].classList.add("is-on");
        };

        const reset = () => {
            window.clearInterval(timer);
            live = false;
            el.classList.remove("is-live");
            paths.forEach((p, i) => {
                p.style.opacity = "1";
                p.classList.remove("is-on");
                glyphs[i].style.opacity = "0";
            });
        };

        const play = () => {
            if (live) return;
            live = true;
            el.classList.add("is-live");
            if (reduce) { paths.forEach((_, i) => settle(i)); return; }

            const t0 = performance.now();
            const tick = () => {
                const t = performance.now() - t0;
                let done = true;
                LETTERS.forEach((L, i) => {
                    const landsAt = RESOLVE_START + i * RESOLVE_EACH;
                    if (t >= landsAt) { if (!paths[i].classList.contains("is-on")) settle(i); return; }
                    done = false;
                    const pool = L.ch === L.ch.toUpperCase() ? UPPER : LOWER;
                    paths[i].style.opacity = "0";
                    glyphs[i].style.opacity = "1";
                    glyphs[i].textContent = pool[(Math.random() * pool.length) | 0];
                });
                if (done) window.clearInterval(timer);
            };
            tick();
            timer = window.setInterval(tick, STEP);
        };

        let io: IntersectionObserver | null = null;
        if (canHover) {
            el.addEventListener("pointerenter", play);
            el.addEventListener("pointerleave", reset);
            el.addEventListener("focus", play);
            el.addEventListener("blur", reset);
        } else {
            io = new IntersectionObserver(([e]) => {
                if (e.isIntersecting) { play(); io?.disconnect(); }
            }, { threshold: 0.6 });
            io.observe(el);
        }

        return () => {
            window.clearInterval(timer);
            io?.disconnect();
            el.removeEventListener("pointerenter", play);
            el.removeEventListener("pointerleave", reset);
            el.removeEventListener("focus", play);
            el.removeEventListener("blur", reset);
        };
    }, []);

    return (
        <div className="fw-wrap">
            <svg
                ref={svg}
                viewBox={LOGO_VIEWBOX}
                className="fw"
                role="img"
                aria-label="Nerdion"
                tabIndex={0}
            >
                <path d={MARK_WITH_SLOT} fillRule="evenodd" className="fw-mark" />
                <rect x={c.x} y={c.y} width={c.w} height={c.h} className="fw-plug" />
                <path d={TM_PATH} className="fw-tm" />
                {LETTER_PATHS.map((d, i) => (
                    <path key={i} d={d} className="fw-ch" style={{ ["--i" as string]: i }} />
                ))}
                {LETTERS.map((L, i) => (
                    <text
                        key={i}
                        className="fw-gl"
                        x={(L.x0 + L.x1) / 2}
                        y={BASELINE}
                        fontSize={FONT_SIZE}
                        textAnchor="middle"
                        textLength={L.x1 - L.x0}
                        lengthAdjust="spacingAndGlyphs"
                        aria-hidden="true"
                        style={{ opacity: 0 }}
                    >
                        {L.ch}
                    </text>
                ))}
            </svg>
        </div>
    );
}
