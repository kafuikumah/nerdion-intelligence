"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/work";

/*
 * The project index: a big typographic list. On pointer devices the hovered
 * project's screen follows the cursor.
 */
export function WorkIndex() {
    const [hover, setHover] = useState<number | null>(null);
    const box = useRef<HTMLDivElement>(null);
    const prev = useRef<HTMLDivElement>(null);

    const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || !box.current || !prev.current) return;
        const r = box.current.getBoundingClientRect();
        prev.current.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%)`;
    };

    return (
        <div ref={box} className="wi" onPointerMove={move} onPointerLeave={() => setHover(null)}>
            <ol className="wi-list">
                {PROJECTS.map((p, i) => (
                    <li key={p.slug} style={{ "--acc": p.accent } as CSSProperties}>
                        <Link
                            href={`#${p.slug}`}
                            className={`wi-row${hover !== null && hover !== i ? " is-dim" : ""}`}
                            onPointerEnter={() => setHover(i)}
                            onFocus={() => setHover(i)}
                            onBlur={() => setHover(null)}
                            data-fx="off"
                        >
                            <span className="wi-n">0{i + 1}</span>
                            <span className="wi-t">{p.product}</span>
                            <span className="wi-c">{p.client}</span>
                            <span className="wi-s">{p.sector}</span>
                            <ArrowUpRight className="wi-a" />
                        </Link>
                    </li>
                ))}
            </ol>
            <div ref={prev} className={`wi-prev${hover !== null ? " is-on" : ""}`} aria-hidden>
                {PROJECTS.map((p, i) => (
                    <Image
                        key={p.slug}
                        src={p.screens[0].src}
                        alt=""
                        fill
                        sizes="420px"
                        className={`object-cover object-top transition-opacity duration-300 ${hover === i ? "opacity-100" : "opacity-0"}`}
                    />
                ))}
            </div>
        </div>
    );
}
