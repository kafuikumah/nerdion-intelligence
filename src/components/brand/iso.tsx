import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";

/*
 * Shared isometric glass toolkit (hero pipeline + How We Work cards).
 * World units are projected to px with a 30° isometric projection; glass
 * faces are styled by the .hp-* rules in globals.css and fill from the
 * gradients in <IsoDefs/>, which a page renders once.
 */

export const U = 26; // px per world unit
export const C = Math.cos(Math.PI / 6);
export type V3 = [number, number, number];

export const r1 = (n: number) => Math.round(n * 10) / 10;
export const P = (x: number, y: number, z = 0): [number, number] => [(x - y) * C * U, ((x + y) / 2 - z) * U];
export const pts = (a: V3[]) => a.map(([x, y, z]) => P(x, y, z).map(r1).join(",")).join(" ");
export const line = (a: V3[]) => "M" + a.map(([x, y, z]) => P(x, y, z).map(r1).join(" ")).join(" L");
export const len2 = (a: V3[]) => {
    const s = a.map(([x, y, z]) => P(x, y, z));
    const seg = s.slice(1).map((p, i) => Math.hypot(p[0] - s[i][0], p[1] - s[i][1]));
    return seg;
};

// Plane matrices: local units are px (1 world unit = U local units).
export const floorM = (x: number, y: number, z: number) => {
    const [ex, ey] = P(x, y, z);
    return `matrix(${r1(C * 1000) / 1000} .5 ${-r1(C * 1000) / 1000} .5 ${r1(ex)} ${r1(ey)})`;
};
/** Plane y = const, facing front-left. u runs along +x, v runs down. */
export const wallYM = (x: number, y: number, z: number) => {
    const [ex, ey] = P(x, y, z);
    return `matrix(${r1(C * 1000) / 1000} .5 0 1 ${r1(ex)} ${r1(ey)})`;
};
/** Plane x = const, facing front-right. u runs along −y, v runs down. */
export const wallXM = (x: number, y: number, z: number) => {
    const [ex, ey] = P(x, y, z);
    return `matrix(${r1(C * 1000) / 1000} -.5 0 1 ${r1(ex)} ${r1(ey)})`;
};

/* ------------------------------------------------------------------ shapes */

export function Box({ x, y, z, w, d, h, tone = "glass", className = "" }: {
    x: number; y: number; z: number; w: number; d: number; h: number; tone?: "glass" | "blue" | "base"; className?: string;
}) {
    const hidden =
        line([[x, y, z], [x + w, y, z]]) + " " + line([[x, y, z], [x, y + d, z]]) + " " + line([[x, y, z], [x, y, z + h]]);
    return (
        <g className={`hp-box hp-box--${tone} ${className}`}>
            <path className="hp-hid" d={hidden} />
            <polygon className="hp-fl" points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} />
            <polygon className="hp-fr" points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} />
            <polygon className="hp-ft" points={pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} />
            <path className="hp-rim" d={line([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y, z + h]])} />
        </g>
    );
}

export function Disc({ cx, cy, z, h, r, i }: { cx: number; cy: number; z: number; h: number; r: number; i: number }) {
    const [sx, yb] = P(cx, cy, z);
    const yt = yb - h * U;
    const rx = r * Math.SQRT2 * C * U;
    const ry = r * Math.SQRT2 * 0.5 * U;
    const L = r1(sx - rx), R = r1(sx + rx);
    return (
        <g className="hp-disc" style={{ "--i": i } as CSSProperties}>
            <path className="hp-hid" d={`M${L} ${r1(yb)} A${r1(rx)} ${r1(ry)} 0 0 1 ${R} ${r1(yb)}`} />
            <path className="hp-ds" d={`M${L} ${r1(yb)} A${r1(rx)} ${r1(ry)} 0 0 0 ${R} ${r1(yb)} L${R} ${r1(yt)} A${r1(rx)} ${r1(ry)} 0 0 0 ${L} ${r1(yt)} Z`} />
            <ellipse className="hp-dt" cx={r1(sx)} cy={r1(yt)} rx={r1(rx)} ry={r1(ry)} />
            <ellipse className="hp-ring" cx={r1(sx)} cy={r1(yt)} rx={r1(rx * 0.72)} ry={r1(ry * 0.72)} pathLength={100} />
            <ellipse className="hp-dglow" cx={r1(sx)} cy={r1(yt)} rx={r1(rx * 0.4)} ry={r1(ry * 0.4)} />
        </g>
    );
}

/** An icon laid onto a plane, drawn in that plane's local px. */
export function PlaneIcon({ Icon, x, y, size }: { Icon: LucideIcon; x: number; y: number; size: number }) {
    return <Icon x={x} y={y} width={size} height={size} strokeWidth={1.6} className="hp-icon" aria-hidden />;
}

/* ----------------------------------------------------------------- packets */

export const RAW = "#F59E0B";
export const OK = "#146EF5";

export function PacketShape() {
    const s = 0.34;
    const a = -s / 2, b = s / 2;
    return (
        <>
            <ellipse className="hp-pglow" cx={0} cy={0} rx={12} ry={7} />
            <polygon points={pts([[a, b, 0], [b, b, 0], [b, b, s], [a, b, s]])} opacity={0.78} />
            <polygon points={pts([[b, a, 0], [b, b, 0], [b, b, s], [b, a, s]])} opacity={0.6} />
            <polygon points={pts([[a, a, s], [b, a, s], [b, b, s], [a, b, s]])} />
        </>
    );
}

export function Packet({ route, path, dur, begin, from = OK, to, at, loop }: {
    route?: V3[]; path?: string; dur: number; begin: number; from?: string; to?: string; at?: number; loop?: boolean;
}) {
    const d = path ?? line(route ?? []);
    const common = { dur: `${dur}s`, begin: `${-begin}s`, repeatCount: "indefinite" } as const;
    return (
        <g className="hp-pk" opacity={0}>
            <g fill={from}>
                <PacketShape />
                {to && at !== undefined && (
                    <animate
                        attributeName="fill"
                        values={`${from};${from};${to};${to}`}
                        keyTimes={`0;${r1(at * 1000) / 1000};${r1((at + 0.02) * 1000) / 1000};1`}
                        {...common}
                    />
                )}
            </g>
            <animateMotion path={d} {...common} />
            {!loop && <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.88;1" {...common} />}
            {loop && <set attributeName="opacity" to="1" begin="0s" />}
        </g>
    );
}

/** Several packets spaced evenly along one route. */
export function Stream({ route, count, dur, phase = 0, raw, gateAt }: {
    route: V3[]; count: number; dur: number; phase?: number; raw?: boolean; gateAt?: number;
}) {
    const segs = len2(route);
    const total = segs.reduce((a, b) => a + b, 0);
    const at = gateAt !== undefined ? segs.slice(0, gateAt).reduce((a, b) => a + b, 0) / total : undefined;
    return (
        <>
            {Array.from({ length: count }, (_, k) => (
                <Packet
                    key={k}
                    route={route}
                    dur={dur}
                    begin={(phase + (k * dur) / count) % dur}
                    from={raw ? RAW : OK}
                    to={raw ? OK : undefined}
                    at={at}
                />
            ))}
        </>
    );
}

/** Gradients used by every isometric illustration. Render once per page. */
export function IsoDefs() {
    return (
        <svg width="0" height="0" aria-hidden focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
            <defs>
                <linearGradient id="hp-gt" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity=".92" />
                    <stop offset="1" stopColor="#DCE9FF" stopOpacity=".55" />
                </linearGradient>
                <linearGradient id="hp-gl" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#CFE0FF" stopOpacity=".7" />
                    <stop offset="1" stopColor="#9EC0FA" stopOpacity=".35" />
                </linearGradient>
                <linearGradient id="hp-gr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#A9C8FF" stopOpacity=".75" />
                    <stop offset="1" stopColor="#6E9EF0" stopOpacity=".4" />
                </linearGradient>
                <linearGradient id="hp-bt" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#5C9BFF" stopOpacity=".95" />
                    <stop offset="1" stopColor="#146EF5" stopOpacity=".9" />
                </linearGradient>
                <linearGradient id="hp-bl" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#2A7DF7" stopOpacity=".96" />
                    <stop offset=".55" stopColor="#146EF5" stopOpacity=".93" />
                    <stop offset="1" stopColor="#0A4FC2" stopOpacity=".95" />
                </linearGradient>
                <linearGradient id="hp-br" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#0B5AD9" stopOpacity=".95" />
                    <stop offset="1" stopColor="#073E9C" stopOpacity=".95" />
                </linearGradient>
                <linearGradient id="hp-sheen" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#fff" stopOpacity="0" />
                    <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="hp-shadow">
                    <stop offset="0" stopColor="#0B2A66" stopOpacity=".28" />
                    <stop offset="1" stopColor="#0B2A66" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hp-glow">
                    <stop offset="0" stopColor="#fff" stopOpacity=".95" />
                    <stop offset=".35" stopColor="#7FB2FF" stopOpacity=".6" />
                    <stop offset="1" stopColor="#146EF5" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hp-halo">
                    <stop offset="0" stopColor="#146EF5" stopOpacity=".32" />
                    <stop offset="1" stopColor="#146EF5" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="hp-beam" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#146EF5" stopOpacity=".1" />
                    <stop offset="1" stopColor="#146EF5" stopOpacity=".7" />
                </linearGradient>
            </defs>
        </svg>
    );
}

/** viewBox that fits a base of w × d world units and objects up to zMax high. */
export function isoViewBox(w: number, d: number, zMax: number, pad = 14, t = 0.4) {
    const x0 = P(0, d)[0] - pad, x1 = P(w, 0)[0] + pad;
    const y0 = P(0, 0, zMax)[1] - pad, y1 = P(w, d, -t)[1] + pad;
    return `${r1(x0)} ${r1(y0)} ${r1(x1 - x0)} ${r1(y1 - y0)}`;
}

/** Packets spaced evenly along a screen-space path (arcs, loops). */
export function PathStream({ path, count, dur, phase = 0, loop, color }: {
    path: string; count: number; dur: number; phase?: number; loop?: boolean; color?: string;
}) {
    return (
        <>
            {Array.from({ length: count }, (_, k) => (
                <Packet key={k} path={path} dur={dur} begin={(phase + (k * dur) / count) % dur} loop={loop} from={color} />
            ))}
        </>
    );
}

/** Screen-space quadratic arc between two world points, lifted by `lift` px. */
export function arc(a: V3, b: V3, lift: number) {
    const [ax, ay] = P(...a), [bx, by] = P(...b);
    return `M${r1(ax)} ${r1(ay)} Q${r1((ax + bx) / 2)} ${r1(Math.min(ay, by) - lift)} ${r1(bx)} ${r1(by)}`;
}

/** Closed loop on the floor (a world circle), as a screen path. */
export function floorLoop(cx: number, cy: number, r: number, z = 0.04, n = 48) {
    const pts2: V3[] = Array.from({ length: n }, (_, i) => {
        const t = (i / n) * Math.PI * 2;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    });
    return line(pts2) + " Z";
}
