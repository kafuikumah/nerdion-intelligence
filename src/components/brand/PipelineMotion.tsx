"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Runs the hero pipeline only while it is on screen. Off-screen, CSS
 * animations are paused via [data-paused] and SVG SMIL is paused on the
 * <svg>. Under reduced motion the scene is frozen mid-flow so every stage
 * still reads.
 */
export function PipelineMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = ref.current;
        const svg = root?.querySelector("svg");
        if (!root || !svg) return;

        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true;
        const apply = () => {
            const run = visible && !mq.matches && document.visibilityState === "visible";
            root.dataset.paused = run ? "false" : "true";
            if (run) svg.unpauseAnimations();
            else svg.pauseAnimations();
        };
        if (mq.matches) svg.setCurrentTime(2.6);

        const io = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            apply();
        });
        io.observe(root);
        const onChange = () => {
            if (mq.matches) svg.setCurrentTime(2.6);
            apply();
        };
        mq.addEventListener("change", onChange);
        document.addEventListener("visibilitychange", apply);
        apply();
        return () => {
            io.disconnect();
            mq.removeEventListener("change", onChange);
            document.removeEventListener("visibilitychange", apply);
        };
    }, []);

    return (
        <div ref={ref} className={`hp-wrap ${className}`}>
            {children}
        </div>
    );
}
