"use client";

import { useEffect } from "react";

/*
 * Site-wide button hover: the label scrambles through random glyphs and
 * resolves left-to-right into the real word. Everything resets on leave.
 *
 * One delegated listener, no per-button React state. Text is changed in
 * place on the existing text nodes and always restored, so React's DOM stays
 * intact. Opt a button out with data-fx="off"; force one in with data-fx.
 */

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>_";
const DURATION = 420; // ms for the whole label to resolve
const MAX_LABEL = 48;

type Run = {
    nodes: { node: Text; text: string }[];
    raf: number;
    safety: number;
    /** The element's inline style attribute before we locked its box. */
    prevStyle: string | null;
    locked: boolean;
    prevLabel: string | null;
};

const runs = new WeakMap<HTMLElement, Run>();
const verdicts = new WeakMap<HTMLElement, boolean>();

function isButtonLike(el: HTMLElement): boolean {
    const cached = verdicts.get(el);
    if (cached !== undefined) return cached;
    let ok = false;
    const flag = el.dataset.fx;
    if (flag === "off") ok = false;
    else if (flag !== undefined) ok = true;
    else if (el.closest(".splash, .cc, nav[aria-label='Breadcrumb']")) ok = false;
    else {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const text = (el.textContent ?? "").trim();
        const hasFill = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
        const hasBorder = parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderLeftWidth) > 0;
        const padded = parseFloat(cs.paddingLeft) >= 10;
        ok =
            (el.tagName === "BUTTON" || hasFill || hasBorder) &&
            padded &&
            r.height > 0 && r.height <= 80 &&
            text.length > 0 && text.length <= MAX_LABEL;
    }
    verdicts.set(el, ok);
    return ok;
}

function textNodes(el: HTMLElement) {
    const out: { node: Text; text: string }[] = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
            n.parentElement?.closest("svg") || !n.nodeValue?.trim()
                ? NodeFilter.FILTER_REJECT
                : NodeFilter.FILTER_ACCEPT,
    });
    while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        out.push({ node, text: node.nodeValue ?? "" });
    }
    return out;
}

function scrambleChar(ch: string) {
    if (ch === " " || /[^\p{L}\p{N}]/u.test(ch)) return ch;
    const g = GLYPHS[(Math.random() * GLYPHS.length) | 0];
    return ch === ch.toLowerCase() && ch !== ch.toUpperCase() ? g.toLowerCase() : g;
}

/*
 * Freeze the button's outer box at its current pixel size so wider random
 * glyphs can neither widen it nor wrap onto a second line. Overflowing
 * glyphs are clipped for the ~0.4s the scramble lasts.
 */
function lockBox(el: HTMLElement, run: Run) {
    const r = el.getBoundingClientRect();
    run.prevStyle = el.getAttribute("style");
    run.locked = true;
    const s = el.style;
    s.boxSizing = "border-box";
    s.width = s.minWidth = s.maxWidth = `${r.width}px`;
    s.height = s.minHeight = s.maxHeight = `${r.height}px`;
    s.flexGrow = s.flexShrink = "0";
    s.flexBasis = "auto";
    s.whiteSpace = "nowrap";
    s.overflow = "hidden";
}

function unlockBox(el: HTMLElement, run: Run) {
    if (!run.locked) return;
    run.locked = false;
    if (run.prevStyle === null) el.removeAttribute("style");
    else el.setAttribute("style", run.prevStyle);
}

function start(el: HTMLElement, reduce: boolean) {
    if (runs.has(el)) return;
    const nodes = textNodes(el);
    const run: Run = { nodes, raf: 0, safety: 0, prevStyle: null, locked: false, prevLabel: el.getAttribute("aria-label") };
    runs.set(el, run);

    // Inline boxes can't hold a fixed size, so they skip the scramble.
    if (reduce || nodes.length === 0 || getComputedStyle(el).display === "inline") return;

    // Keep assistive tech on the real label and stop the box resizing while glyphs churn.
    const label = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    if (run.prevLabel === null && label) el.setAttribute("aria-label", label);
    lockBox(el, run);

    const total = nodes.reduce((n, t) => n + t.text.length, 0);
    const t0 = performance.now();
    let lastSwap = 0;
    const finish = () => {
        cancelAnimationFrame(run.raf);
        clearTimeout(run.safety);
        restoreText(run);
        unlockBox(el, run);
    };
    const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - t0) / DURATION));
        if (now - lastSwap > 34 || p === 1) {
            lastSwap = now;
            const resolved = Math.floor(p * total);
            let k = 0;
            for (const { node, text } of nodes) {
                let s = "";
                for (const ch of text) s += k++ < resolved ? ch : scrambleChar(ch);
                node.nodeValue = s;
            }
        }
        if (p < 1) run.raf = requestAnimationFrame(tick);
        else finish();
    };
    run.raf = requestAnimationFrame(tick);
    // If frames are throttled (background tab), never leave a label scrambled.
    run.safety = window.setTimeout(finish, DURATION + 150);
}

function restoreText(run: Run) {
    for (const { node, text } of run.nodes) if (node.nodeValue !== text) node.nodeValue = text;
}

function stop(el: HTMLElement) {
    const run = runs.get(el);
    if (!run) return;
    cancelAnimationFrame(run.raf);
    clearTimeout(run.safety);
    restoreText(run);
    unlockBox(el, run);
    if (run.prevLabel === null) el.removeAttribute("aria-label");
    runs.delete(el);
}

export function ButtonFX() {
    useEffect(() => {
        const canHover = matchMedia("(hover: hover) and (pointer: fine)");
        const reduceMq = matchMedia("(prefers-reduced-motion: reduce)");

        const target = (e: Event) => {
            const el = (e.target as Element | null)?.closest?.("a, button, [role='button']");
            return el instanceof HTMLElement && isButtonLike(el) ? el : null;
        };

        const onOver = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" || !canHover.matches) return;
            const el = target(e);
            if (!el) return;
            // pointerover bubbles from children: ignore moves inside the same button
            if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
            start(el, reduceMq.matches);
        };
        const onOut = (e: PointerEvent) => {
            const el = target(e);
            if (!el) return;
            if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
            stop(el);
        };
        // Keyboard users get the cursor (no scramble) while focused.
        const onFocus = (e: FocusEvent) => {
            const el = target(e);
            if (el && el.matches(":focus-visible")) start(el, true);
        };
        const onBlur = (e: FocusEvent) => {
            const el = target(e);
            if (el) stop(el);
        };

        document.addEventListener("pointerover", onOver, { passive: true });
        document.addEventListener("pointerout", onOut, { passive: true });
        document.addEventListener("focusin", onFocus);
        document.addEventListener("focusout", onBlur);
        return () => {
            document.removeEventListener("pointerover", onOver);
            document.removeEventListener("pointerout", onOut);
            document.removeEventListener("focusin", onFocus);
            document.removeEventListener("focusout", onBlur);
        };
    }, []);

    return null;
}
