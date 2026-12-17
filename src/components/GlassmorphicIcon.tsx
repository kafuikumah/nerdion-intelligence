import type { LucideIcon } from "lucide-react";

interface GlassmorphicIconProps {
    icon: LucideIcon;
    className?: string;
    size?: "sm" | "md" | "lg";
    accent?: "blue" | "gold";
    tone?: "light" | "dark";
}

/*
 * A small glass block in the shape of the Nerdion mark: rounded square, a
 * slow 3D drift, a light sweep and a
 * red/blue chromatic split on the glyph, like light bending through glass.
 * CSS-only (.gi-* in globals.css) so it renders on the server, animates on
 * the compositor and stops under prefers-reduced-motion.
 */
export function GlassmorphicIcon({
    icon: Icon,
    className = "",
    size = "md",
    accent = "blue",
    tone = "light",
}: GlassmorphicIconProps) {
    // Deterministic stagger so a grid of icons does not move in lockstep.
    const name = Icon.displayName ?? "";
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997;
    const delay = `${-((h % 70) / 10)}s`;

    const classes = [
        "gi",
        `gi--${size}`,
        accent === "gold" ? "gi--gold" : "",
        tone === "dark" ? "gi--dark" : "",
        className,
    ].join(" ");

    return (
        <span className={classes} style={{ ["--gi-delay" as string]: delay }} aria-hidden="true">
            <span className="gi-tile">
                <span className="gi-glass" />
                <span className="gi-ico">
                    <Icon className="gi-r" strokeWidth={1.75} />
                    <Icon className="gi-b" strokeWidth={1.75} />
                    <Icon className="gi-main" strokeWidth={1.75} />
                </span>
            </span>
        </span>
    );
}
