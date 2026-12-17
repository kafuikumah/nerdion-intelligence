"use client";

import { useEffect, useRef } from "react";

// Scales a bar on the compositor instead of re-rendering React on every scroll event.
export function ScrollProgress() {
    const bar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const total = document.documentElement.scrollHeight - window.innerHeight;
            const p = total > 0 ? window.scrollY / total : 0;
            if (bar.current) bar.current.style.transform = `scaleX(${p})`;
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none" aria-hidden="true">
            <div ref={bar} className="h-full w-full bg-brand origin-left" style={{ transform: "scaleX(0)" }} />
        </div>
    );
}
