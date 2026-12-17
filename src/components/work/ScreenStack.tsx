import type { CSSProperties } from "react";
import { BrowserFrame } from "./BrowserFrame";
import type { Project } from "@/lib/work";

/*
 * A project's screens laid flat in isometric space, stacked like glass
 * panes. They fan apart when the parent `.group` is hovered.
 */
export function ScreenStack({ project, priority }: { project: Project; priority?: boolean }) {
    const screens = project.screens.slice(0, 3);
    const n = screens.length;
    return (
        <div className="ss" style={{ "--acc": project.accent, "--acc2": project.accent2 } as CSSProperties} aria-hidden>
            <div className="ss-glow" />
            <div className="ss-plane">
                <div className="ss-floor" />
                {screens
                    .map((s, k) => ({ s, i: n - 1 - k }))
                    .reverse()
                    .map(({ s, i }) => (
                        <div key={s.src} className="ss-frame" style={{ "--i": i, "--n": n } as CSSProperties}>
                            <BrowserFrame src={s.src} alt="" url={project.url} priority={priority && i === n - 1} sizes="(max-width: 1024px) 90vw, 45vw" />
                        </div>
                    ))}
            </div>
        </div>
    );
}
