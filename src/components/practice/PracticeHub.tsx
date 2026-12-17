"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { armSfx, flip } from "@/lib/sfx";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRACTICES } from "@/lib/practices";

/*
 * Practice areas as a hub. The core is the Nerdion mark split into four
 * tiles, one per practice; six capabilities orbit it as "extensions".
 *
 * Large screens: the section pins and scrolling walks through the four
 * practices (the 01–04 rail tracks it, and clicking scrolls there).
 * Hover or focus an extension to light its connection and read it.
 * Small screens: tabs, no pinning.
 */

const R_SAT = 228; // centre → satellite centre (in a 600 box)
const R_CORE = 122;
const SAT = 46;
const ANGLES = [-90, -30, 30, 90, 150, 210];
const rad = (a: number) => (a * Math.PI) / 180;
const at = (r: number, a: number) => [300 + r * Math.cos(rad(a)), 300 + r * Math.sin(rad(a))] as const;

export function PracticeHub() {
    const [active, setActive] = useState(0);
    const [hovered, setHovered] = useState<{ p: number; i: number } | null>(null);
    const ref = useRef<HTMLElement>(null);
    const pinned = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const mq = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");
        let raf = 0;
        let shown = -1;
        armSfx();
        const read = () => {
            raf = 0;
            pinned.current = mq.matches;
            if (!mq.matches) return;
            const r = el.getBoundingClientRect();
            const span = r.height - window.innerHeight;
            if (span <= 0) return;
            const p = Math.min(0.999, Math.max(0, -r.top / span));
            const i = Math.floor(p * PRACTICES.length);
            if (shown !== -1 && i !== shown) flip(i > shown ? 1 : -1);
            shown = i;
            setActive((cur) => (cur === i ? cur : i));
            el.style.setProperty("--ph-p", p.toFixed(3));
        };
        const on = () => {
            if (!raf) raf = requestAnimationFrame(read);
        };
        read();
        window.addEventListener("scroll", on, { passive: true });
        window.addEventListener("resize", on);
        mq.addEventListener("change", on);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", on);
            window.removeEventListener("resize", on);
            mq.removeEventListener("change", on);
        };
    }, []);

    const select = useCallback((i: number) => {
        const el = ref.current;
        if (el && pinned.current) {
            const r = el.getBoundingClientRect();
            const span = r.height - window.innerHeight;
            const top = window.scrollY + r.top + (span * (i + 0.5)) / PRACTICES.length;
            window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        } else {
            setActive(i);
        }
    }, []);

    // hover belongs to the practice it was made on, so switching practice clears it
    const hover = hovered && hovered.p === active ? hovered.i : null;
    const setHover = (i: number | null) => setHovered(i === null ? null : { p: active, i });
    const p = PRACTICES[active];
    const cap = hover !== null ? p.capabilities[hover] : null;

    return (
        <section ref={ref} className="ph" aria-labelledby="ph-title">
            <div className="ph-stage">
                <div className="ph-bg" aria-hidden />
                <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 h-full grid lg:grid-cols-12 gap-10 lg:gap-6 items-center py-16 lg:py-0">
                    {/* copy + detail */}
                    <div className="lg:col-span-4 lg:pr-4">
                        <h2 id="ph-title" className="font-display text-4xl lg:text-[3.4rem] leading-[1.02] tracking-tight text-text-primary">
                            Four practices.
                            <br />
                            One foundation.
                        </h2>
                        <p className="mt-5 text-base text-text-secondary leading-relaxed max-w-md">
                            Every engagement draws on the same core: one senior team, one data foundation, four ways in. Hover or tap an extension to see what it does.
                        </p>

                        {/* mobile tabs */}
                        <div className="ph-tabs lg:hidden mt-8" role="tablist" aria-label="Practice areas">
                            {PRACTICES.map((q, i) => (
                                <button
                                    key={q.id}
                                    role="tab"
                                    aria-selected={i === active}
                                    onClick={() => select(i)}
                                    data-fx="off"
                                >
                                    <span>{q.n}</span> {q.short}
                                </button>
                            ))}
                        </div>

                        <div className="ph-detail mt-8 lg:mt-12" aria-live="polite" key={`${active}-${hover}`}>
                            {cap ? (
                                <>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="ph-detail-ico">
                                            <cap.Icon className="w-5 h-5" strokeWidth={1.6} />
                                        </span>
                                        <span className="text-xs font-medium tracking-[0.12em] uppercase text-text-secondary">
                                            {p.n} · {p.short}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-2xl lg:text-3xl tracking-tight text-text-primary mb-3">{cap.name}</h3>
                                    <p className="text-text-secondary leading-relaxed">{cap.text}</p>
                                </>
                            ) : (
                                <>
                                    <p className="ph-num">{p.n}</p>
                                    <h3 className="font-display text-2xl lg:text-3xl tracking-tight text-text-primary mb-3">{p.title}</h3>
                                    <p className="text-text-secondary leading-relaxed mb-6">{p.summary}</p>
                                    <Link
                                        href={`/services#${p.id}`}
                                        className="inline-flex items-center gap-2 text-sm font-medium text-[#146EF5] hover:gap-3 transition-all"
                                    >
                                        Explore {p.short.toLowerCase()} <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* hub */}
                    <div className="lg:col-span-7 flex justify-center">
                        <div className="ph-hub" style={{ "--n": active } as CSSProperties}>
                            <svg viewBox="0 0 600 600" className="ph-svg" aria-hidden>
                                <defs>
                                    <radialGradient id="ph-halo">
                                        <stop offset="0" stopColor="#146EF5" stopOpacity=".28" />
                                        <stop offset="1" stopColor="#146EF5" stopOpacity="0" />
                                    </radialGradient>
                                </defs>
                                <circle cx={300} cy={300} r={250} fill="url(#ph-halo)" className="ph-halo" />
                                <circle cx={300} cy={300} r={R_SAT} className="ph-orbit" />
                                <circle cx={300} cy={300} r={168} className="ph-ring ph-ring--a" pathLength={100} />
                                <circle cx={300} cy={300} r={150} className="ph-ring ph-ring--b" pathLength={100} />
                                {ANGLES.map((a, i) => {
                                    const [x1, y1] = at(R_CORE + 10, a);
                                    const [x2, y2] = at(R_SAT - SAT - 6, a);
                                    const [jx, jy] = at(R_CORE, a);
                                    const on = hover === i;
                                    return (
                                        <g key={`${active}-${i}`} className={`ph-link${on ? " is-on" : ""}`}>
                                            <line x1={x1} y1={y1} x2={x2} y2={y2} className="ph-line" />
                                            <circle cx={x2} cy={y2} r={2.6} className="ph-end" />
                                            <circle r={3.4} className="ph-packet">
                                                <animateMotion
                                                    path={`M${x2} ${y2} L${x1} ${y1}`}
                                                    dur={on ? "0.9s" : "2.6s"}
                                                    begin={`${-i * 0.43}s`}
                                                    repeatCount="indefinite"
                                                />
                                            </circle>
                                            <g transform={`translate(${jx} ${jy})`} className="ph-junction">
                                                <circle r={11} />
                                                <path d="M-4.5 0 H4.5 M0 -4.5 V4.5" />
                                            </g>
                                        </g>
                                    );
                                })}
                            </svg>

                            {/* core */}
                            <div className={`ph-core${hover !== null ? " is-linked" : ""}`}>
                                <div className="ph-mark" role="group" aria-label="Practice areas">
                                    {PRACTICES.map((q, i) => (
                                        <button
                                            key={q.id}
                                            className="ph-tile"
                                            aria-pressed={i === active}
                                            aria-label={q.title}
                                            onClick={() => select(i)}
                                            data-fx="off"
                                        >
                                            <q.Icon strokeWidth={1.7} />
                                        </button>
                                    ))}
                                    <span className="ph-cursor" aria-hidden />
                                </div>
                                <p className="ph-core-label">
                                    <span>{p.n}</span> {p.short}
                                </p>
                            </div>

                            {/* extensions */}
                            {p.capabilities.map((c, i) => {
                                const [x, y] = at(R_SAT, ANGLES[i]);
                                return (
                                    <button
                                        key={`${active}-${c.name}`}
                                        className={`ph-sat${hover === i ? " is-on" : ""}`}
                                        style={{ left: `${(x / 600) * 100}%`, top: `${(y / 600) * 100}%`, "--i": i } as CSSProperties}
                                        onMouseEnter={() => setHover(i)}
                                        onMouseLeave={() => setHover(null)}
                                        onFocus={() => setHover(i)}
                                        onBlur={() => setHover(null)}
                                        onClick={() => setHover(i)}
                                        aria-label={`${c.name}: ${c.text}`}
                                        data-fx="off"
                                    >
                                        <span className="ph-sat-disc">
                                            <c.Icon strokeWidth={1.6} />
                                        </span>
                                        <span className="ph-sat-label">{c.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* rail */}
                    <ol className="ph-rail hidden lg:flex lg:col-span-1" aria-label="Practice areas">
                        {PRACTICES.map((q, i) => (
                            <li key={q.id}>
                                <button onClick={() => select(i)} aria-current={i === active ? "step" : undefined} data-fx="off">
                                    <span className="ph-rail-n">{q.n}</span>
                                    <span className="ph-rail-t">{q.short}</span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
