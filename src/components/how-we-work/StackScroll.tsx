"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { armSfx, flip } from "@/lib/sfx";

/*
 * Drives the stacked How We Work panels with two CSS variables per panel:
 *   --enter  0 → 1 as the panel rises into its sticky slot (cards settle in)
 *   --cover  0 → 1 as the next panel slides over it (it recedes and dims)
 * One passive scroll listener, batched to a frame. Only large screens use
 * the sticky layout, so the variables are ignored elsewhere by CSS.
 */
export function StackScroll({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const panels = Array.from(root.querySelectorAll<HTMLElement>(":scope > .hw-panel"));
        let raf = 0;
        let ready = false;
        const stacked = window.matchMedia("(min-width: 1024px)");
        armSfx();

        const update = () => {
            raf = 0;
            const vh = window.innerHeight;
            panels.forEach((el, i) => {
                const top = parseFloat(getComputedStyle(el).top) || 0;
                const rect = el.getBoundingClientRect();
                const enter = Math.min(1, Math.max(0, 1 - (rect.top - top) / (vh * 0.55)));
                el.style.setProperty("--enter", enter.toFixed(3));
                const next = panels[i + 1];
                let cover = 0;
                if (next) {
                    const nTop = parseFloat(getComputedStyle(next).top) || 0;
                    const d = next.getBoundingClientRect().top - nTop;
                    cover = Math.min(1, Math.max(0, 1 - d / Math.max(1, rect.height)));
                }
                el.style.setProperty("--cover", cover.toFixed(3));
                const was = "covered" in el.dataset;
                const now = cover > 0.97;
                if (now) el.dataset.covered = "";
                else delete el.dataset.covered;
                // The next phase has landed on top (or lifted off): flip.
                if (ready && stacked.matches && now !== was) flip(now ? 1 : -1);
            });
            ready = true;
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <div ref={ref} className="hw-stack">
            {children}
        </div>
    );
}
