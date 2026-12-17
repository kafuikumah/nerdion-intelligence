import type { CSSProperties, ReactNode } from "react";
import {
    Database,
    Cloud,
    Smartphone,
    Landmark,
    Globe2,
    GraduationCap,
    HeartHandshake,
    Lock,
    Headset,
    MessageSquare,
    BarChart3,
    Wrench,
    Rocket,
    type LucideIcon,
} from "lucide-react";
import {
    U,
    P,
    r1,
    line,
    floorM,
    wallYM,
    wallXM,
    Box,
    PlaneIcon,
    Stream,
    PathStream,
    arc,
    floorLoop,
    isoViewBox,
    type V3,
} from "@/components/brand/iso";
import { PipelineMotion } from "@/components/brand/PipelineMotion";

/*
 * Nine isometric glass illustrations for the How We Work phases, drawn with
 * the same toolkit and styling as the hero pipeline. Each sits on a 7 × 7
 * glass tile. Server-rendered SVG; motion pauses off-screen.
 */

const W = 7;
const v = (i: number) => ({ "--i": i }) as CSSProperties;

export function Scene({ label, zMax, children }: { label: string; zMax: number; children: ReactNode }) {
    const [cx, cy] = P(W / 2, W / 2);
    return (
        <PipelineMotion>
            <svg viewBox={isoViewBox(W, W, zMax, 8)} className="hp hw-svg" role="img" aria-label={label}>
                <ellipse cx={r1(cx)} cy={r1(cy + 16)} rx={190} ry={92} fill="url(#hp-shadow)" opacity={0.5} />
                <Box x={0} y={0} z={-0.4} w={W} d={W} h={0.4} tone="base" />
                <g transform={floorM(0, 0, 0)} className="hp-grid">
                    {Array.from({ length: W - 1 }, (_, i) => (
                        <g key={i}>
                            <line x1={(i + 1) * U} y1={0} x2={(i + 1) * U} y2={W * U} />
                            <line x1={0} y1={(i + 1) * U} x2={W * U} y2={(i + 1) * U} />
                        </g>
                    ))}
                </g>
                {children}
            </svg>
        </PipelineMotion>
    );
}

/** Soft contact shadow on the floor. */
export function Shadow({ x, y, r, o = 1 }: { x: number; y: number; r: number; o?: number }) {
    return (
        <g transform={floorM(0, 0, 0)}>
            <circle cx={x * U} cy={y * U} r={r * U} fill="url(#hp-shadow)" opacity={o} />
        </g>
    );
}

/** Upright cylinder without the store's rings. */
export function Cyl({ cx, cy, z, h, r, tone = "glass" }: { cx: number; cy: number; z: number; h: number; r: number; tone?: "glass" | "blue" }) {
    const [sx, yb] = P(cx, cy, z);
    const yt = yb - h * U;
    const rx = r * Math.SQRT2 * Math.cos(Math.PI / 6) * U;
    const ry = r * Math.SQRT2 * 0.5 * U;
    const L = r1(sx - rx), R = r1(sx + rx);
    return (
        <g className={`hw-cyl hw-cyl--${tone}`}>
            <path className="hw-cs" d={`M${L} ${r1(yb)} A${r1(rx)} ${r1(ry)} 0 0 0 ${R} ${r1(yb)} L${R} ${r1(yt)} A${r1(rx)} ${r1(ry)} 0 0 0 ${L} ${r1(yt)} Z`} />
            <ellipse className="hw-ct" cx={r1(sx)} cy={r1(yt)} rx={r1(rx)} ry={r1(ry)} />
        </g>
    );
}

export function Person({ x, y, tone = "glass", i = 0, tag }: { x: number; y: number; tone?: "glass" | "blue"; i?: number; tag?: string }) {
    const [hx, hy] = P(x, y, 1.47);
    return (
        <g className="hw-person" style={v(i)}>
            <Cyl cx={x} cy={y} z={0} h={0.14} r={0.62} />
            <Cyl cx={x} cy={y} z={0.14} h={0.95} r={0.4} tone={tone} />
            <circle cx={r1(hx)} cy={r1(hy)} r={10.5} className={`hw-head hw-head--${tone}`} />
            <ellipse cx={r1(hx - 3.2)} cy={r1(hy - 4)} rx={3.4} ry={2} className="hw-spec" />
            {tag && <Tag x={x} y={y} z={2.25} text={tag} />}
        </g>
    );
}

/** Screen-aligned pill label anchored at a world point. */
export function Tag({ x, y, z, text, tone = "light" }: { x: number; y: number; z: number; text: string; tone?: "light" | "blue" }) {
    const [sx, sy] = P(x, y, z);
    const w = text.length * 4.4 + 14;
    return (
        <g className={`hw-tag hw-tag--${tone}`} transform={`translate(${r1(sx - w / 2)} ${r1(sy - 8)})`}>
            <rect width={r1(w)} height={15} rx={7.5} />
            <text x={r1(w / 2)} y={10.2}>{text}</text>
        </g>
    );
}

/** All twelve edges of a box, dashed: a box that is planned but not built. */
export function Wire({ x, y, z = 0, w, d, h }: { x: number; y: number; z?: number; w: number; d: number; h: number }) {
    const c: V3[] = [
        [x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z],
        [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h],
    ];
    const e: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    return <path className="hw-wire" d={e.map(([a, b]) => line([c[a], c[b]])).join(" ")} />;
}

export function IconFaceX({ Icon, x, y, z, size = 18, box }: { Icon: LucideIcon; x: number; y: number; z: number; size?: number; box: number }) {
    // centre an icon on the front-right (x = const) face of a box `box` wide
    return (
        <g transform={wallXM(x, y, z)}>
            <PlaneIcon Icon={Icon} x={(box * U - size) / 2} y={8} size={size} />
        </g>
    );
}

/* ============================================================ 01 · BUILD */

export function SceneDiscover() {
    const plans = [
        { x: 0.9, y: 2.3, w: 1.5, d: 1.5, h: 1.1 },
        { x: 3.1, y: 1.9, w: 1.4, d: 1.4, h: 2.0 },
        { x: 1.5, y: 4.6, w: 1.3, d: 1.3, h: 1.6 },
        { x: 4.2, y: 4.3, w: 1.9, d: 1.6, h: 0.8 },
    ];
    const bw = 4.6 * U, bh = 2.6 * U;
    return (
        <Scene label="Discovery and co-design: planned components are sketched as wireframes, then filled in one by one." zMax={4.3}>
            {plans.map((b, i) => (
                <Shadow key={i} x={b.x + b.w / 2} y={b.y + b.d / 2} r={1.1} o={0.6} />
            ))}
            {/* blueprint board at the back */}
            <Box x={0.6} y={0.2} z={1.5} w={4.6} d={0.1} h={2.6} className="hw-board" />
            <g transform={wallYM(0.6, 0.3, 4.1)}>
                <text x={10} y={14} className="hw-cap">USER JOURNEY</text>
                {[0, 1, 2].map((k) => (
                    <rect key={k} x={10 + k * 38} y={24} width={28} height={18} rx={3} className="hw-node" />
                ))}
                <path d="M38 33 L48 33 M76 33 L86 33" className="hw-arrow" />
                <rect x={48} y={50} width={28} height={10} rx={2} className="hw-node hw-node--soft" />
                <path d="M62 42 L62 50" className="hw-arrow" />
                <path d={`M10 ${bh - 10} L${bw - 10} ${bh - 10}`} className="hw-dim" />
            </g>
            {plans.map((b, i) => (
                <g key={i}>
                    <Wire {...b} />
                    <g className="hw-mat" style={v(i)}>
                        <Box {...b} z={0} tone={i === 1 ? "blue" : "glass"} />
                    </g>
                </g>
            ))}
            {/* dimension line along the front edge */}
            <path className="hw-dim" d={line([[0.6, 6.5, 0.02], [6.4, 6.5, 0.02]])} />
        </Scene>
    );
}

export function SceneEngineer({ labels = ["DATA", "SERVICES", "INTERFACE"] }: { labels?: [string, string, string] } = {}) {
    const layers = [
        { z: 0.35, label: labels[0], tone: "glass" as const },
        { z: 1.95, label: labels[1], tone: "glass" as const },
        { z: 3.55, label: labels[2], tone: "blue" as const },
    ];
    const x = 1.5, y = 1.5, s = 4, t = 0.42;
    return (
        <Scene label="Engineering in layers: data, services and interface, built and tested together." zMax={5.4}>
            <Shadow x={3.5} y={3.5} r={2.6} />
            {layers.map((l, i) => (
                <g key={l.label}>
                    {i > 0 && (
                        <>
                            <path className="hp-beam hw-beam" d={line([[3.5, 3.5, layers[i - 1].z + t], [3.5, 3.5, l.z]])} />
                            <Stream route={[[3.5, 3.5, layers[i - 1].z + t], [3.5, 3.5, l.z]]} count={2} dur={1.6} phase={i * 0.4} />
                        </>
                    )}
                    <g className="hw-float" style={v(i)}>
                        <Box x={x} y={y} z={l.z} w={s} d={s} h={t} tone={l.tone} />
                        <g transform={wallXM(x + s, y + s, l.z + t)}>
                            <text x={8} y={8.6} className={`hw-face ${l.tone === "blue" ? "hw-face--w" : ""}`}>{l.label}</text>
                        </g>
                        <g transform={floorM(x, y, l.z + t)}>
                            {i === 0 &&
                                [0, 1, 2, 3].map((r) => (
                                    <rect key={r} x={14} y={16 + r * 20} width={s * U - 28} height={10} rx={2} className="hw-row" />
                                ))}
                            {i === 1 && (
                                <g className="hw-api">
                                    <path d="M30 30 L74 52 L30 74 M74 52 L80 18 M74 52 L84 88" />
                                    {[[30, 30], [74, 52], [30, 74], [80, 18], [84, 88]].map(([cx, cy], k) => (
                                        <circle key={k} cx={cx} cy={cy} r={6} style={v(k)} />
                                    ))}
                                </g>
                            )}
                            {i === 2 && (
                                <g className="hw-ui">
                                    <rect x={12} y={12} width={s * U - 24} height={14} rx={3} />
                                    <rect x={12} y={32} width={36} height={40} rx={3} />
                                    <rect x={54} y={32} width={s * U - 66} height={18} rx={3} />
                                    <rect x={54} y={56} width={s * U - 66} height={16} rx={3} />
                                    <rect x={12} y={78} width={s * U - 24} height={14} rx={3} className="hw-ui-cta" />
                                </g>
                            )}
                        </g>
                    </g>
                </g>
            ))}
        </Scene>
    );
}

export function SceneIntegrate() {
    const sats: { x: number; y: number; Icon: LucideIcon }[] = [
        { x: 0.5, y: 0.5, Icon: Cloud },
        { x: 5.4, y: 0.5, Icon: Database },
        { x: 0.5, y: 5.4, Icon: Landmark },
        { x: 5.4, y: 5.4, Icon: Smartphone },
    ];
    const s = 1.1;
    const hub = { x: 2.7, y: 2.7, s: 1.6 };
    const c = (o: { x: number; y: number }, k: number): V3 => [o.x + k / 2, o.y + k / 2, 0.05];
    const routes = sats.map((o) => [c(o, s), c(hub, hub.s)] as V3[]);
    const sat = (o: (typeof sats)[number], i: number) => (
        <g key={i}>
            <Box x={o.x} y={o.y} z={0} w={s} d={s} h={s} />
            <IconFaceX Icon={o.Icon} x={o.x + s} y={o.y + s} z={s} box={s} size={14} />
        </g>
    );
    return (
        <Scene label="Integration: existing systems connect to the new platform, and data flows both ways at go-live." zMax={4.2}>
            {sats.map((o, i) => (
                <Shadow key={i} x={o.x + s / 2} y={o.y + s / 2} r={0.9} o={0.6} />
            ))}
            <Shadow x={3.5} y={3.5} r={1.7} />
            <g className="hp-tracks">
                {routes.map((r, i) => (
                    <path key={i} d={line(r)} />
                ))}
            </g>
            {sats.slice(0, 3).map(sat)}
            {routes.map((r, i) => (
                <g key={i}>
                    <Stream route={r} count={2} dur={2.6} phase={i * 0.6} />
                    <Stream route={[...r].reverse()} count={1} dur={2.6} phase={i * 0.6 + 1.3} />
                </g>
            ))}
            <Box x={hub.x - 0.3} y={hub.y - 0.3} z={0} w={hub.s + 0.6} d={hub.s + 0.6} h={0.22} />
            <Box x={hub.x} y={hub.y} z={0.22} w={hub.s} d={hub.s} h={hub.s} tone="blue" />
            <g transform={floorM(hub.x, hub.y, 0.22 + hub.s)}>
                <rect x={10} y={10} width={hub.s * U - 20} height={hub.s * U - 20} rx={5} className="hw-mark" />
                <rect x={hub.s * U * 0.44} y={hub.s * U - 20} width={hub.s * U * 0.36} height={3.5} className="hw-mark-cur" />
            </g>
            <g className="hw-float" style={v(1)}>
                <Tag x={3.5} y={3.5} z={3.1} text="● LIVE" tone="blue" />
            </g>
            {sat(sats[3], 3)}
        </Scene>
    );
}

/* ========================================================== 02 · CONVENE */

export function SceneSpecialists() {
    const people = [
        { x: 3.5, y: 1.2, tag: "Data science", tone: "blue" as const },
        { x: 1.2, y: 3.5, tag: "Engineering", tone: "glass" as const },
        { x: 5.8, y: 3.5, tag: "Economics", tone: "glass" as const },
        { x: 3.5, y: 5.8, tag: "Design", tone: "blue" as const },
    ];
    const toTable = people.map((p) => [[p.x, p.y, 0.05], [3.5, 3.5, 0.05]] as V3[]);
    return (
        <Scene label="In-house specialists in data science, engineering, economics and design working around one table." zMax={3.2}>
            {people.map((p, i) => (
                <Shadow key={i} x={p.x} y={p.y} r={0.75} o={0.6} />
            ))}
            <Shadow x={3.5} y={3.5} r={1.5} />
            <g className="hp-tracks">
                {toTable.map((r, i) => (
                    <path key={i} d={line(r)} />
                ))}
            </g>
            {people.slice(0, 2).map((p, i) => (
                <Person key={p.tag} {...p} i={i} />
            ))}
            {toTable.map((r, i) => (
                <Stream key={i} route={r} count={2} dur={2.2} phase={i * 0.5} />
            ))}
            <Cyl cx={3.5} cy={3.5} z={0} h={0.55} r={1.05} />
            <g transform={floorM(0, 0, 0.55)}>
                <circle cx={3.5 * U} cy={3.5 * U} r={0.72 * U} className="hw-glowdisc" />
                <circle cx={3.5 * U} cy={3.5 * U} r={0.72 * U} className="hw-pulse" />
            </g>
            {people.slice(2).map((p, i) => (
                <Person key={p.tag} {...p} i={i + 2} />
            ))}
        </Scene>
    );
}

export function ScenePartners() {
    const b: { x: number; y: number; h: number; Icon: LucideIcon; tone?: "blue" }[] = [
        { x: 0.6, y: 0.6, h: 2.4, Icon: Landmark },
        { x: 5.0, y: 0.7, h: 3.0, Icon: Globe2 },
        { x: 0.7, y: 5.0, h: 1.8, Icon: GraduationCap },
        { x: 5.1, y: 5.1, h: 1.3, Icon: HeartHandshake },
    ];
    const s = 1.3;
    const hub = { x: 2.8, y: 2.8, s: 1.4 };
    const top: V3 = [hub.x + hub.s / 2, hub.y + hub.s / 2, hub.s];
    const arcs = b.map((o) => arc(top, [o.x + s / 2, o.y + s / 2, o.h], 46));
    const building = (o: (typeof b)[number], i: number) => (
        <g key={i}>
            <Box x={o.x} y={o.y} z={0} w={s} d={s} h={o.h} />
            <g transform={wallXM(o.x + s, o.y + s, o.h)}>
                {Array.from({ length: Math.floor(o.h / 0.45) - 1 }, (_, k) => (
                    <rect key={k} x={6} y={30 + k * 11} width={s * U - 12} height={4} rx={1} className="hw-win" />
                ))}
            </g>
            <IconFaceX Icon={o.Icon} x={o.x + s} y={o.y + s} z={o.h} box={s} size={14} />
        </g>
    );
    return (
        <Scene label="Institutional partners in government, multilaterals, research and civil society, linked to Nerdion." zMax={4.4}>
            {b.map((o, i) => (
                <Shadow key={i} x={o.x + s / 2} y={o.y + s / 2} r={1} o={0.6} />
            ))}
            <Shadow x={3.5} y={3.5} r={1.3} />
            {b.slice(0, 2).map(building)}
            <Box x={hub.x} y={hub.y} z={0} w={hub.s} d={hub.s} h={hub.s} tone="blue" />
            <g transform={floorM(hub.x, hub.y, hub.s)}>
                <rect x={8} y={8} width={hub.s * U - 16} height={hub.s * U - 16} rx={4} className="hw-mark" />
                <rect x={hub.s * U * 0.44} y={hub.s * U - 17} width={hub.s * U * 0.34} height={3} className="hw-mark-cur" />
            </g>
            {b.slice(2).map((o, i) => building(o, i + 2))}
            {arcs.map((d, i) => (
                <g key={i}>
                    <path d={d} className="hp-link" />
                    <PathStream path={d} count={2} dur={2.8} phase={i * 0.7} />
                </g>
            ))}
        </Scene>
    );
}

export function SceneGovernance() {
    const sw = 3.4 * U, sh = 4.2 * U;
    const shield = `M0 ${sh * 0.1} Q${sw / 2} 0 ${sw} ${sh * 0.1} L${sw} ${sh * 0.48} Q${sw} ${sh * 0.84} ${sw / 2} ${sh} Q0 ${sh * 0.84} 0 ${sh * 0.48} Z`;
    const items = ["Data protection", "AU data policy", "Audit trail"];
    return (
        <Scene label="Governance and assurance: data protection, AU data policy compliance and audit trails, checked continuously." zMax={4.7}>
            <Shadow x={2.6} y={1.6} r={1.8} />
            <Shadow x={1.6} y={5.0} r={0.9} o={0.6} />
            <Box x={0.7} y={0.75} z={0} w={4.0} d={0.7} h={0.22} />
            <g transform={floorM(0, 0, 0.22)}>
                <ellipse cx={2.7 * U} cy={1.1 * U} rx={1.6 * U} ry={0.3 * U} fill="url(#hp-glow)" className="hw-glowdisc" />
            </g>
            <g className="hw-float" style={v(0)}>
                <g transform={wallYM(1.0, 1.1, 4.9)}>
                    <path d={shield} transform="translate(5 4)" className="hw-shield-back" />
                    <path d={shield} className="hw-shield" />
                    <path d={`M${sw * 0.28} ${sh * 0.48} L${sw * 0.44} ${sh * 0.62} L${sw * 0.74} ${sh * 0.32}`} className="hw-shield-tick" pathLength={100} />
                </g>
            </g>
            <Box x={1.05} y={4.45} z={0} w={1.1} d={1.1} h={1.1} />
            <IconFaceX Icon={Lock} x={2.15} y={5.55} z={1.1} box={1.1} size={14} />
            <g className="hw-float" style={v(2)}>
                <Box x={3.4} y={4.2} z={0.9} w={3.2} d={0.1} h={1.9} className="hp-alert" />
                <g transform={wallYM(3.4, 4.3, 2.8)}>
                    {items.map((t, k) => (
                        <g key={t} transform={`translate(8 ${10 + k * 15})`}>
                            <circle cx={5} cy={0} r={4.6} className="hw-chk-bg" />
                            <circle cx={5} cy={0} r={4.6} className="hw-chk" style={v(k)} />
                            <path d="M3 0 L4.6 1.6 L7.3 -1.5" className="hw-chk-tick" style={v(k)} />
                            <text x={14} y={2.6} className="hw-li">{t}</text>
                        </g>
                    ))}
                </g>
            </g>
        </Scene>
    );
}

/* ========================================================== 03 · SUSTAIN */

export function SceneMonitor() {
    const mw = 5.4 * U;
    return (
        <Scene label="Monitoring and support: a live system-health dashboard, server status lights and a support line." zMax={4.6}>
            <Shadow x={3.4} y={1.2} r={1.9} />
            <Shadow x={1.5} y={4.4} r={1.1} />
            <Shadow x={5.3} y={5.3} r={0.8} o={0.6} />
            <Box x={3.2} y={0.6} z={0} w={0.4} d={0.3} h={1.0} />
            <Box x={0.8} y={0.6} z={1.0} w={5.4} d={0.16} h={3.3} tone="blue" />
            <g transform={wallYM(0.8, 0.76, 4.3)}>
                <circle cx={10} cy={11} r={2.2} className="hp-dot" />
                <circle cx={17} cy={11} r={2.2} className="hp-dot" />
                <text x={26} y={13.5} className="hp-dtitle">System health</text>
                <text x={10} y={36} className="hw-big">99.9%</text>
                <text x={10} y={46} className="hp-kk">Uptime · 90 days</text>
                <g transform={`translate(${mw - 50} 24)`}>
                    {["API", "Data sync", "Reports"].map((t, k) => (
                        <g key={t} transform={`translate(0 ${k * 11})`}>
                            <circle cx={3} cy={0} r={2.4} className="hp-livedot" style={{ animationDelay: `${k * -0.4}s` }} />
                            <text x={9} y={2.2} className="hp-kk">{t}</text>
                        </g>
                    ))}
                </g>
                <g transform="translate(8 58)">
                    <rect width={mw - 16} height={24} rx={3} className="hp-kpi" />
                    <polyline
                        className="hw-ecg"
                        points={`4,14 20,14 26,14 30,5 34,21 38,10 42,14 60,14 66,14 70,6 74,20 78,11 82,14 ${mw - 20},14`}
                        pathLength={100}
                    />
                </g>
            </g>
            {/* server stack */}
            {[0, 1, 2].map((k) => (
                <g key={k}>
                    <Box x={0.8} y={3.7} z={k * 0.52} w={1.4} d={1.4} h={0.44} />
                    <g transform={wallXM(2.2, 5.1, k * 0.52 + 0.44)}>
                        {[0, 1, 2].map((j) => (
                            <circle key={j} cx={8 + j * 7} cy={5.6} r={1.9} className="hw-led" style={{ animationDelay: `${(k * 3 + j) * -0.37}s` }} />
                        ))}
                        <rect x={30} y={4.4} width={14} height={2.4} rx={1} className="hw-slot" />
                    </g>
                </g>
            ))}
            {/* support */}
            <g transform={floorM(0, 0, 0)}>
                <circle cx={5.3 * U} cy={5.3 * U} r={0.9 * U} className="hw-pulse" />
            </g>
            <Box x={4.75} y={4.75} z={0} w={1.1} d={1.1} h={0.32} />
            <g transform={floorM(4.75, 4.75, 0.32)}>
                <rect x={5} y={5} width={1.1 * U - 10} height={1.1 * U - 10} rx={3} className="hp-out-pad" />
                <PlaneIcon Icon={Headset} x={(1.1 * U - 15) / 2} y={(1.1 * U - 15) / 2} size={15} />
            </g>
        </Scene>
    );
}

export function SceneIterate() {
    const cx = 3.5, cy = 3.5, r = 2.35;
    const nodes: { a: number; Icon: LucideIcon; tag: string }[] = [
        { a: 225, Icon: MessageSquare, tag: "Feedback" },
        { a: 315, Icon: BarChart3, tag: "Analyse" },
        { a: 135, Icon: Wrench, tag: "Improve" },
        { a: 45, Icon: Rocket, tag: "Release" },
    ];
    const loop = floorLoop(cx, cy, r);
    const s = 1.0;
    const pos = (a: number) => {
        const t = (a * Math.PI) / 180;
        return { x: cx + r * Math.cos(t) - s / 2, y: cy + r * Math.sin(t) - s / 2 };
    };
    return (
        <Scene label="Iterating with users: feedback, analysis, improvement and release in a continuous loop." zMax={3.3}>
            <g transform={floorM(0, 0, 0)}>
                <circle cx={cx * U} cy={cy * U} r={r * U} className="hw-loop" />
                <circle cx={cx * U} cy={cy * U} r={(r - 0.55) * U} className="hw-loop hw-loop--in" />
            </g>
            <PathStream path={loop} count={6} dur={9} loop />
            {nodes.map(({ a, Icon, tag }, i) => {
                const p = pos(a);
                return (
                    <g key={tag}>
                        <Box x={p.x} y={p.y} z={0} w={s} d={s} h={0.42} tone={a === 45 ? "blue" : "glass"} />
                        <g transform={floorM(p.x, p.y, 0.42)}>
                            <PlaneIcon Icon={Icon} x={(s * U - 14) / 2} y={(s * U - 14) / 2} size={14} />
                        </g>
                        <g className="hw-float" style={v(i)}>
                            <Tag x={p.x + s / 2} y={p.y + s / 2} z={0.95} text={tag} />
                        </g>
                    </g>
                );
            })}
            <Shadow x={cx} y={cy} r={1.1} o={0.7} />
            <g className="hw-float" style={v(1)}>
                <Box x={2.6} y={3.7} z={0.55} w={1.8} d={0.1} h={1.15} className="hp-alert" />
                <g transform={wallYM(2.6, 3.8, 1.7)}>
                    <text x={8} y={11} className="hw-cap">RELEASE</text>
                    {["v2.3", "v2.4", "v2.5"].map((t, k) => (
                        <text key={t} x={8} y={27} className="hw-ver" style={v(k)}>{t}</text>
                    ))}
                </g>
            </g>
        </Scene>
    );
}

export function SceneCapacity() {
    const sw = 4.2 * U;
    return (
        <Scene label="Building local capacity: training sessions, a growing capability score and documentation to hand over." zMax={4.4}>
            <Shadow x={3.3} y={1.0} r={1.8} />
            <Shadow x={3.6} y={4.7} r={2.0} o={0.8} />
            <Box x={3.0} y={0.6} z={0} w={0.35} d={0.3} h={1.2} />
            <Box x={1.2} y={0.5} z={1.2} w={4.2} d={0.12} h={2.7} />
            <g transform={wallYM(1.2, 0.62, 3.9)}>
                <text x={10} y={14} className="hw-cap">MODULE 3 · REPORTING</text>
                {[0.5, 0.75, 0.6, 0.9, 0.7].map((h, k) => (
                    <rect key={k} x={12 + k * 14} y={58 - h * 34} width={9} height={h * 34} rx={1.5} className="hw-sbar" style={v(k)} />
                ))}
                <rect x={sw - 58} y={22} width={46} height={8} rx={2} className="hw-node hw-node--soft" />
                <rect x={sw - 58} y={34} width={38} height={8} rx={2} className="hw-node hw-node--soft" />
                <rect x={sw - 58} y={46} width={42} height={8} rx={2} className="hw-node hw-node--soft" />
            </g>
            <Person x={2.1} y={4.4} i={0} />
            <Person x={3.7} y={4.7} tone="blue" i={1} />
            <Person x={5.2} y={4.3} i={2} />
            {/* documentation */}
            {[0, 1, 2].map((k) => (
                <Box key={k} x={0.6 + k * 0.06} y={5.5 - k * 0.05} z={k * 0.2} w={1.1} d={0.8} h={0.18} tone={k === 2 ? "blue" : "glass"} />
            ))}
            <g className="hw-float" style={v(2)}>
                <Box x={4.2} y={2.4} z={2.5} w={2.6} d={0.1} h={1.0} className="hp-alert" />
                <g transform={wallYM(4.2, 2.5, 3.5)}>
                    <text x={7} y={10} className="hw-cap">TEAM CAPABILITY</text>
                    <rect x={7} y={16} width={2.6 * U - 14} height={5} rx={2.5} className="hw-prog-bg" />
                    <rect x={7} y={16} width={2.6 * U - 14} height={5} rx={2.5} className="hw-prog" />
                </g>
            </g>
        </Scene>
    );
}
