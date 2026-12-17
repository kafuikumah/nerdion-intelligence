import type { CSSProperties } from "react";
import { FileText } from "lucide-react";
import { U, line, floorM, wallYM, Box, PlaneIcon, Stream, PathStream, arc, type V3 } from "./iso";
import { Scene, Shadow, Tag, IconFaceX } from "@/components/how-we-work/scenes";
import { PRACTICES } from "@/lib/practices";

/*
 * Page-hero scenes, in the same isometric glass language as the home hero
 * and the How We Work cards.
 */

const v = (i: number) => ({ "--i": i }) as CSSProperties;

/** Accra HQ, Manchester and Washington D.C., linked. */
export function SceneOffices() {
    const towers = [
        { x: 0.9, y: 3.3, s: 1.5, h: 3.3, tag: "Accra · HQ", tone: "blue" as const },
        { x: 4.5, y: 0.7, s: 1.3, h: 2.2, tag: "Manchester", tone: "glass" as const },
        { x: 4.4, y: 4.5, s: 1.3, h: 2.6, tag: "Washington D.C.", tone: "glass" as const },
    ];
    const top = (t: (typeof towers)[number]): V3 => [t.x + t.s / 2, t.y + t.s / 2, t.h];
    const links = [arc(top(towers[0]), top(towers[1]), 60), arc(top(towers[0]), top(towers[2]), 40), arc(top(towers[1]), top(towers[2]), 30)];
    return (
        <Scene label="Nerdion offices in Accra (headquarters), Manchester and Washington D.C., connected." zMax={4.6}>
            {towers.map((t) => (
                <Shadow key={t.tag} x={t.x + t.s / 2} y={t.y + t.s / 2} r={1.2} />
            ))}
            <g transform={floorM(0, 0, 0)}>
                <circle cx={1.65 * U} cy={4.05 * U} r={1.2 * U} className="hw-pulse" />
            </g>
            {[towers[1], towers[0], towers[2]].map((t) => (
                <g key={t.tag}>
                    <Box x={t.x} y={t.y} z={0} w={t.s} d={t.s} h={t.h} tone={t.tone} />
                    <g transform={wallYM(t.x, t.y + t.s, t.h)}>
                        {Array.from({ length: Math.floor(t.h / 0.42) - 1 }, (_, k) => (
                            <rect key={k} x={6} y={10 + k * 11} width={t.s * U - 12} height={4} rx={1} className={t.tone === "blue" ? "hw-win hw-win--w" : "hw-win"} />
                        ))}
                    </g>
                </g>
            ))}
            {links.map((d, i) => (
                <g key={i}>
                    <path d={d} className="hp-link" />
                    <PathStream path={d} count={2} dur={3} phase={i * 0.8} />
                </g>
            ))}
            {towers.map((t, i) => (
                <g key={t.tag} className="hw-float" style={v(i)}>
                    <Tag x={t.x + t.s / 2} y={t.y + t.s / 2} z={t.h + 0.75} text={t.tag} tone={t.tone === "blue" ? "blue" : "light"} />
                </g>
            ))}
        </Scene>
    );
}

/** The four practices around one core. */
export function ScenePractices() {
    const spots = [
        { x: 0.5, y: 0.5, h: 1.6 },
        { x: 5.3, y: 0.5, h: 2.2 },
        { x: 0.5, y: 5.3, h: 1.2 },
        { x: 5.3, y: 5.3, h: 1.8 },
    ];
    const s = 1.2;
    const core = { x: 2.7, y: 2.7, s: 1.6 };
    const routes = spots.map((o) => [[o.x + s / 2, o.y + s / 2, 0.05], [3.5, 3.5, 0.05]] as V3[]);
    const block = (i: number) => {
        const o = spots[i];
        const p = PRACTICES[i];
        return (
            <g key={p.id}>
                <Box x={o.x} y={o.y} z={0} w={s} d={s} h={o.h} tone={i === 2 ? "blue" : "glass"} />
                <IconFaceX Icon={p.Icon} x={o.x + s} y={o.y + s} z={o.h} box={s} size={15} />
                <g className="hw-float" style={v(i)}>
                    <Tag x={o.x + s / 2} y={o.y + s / 2} z={o.h + 0.7} text={p.short} />
                </g>
            </g>
        );
    };
    return (
        <Scene label="Four practice areas, product, AI, data and strategy, connected to one core." zMax={4}>
            {spots.map((o, i) => (
                <Shadow key={i} x={o.x + s / 2} y={o.y + s / 2} r={0.95} o={0.6} />
            ))}
            <Shadow x={3.5} y={3.5} r={1.7} />
            <g className="hp-tracks">
                {routes.map((r, i) => (
                    <path key={i} d={line(r)} />
                ))}
            </g>
            {[0, 1, 2].map(block)}
            {routes.map((r, i) => (
                <Stream key={i} route={r} count={2} dur={2.4} phase={i * 0.6} />
            ))}
            <Box x={core.x - 0.3} y={core.y - 0.3} z={0} w={core.s + 0.6} d={core.s + 0.6} h={0.22} />
            <Box x={core.x} y={core.y} z={0.22} w={core.s} d={core.s} h={core.s} tone="blue" />
            <g transform={floorM(core.x, core.y, 0.22 + core.s)}>
                <rect x={10} y={10} width={core.s * U - 20} height={core.s * U - 20} rx={5} className="hw-mark" />
                <rect x={core.s * U * 0.44} y={core.s * U - 20} width={core.s * U * 0.36} height={3.5} className="hw-mark-cur" />
            </g>
            {block(3)}
        </Scene>
    );
}

/** Articles and reports: standing glass pages with charts. */
export function SceneLibrary() {
    const pages = [
        { x: 0.8, y: 1.0, z: 0.6, tone: "glass" as const },
        { x: 2.2, y: 2.4, z: 0.9, tone: "glass" as const },
        { x: 3.6, y: 3.8, z: 1.2, tone: "blue" as const },
    ];
    const pw = 2.6, ph = 3.0;
    return (
        <Scene label="Insights and reports: articles and analysis as standing glass pages with charts." zMax={4.8}>
            {pages.map((g, i) => (
                <Shadow key={i} x={g.x + pw / 2} y={g.y + 0.4} r={1.4} o={0.7} />
            ))}
            {[0, 1, 2].map((k) => (
                <Box key={k} x={4.6 + k * 0.05} y={5.6 - k * 0.04} z={k * 0.18} w={1.5} d={1.0} h={0.16} tone={k === 2 ? "blue" : "glass"} />
            ))}
            {pages.map((g, i) => (
                <g key={i} className="hw-float" style={v(i)}>
                    <Box x={g.x} y={g.y} z={g.z} w={pw} d={0.1} h={ph} tone={g.tone} className={g.tone === "glass" ? "hw-page" : ""} />
                    <g transform={wallYM(g.x, g.y + 0.1, g.z + ph)}>
                        {g.tone === "blue" ? (
                            <>
                                <PlaneIcon Icon={FileText} x={8} y={8} size={12} />
                                <text x={24} y={17} className="hp-dtitle">Report</text>
                                {[0.45, 0.7, 0.55, 0.9, 0.75].map((h, k) => (
                                    <rect key={k} x={10 + k * 11} y={70 - h * 36} width={7} height={h * 36} rx={1.2} className="hp-bar" style={v(k)} />
                                ))}
                            </>
                        ) : (
                            <>
                                <rect x={8} y={10} width={pw * U - 30} height={6} rx={2} className="hw-node" />
                                {[0, 1, 2, 3, 4].map((k) => (
                                    <rect key={k} x={8} y={24 + k * 8} width={pw * U - 16 - (k % 2) * 14} height={3} rx={1.5} className="hw-row" />
                                ))}
                                <polyline points="8,70 20,64 32,66 44,56 56,58" className="hw-aspark2" />
                            </>
                        )}
                    </g>
                </g>
            ))}
        </Scene>
    );
}
