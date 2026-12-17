"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NerdionLogo } from "./NerdionLogo";

const KEY = "nerdion:splash";
export const SPLASH_DONE_EVENT = "nerdion:splash-done";

/** Inline <head> script: decides before first paint whether the splash shows. */
export const SPLASH_BOOT_SCRIPT = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("splash-skip")}else{d.classList.add("splash-active")}}catch(e){d.classList.add("splash-skip")}})();`;

export function isSplashDone() {
    if (typeof document === "undefined") return false;
    const d = document.documentElement;
    return d.classList.contains("splash-skip") || !d.classList.contains("splash-active");
}

const LINE_1 = "We build";
const LINE_2 = "technology for Africa and the world.";

/*
 * Loading bar: runs for at least MIN_MS, holds below 100% until the page has
 * finished loading, and never waits longer than MAX_MS in total.
 */
const MIN_MS = 1300;
const MAX_MS = 2600;
const HOLD = 92;

/** Fills the bar and counts the percentage, frame by frame, without re-rendering. */
function runProgress(bar: HTMLElement, label: HTMLElement, wrap: HTMLElement, signal: AbortSignal) {
    return new Promise<void>((resolve, reject) => {
        let loaded = document.readyState === "complete";
        const onLoad = () => { loaded = true; };
        if (!loaded) window.addEventListener("load", onLoad, { once: true });
        const t0 = performance.now();
        let shown = 0;
        let raf = 0;
        const paint = (pct: number) => {
            bar.style.transform = `scaleX(${pct / 100})`;
            wrap.style.setProperty("--p", String(pct / 100));
            label.textContent = `${Math.round(pct)}%`;
            wrap.setAttribute("aria-valuenow", String(Math.round(pct)));
        };
        const tick = (now: number) => {
            const t = now - t0;
            const done = loaded || t >= MAX_MS;
            // Ease toward 100 once loaded (or out of time), otherwise toward HOLD.
            const ease = 1 - Math.pow(1 - Math.min(1, t / MIN_MS), 3);
            const target = (done ? 100 : HOLD) * ease;
            shown = Math.max(shown, shown + (target - shown) * 0.18);
            if (done && t >= MIN_MS && target - shown < 0.4) shown = 100;
            paint(shown);
            if (shown >= 100) {
                window.removeEventListener("load", onLoad);
                resolve();
                return;
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        signal.addEventListener("abort", () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("load", onLoad);
            reject(new DOMException("aborted", "AbortError"));
        }, { once: true });
    });
}

const wait = (ms: number, signal: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
        const t = setTimeout(resolve, ms);
        signal.addEventListener("abort", () => { clearTimeout(t); reject(new DOMException("aborted", "AbortError")); }, { once: true });
    });

/*
 * Welcome sequence, after the NERDION.html hero: a blank page and a blinking
 * blue cursor that types the line, then the sheet wipes up. Once per tab
 * session; skippable by click, Enter, Escape or Space; skipped entirely
 * under reduced motion.
 */
export function SplashScreen() {
    const [phase, setPhase] = useState<"run" | "leaving" | "done">("run");
    const l1 = useRef<HTMLSpanElement>(null);
    const l2 = useRef<HTMLSpanElement>(null);
    const cur = useRef<HTMLSpanElement>(null);
    const prog = useRef<HTMLDivElement>(null);
    const fill = useRef<HTMLSpanElement>(null);
    const pct = useRef<HTMLSpanElement>(null);
    const ctrl = useRef<AbortController | null>(null);

    const finish = useCallback(() => {
        ctrl.current?.abort();
        setPhase((p) => (p === "run" ? "leaving" : p));
    }, []);

    useEffect(() => {
        const html = document.documentElement;
        if (html.classList.contains("splash-skip")) {
            // Already hidden by CSS before paint; just unmount on the next frame.
            const id = requestAnimationFrame(() => setPhase("done"));
            return () => cancelAnimationFrame(id);
        }
        const ac = new AbortController();
        ctrl.current = ac;
        const s = ac.signal;

        const typeInto = async (el: HTMLElement, text: string, base: number) => {
            const c = cur.current!;
            c.classList.remove("idle");
            for (let i = 1; i <= text.length; i++) {
                el.textContent = text.slice(0, i);
                el.appendChild(c);
                await wait(base + Math.random() * base * 0.8 + (text[i - 1] === " " ? base : 0), s);
            }
            c.classList.add("idle");
        };

        (async () => {
            try {
                await wait(650, s);
                await typeInto(l1.current!, LINE_1, 48);
                await wait(260, s);
                await typeInto(l2.current!, LINE_2, 20);
                await wait(250, s);
                prog.current!.classList.add("is-on");
                await runProgress(fill.current!, pct.current!, prog.current!, s);
                await wait(380, s);
                setPhase("leaving");
            } catch {
                /* skipped */
            }
        })();

        const onKey = (e: KeyboardEvent) => {
            if (["Escape", "Enter", " "].includes(e.key)) finish();
        };
        window.addEventListener("keydown", onKey);
        return () => {
            ac.abort();
            window.removeEventListener("keydown", onKey);
        };
    }, [finish]);

    useEffect(() => {
        if (phase !== "leaving") return;
        // Fill in the full line in case the visitor skipped mid-typing.
        if (l1.current && l2.current && cur.current) {
            l1.current.textContent = LINE_1;
            l2.current.textContent = LINE_2;
            l2.current.appendChild(cur.current);
        }
        const t = setTimeout(() => setPhase("done"), 850);
        return () => clearTimeout(t);
    }, [phase]);

    useEffect(() => {
        if (phase !== "done") return;
        const html = document.documentElement;
        html.classList.remove("splash-active");
        html.classList.add("splash-skip");
        try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked */ }
        window.dispatchEvent(new Event(SPLASH_DONE_EVENT));
    }, [phase]);

    if (phase === "done") return null;

    return (
        <div
            className={`splash ${phase === "leaving" ? "is-leaving" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="Welcome to Nerdion Systems"
            onClick={finish}
        >
            <h1>
                <span className="sr-only">{`${LINE_1} ${LINE_2}`}</span>
                <span aria-hidden="true" className="block">
                    <span ref={l1}><span ref={cur} className="splash-cur idle" /></span>
                </span>
                <span aria-hidden="true" className="l2"><span ref={l2} /></span>
            </h1>
            <div
                ref={prog}
                className="splash-prog"
                role="progressbar"
                aria-label="Loading"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={0}
            >
                <span ref={pct} className="splash-pct" aria-hidden="true">0%</span>
                <span className="splash-track" aria-hidden="true">
                    <span ref={fill} className="splash-fill" />
                </span>
            </div>
            <div className="splash-foot">
                <span className="flex items-center gap-4">
                    <span className="h-5 block"><NerdionLogo tone="ink" showTm={false} animate={false} title="Nerdion" /></span>
                    <span className="hidden sm:inline">Accra · Manchester · Washington D.C.</span>
                </span>
                <button type="button" onClick={(e) => { e.stopPropagation(); finish(); }}>
                    Skip intro
                </button>
            </div>
        </div>
    );
}
