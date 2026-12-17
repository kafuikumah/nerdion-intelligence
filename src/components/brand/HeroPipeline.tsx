import type { CSSProperties } from "react";
import {
    Database,
    Smartphone,
    MapPinned,
    Coins,
    Landmark,
    Users,
    ClipboardCheck,
    type LucideIcon,
} from "lucide-react";
import { PipelineMotion } from "./PipelineMotion";
import { U, P, r1, pts, line, floorM, wallYM, wallXM, Box, Disc, PlaneIcon, Stream, type V3 } from "./iso";

/*
 * Hero illustration: what Nerdion does, as one isometric glass pipeline.
 *
 *   01 Collect   – admin records, field surveys, geospatial, economic data
 *   02 Validate  – a scanning gate; raw (amber) packets come out verified (blue)
 *   03 Unify     – stacked glass data store
 *   04 Model     – a floating intelligence core fed from the store
 *   05 Visualise – the decision dashboard
 *   06 Act       – policy, programmes, evaluation
 *
 * Geometry is computed here, on the server, so the page ships plain SVG.
 * Motion is SVG SMIL (packets) plus CSS transforms/opacity; PipelineMotion
 * pauses all of it off-screen and freezes it under reduced motion.
 */


/* ------------------------------------------------------------------ scene */

const SOURCES: { y: number; Icon: LucideIcon; label: string }[] = [
    { y: 0.9, Icon: Database, label: "Admin records" },
    { y: 3.4, Icon: Smartphone, label: "Field surveys" },
    { y: 5.9, Icon: MapPinned, label: "Geospatial" },
    { y: 8.4, Icon: Coins, label: "Economic" },
];
const OUTPUTS: { y: number; Icon: LucideIcon; label: string }[] = [
    { y: 3.0, Icon: Landmark, label: "Policy" },
    { y: 5.6, Icon: Users, label: "Programmes" },
    { y: 8.2, Icon: ClipboardCheck, label: "Evaluation" },
];

const BASE = { w: 16.4, d: 11, t: 0.45 };
const GATE_X = 5.2;
const STORE = { x: 10, y: 5.5, r: 1.7 };
const CORE = { x: 9.1, y: 4.6, z: 4.5, s: 1.8 };
const DASH = { x: 9.2, y: 0, z: 0.5, w: 7, h: 6.2, t: 0.18 };

const BARS = [0.42, 0.66, 0.55, 0.8, 0.62, 0.9, 0.74, 0.97];

function FloorLabel({ x, y, n, text }: { x: number; y: number; n: string; text: string }) {
    return (
        <text x={x * U} y={y * U} className="hp-flabel">
            <tspan className="hp-num">{n}</tspan>
            <tspan dx={6}>{text}</tspan>
        </text>
    );
}

function Dashboard() {
    const W = DASH.w * U;
    const H = DASH.h * U;
    const chartTop = 64, chartBot = H - 14, bw = 9, gap = 4.6;
    return (
        <g>
            <Box x={DASH.x} y={DASH.y} z={DASH.z} w={DASH.w} d={DASH.t} h={DASH.h} tone="blue" className="hp-dash" />
            <g transform={wallYM(DASH.x, DASH.y + DASH.t, DASH.z + DASH.h)}>
                {/* header */}
                <circle cx={10} cy={11} r={2.2} className="hp-dot" />
                <circle cx={17} cy={11} r={2.2} className="hp-dot" />
                <circle cx={24} cy={11} r={2.2} className="hp-dot" />
                <text x={34} y={13.5} className="hp-dtitle">05 · Visualise</text>
                <rect x={W - 44} y={6} width={34} height={10} rx={5} className="hp-live" />
                <circle cx={W - 37} cy={11} r={2} className="hp-livedot" />
                <text x={W - 32} y={13.6} className="hp-livetxt">LIVE</text>
                {/* KPI tiles */}
                {[
                    ["Coverage", "94%"],
                    ["Reached", "1.2M"],
                    ["On track", "36/41"],
                ].map(([k, v], i) => (
                    <g key={k} transform={`translate(${10 + i * 56} 24)`}>
                        <rect width={50} height={30} rx={3} className="hp-kpi" />
                        <text x={6} y={11} className="hp-kk">{k}</text>
                        <text x={6} y={24} className="hp-kv">{v}</text>
                    </g>
                ))}
                {/* bars */}
                <line x1={10} x2={10 + BARS.length * (bw + gap)} y1={chartBot} y2={chartBot} className="hp-axis" />
                {BARS.map((v, i) => (
                    <rect
                        key={i}
                        x={12 + i * (bw + gap)}
                        y={chartBot - v * (chartBot - chartTop)}
                        width={bw}
                        height={v * (chartBot - chartTop)}
                        rx={1.5}
                        className="hp-bar"
                        style={{ "--i": i } as CSSProperties}
                    />
                ))}
                {/* line chart */}
                <g transform={`translate(${W - 72} ${chartTop})`}>
                    <rect width={62} height={38} rx={3} className="hp-kpi" />
                    <polyline
                        points="5,30 13,25 21,27 29,18 37,20 45,11 53,13 58,6"
                        className="hp-spark"
                        pathLength={100}
                    />
                </g>
                {/* donut */}
                <g transform={`translate(${W - 41} ${H - 34})`}>
                    <circle r={17} className="hp-donut-bg" />
                    <circle r={17} className="hp-donut" pathLength={100} transform="rotate(-90)" />
                    <text y={3.5} className="hp-donut-t">72%</text>
                </g>
            </g>
        </g>
    );
}

function AlertCard() {
    const x = 10.2, y = 2.2, z = 1.05, w = 3.7, h = 1.6;
    return (
        <g className="hp-alert">
            <Box x={x} y={y} z={z} w={w} d={0.1} h={h} />
            <g transform={wallYM(x, y + 0.1, z + h)}>
                <circle cx={11} cy={12} r={3.2} className="hp-warn" />
                <circle cx={11} cy={12} r={3.2} className="hp-warn-ring" />
                <text x={19} y={14.5} className="hp-at">EARLY WARNING</text>
                <text x={8} y={25.5} className="hp-as">Rainfall deficit · Region 4</text>
                <polyline points="8,37 24,35.5 38,37.5 52,34 66,35 80,31 92,32.5" className="hp-aspark" />
            </g>
        </g>
    );
}

function Core() {
    const { x, y, z, s } = CORE;
    const [cx, cy] = P(x + s / 2, y + s / 2, z + s / 2);
    const nodes: [number, number][] = [[-14, -10], [12, -14], [-4, 2], [16, 6], [-16, 12], [4, 16]];
    const edges: [number, number][] = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5], [0, 1], [1, 3]];
    const orbit = (rx: number, ry: number) =>
        `M${r1(cx - rx)} ${r1(cy)} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
    return (
        <g className="hp-core">
            <ellipse cx={r1(cx)} cy={r1(cy)} rx={70} ry={70} className="hp-halo" />
            <path d={orbit(58, 20)} className="hp-orbit" />
            <Box x={x} y={y} z={z} w={s} d={s} h={s} tone="blue" />
            <g transform={`translate(${r1(cx)} ${r1(cy)})`}>
                {edges.map(([a, b], i) => (
                    <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="hp-edge" />
                ))}
                {nodes.map(([nx, ny], i) => (
                    <circle key={i} cx={nx} cy={ny} r={2.6} className="hp-node" style={{ "--i": i } as CSSProperties} />
                ))}
            </g>
            <circle r={3.2} className="hp-sat">
                <animateMotion path={orbit(58, 20)} dur="5.5s" repeatCount="indefinite" />
            </circle>
            <circle r={2.4} className="hp-sat">
                <animateMotion path={orbit(58, 20)} dur="5.5s" begin="-2.75s" repeatCount="indefinite" />
            </circle>
        </g>
    );
}

export function HeroPipeline({ className = "" }: { className?: string }) {
    // view box fitted to the scene
    const vb = { x: -262, y: -78, w: 648, h: 462 };
    const floor = floorM(0, 0, 0);

    const inRoutes = SOURCES.map(({ y }) => {
        const yc = y + 0.8;
        return [[2.4, yc, 0.06], [GATE_X, yc, 0.06], [6.9, yc, 0.06], [8.6, STORE.y, 0.06]] as V3[];
    });
    const outRoutes = OUTPUTS.map(({ y }) => {
        const yc = y + 0.95;
        return [[11.4, STORE.y, 0.06], [12.6, STORE.y, 0.06], [12.6, yc, 0.06], [13.6, yc, 0.06]] as V3[];
    });
    const upRoute: V3[] = [[STORE.x, STORE.y, 2.8], [STORE.x, STORE.y, CORE.z + 0.2]];
    const dashRoute: V3[] = [[CORE.x + CORE.s, STORE.y - 0.2, CORE.z + 0.9], [12.6, DASH.t, 4.2]];

    return (
        <PipelineMotion className={className}>
            <svg
                viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
                className="hp"
                role="img"
                aria-label="How Nerdion works: data from administrative records, field surveys, geospatial and economic sources is validated, unified, modelled and turned into live dashboards that inform policy, programmes and evaluation."
            >

                {/* ground shadow + base slab */}
                <ellipse cx={r1(P(8.2, 5.5)[0])} cy={r1(P(8.2, 5.5)[1] + 22)} rx={330} ry={150} fill="url(#hp-shadow)" opacity={0.55} />
                <Box x={0} y={0} z={-BASE.t} w={BASE.w} d={BASE.d} h={BASE.t} tone="base" />

                {/* floor: grid, contact shadows, tracks, labels */}
                <g transform={floor}>
                    <g className="hp-grid">
                        {Array.from({ length: Math.floor(BASE.w) }, (_, i) => (
                            <line key={`x${i}`} x1={(i + 1) * U} y1={0} x2={(i + 1) * U} y2={BASE.d * U} />
                        ))}
                        {Array.from({ length: Math.floor(BASE.d) }, (_, i) => (
                            <line key={`y${i}`} x1={0} y1={(i + 1) * U} x2={BASE.w * U} y2={(i + 1) * U} />
                        ))}
                    </g>
                    {SOURCES.map(({ y }) => (
                        <ellipse key={y} cx={1.75 * U} cy={(y + 0.95) * U} rx={1.25 * U} ry={1.25 * U} fill="url(#hp-shadow)" />
                    ))}
                    <circle cx={STORE.x * U + 6} cy={STORE.y * U + 6} r={2.4 * U} fill="url(#hp-shadow)" />
                    <circle className="hp-coreshadow" cx={(CORE.x + 0.9) * U} cy={(CORE.y + 0.9) * U} r={1.9 * U} fill="url(#hp-shadow)" />
                    {OUTPUTS.map(({ y }) => (
                        <ellipse key={y} cx={14.65 * U} cy={(y + 1.05) * U} rx={1.35 * U} ry={1.35 * U} fill="url(#hp-shadow)" opacity={0.7} />
                    ))}
                    <FloorLabel x={0.75} y={10.7} n="01" text="COLLECT" />
                    <FloorLabel x={5.55} y={10.7} n="02" text="VALIDATE" />
                    <FloorLabel x={9.6} y={10.7} n="03" text="UNIFY" />
                    <FloorLabel x={13.55} y={10.7} n="06" text="ACT" />
                </g>
                <g className="hp-tracks">
                    {[...inRoutes, ...outRoutes].map((r, i) => (
                        <path key={i} d={line(r.map(([x, y]) => [x, y, 0.01] as V3))} />
                    ))}
                </g>

                {/* 05 dashboard, against the back edge */}
                <Dashboard />

                {/* 01 sources */}
                {SOURCES.map(({ y, Icon }, i) => (
                    <g key={y} className="hp-src" style={{ "--i": i } as CSSProperties}>
                        <Box x={0.8} y={y} z={0} w={1.6} d={1.6} h={1.6} />
                        <g transform={wallXM(2.4, y + 1.6, 1.6)}>
                            <PlaneIcon Icon={Icon} x={10.8} y={10.8} size={20} />
                        </g>
                        <g transform={floorM(0.8, y, 1.6)}>
                            <rect x={6} y={6} width={1.6 * U - 12} height={1.6 * U - 12} rx={3} className="hp-src-top" />
                        </g>
                    </g>
                ))}

                {/* raw → verified streams, then the gate they pass through */}
                {inRoutes.map((r, i) => (
                    <Stream key={i} route={r} count={3} dur={5.2} phase={i * 1.3} raw gateAt={1} />
                ))}

                {/* 02 validation gate */}
                <g className="hp-gate">
                    <polygon
                        className="hp-gate-glass"
                        points={pts([[GATE_X, 0.5, 0], [GATE_X, 10.5, 0], [GATE_X, 10.5, 2.2], [GATE_X, 0.5, 2.2]])}
                    />
                    <g transform={wallXM(GATE_X, 10.5, 2.2)}>
                        <g className="hp-scan">
                            <rect x={0} y={0} width={10 * U} height={3} fill="url(#hp-sheen)" />
                            <line x1={0} x2={10 * U} y1={1.5} y2={1.5} />
                        </g>
                        {SOURCES.map(({ y }) => (
                            <g key={y} transform={`translate(${(10.5 - (y + 0.8)) * U} ${2.2 * U - 30})`}>
                                <circle r={6} className="hp-check-bg" />
                                <path d="M-2.6 0 L-.6 2 L2.8 -1.8" className="hp-check" />
                            </g>
                        ))}
                    </g>
                    <Box x={GATE_X - 0.14} y={0.36} z={0} w={0.28} d={0.28} h={2.45} />
                    <Box x={GATE_X - 0.14} y={0.36} z={2.2} w={0.28} d={10.28} h={0.25} />
                    <Box x={GATE_X - 0.14} y={10.36} z={0} w={0.28} d={0.28} h={2.45} />
                </g>

                {/* 03 unified store */}
                <g className="hp-store">
                    <Disc cx={STORE.x} cy={STORE.y} z={0} h={0.7} r={STORE.r} i={0} />
                    <Disc cx={STORE.x} cy={STORE.y} z={1.0} h={0.7} r={STORE.r} i={1} />
                    <Disc cx={STORE.x} cy={STORE.y} z={2.0} h={0.7} r={STORE.r} i={2} />
                </g>

                {/* 06 outputs */}
                {outRoutes.map((r, i) => (
                    <Stream key={i} route={r} count={2} dur={3.6} phase={i * 1.1} />
                ))}
                {OUTPUTS.map(({ y, Icon }, i) => (
                    <g key={y} className="hp-out" style={{ "--i": i } as CSSProperties}>
                        <Box x={13.6} y={y} z={0} w={2.1} d={2.1} h={0.36} />
                        <g transform={floorM(13.6, y, 0.36)}>
                            <rect x={7} y={7} width={2.1 * U - 14} height={2.1 * U - 14} rx={4} className="hp-out-pad" />
                            <PlaneIcon Icon={Icon} x={(2.1 * U - 22) / 2} y={(2.1 * U - 22) / 2} size={22} />
                        </g>
                    </g>
                ))}

                {/* store → core beam */}
                <path className="hp-beam" d={line(upRoute)} />
                <Stream route={upRoute} count={3} dur={1.8} />

                {/* 04 intelligence core */}
                <Core />

                {/* core → dashboard */}
                <path className="hp-link" d={line(dashRoute)} />
                <Stream route={dashRoute} count={3} dur={2.4} phase={0.4} />

                {/* floating alert, in front of the dashboard */}
                <AlertCard />

                {/* 04 label with leader */}
                <g className="hp-callout">
                    <path d={`M${r1(P(CORE.x, CORE.y + CORE.s, CORE.z + 1.3)[0] - 4)} ${r1(P(CORE.x, CORE.y + CORE.s, CORE.z + 1.3)[1])} L-120 -34 L-206 -34`} />
                    <circle cx={-206} cy={-34} r={2.5} />
                    <text x={-206} y={-42} className="hp-clabel">
                        <tspan className="hp-num">04</tspan>
                        <tspan dx={6}>MODEL</tspan>
                    </text>
                    <text x={-206} y={-18} className="hp-csub">Forecasts · risk scores · early warning</text>
                </g>
            </svg>
        </PipelineMotion>
    );
}

