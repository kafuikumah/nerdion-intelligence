import Image from "next/image";
import { PARTNERS } from "@/lib/partners";

function Row({ hidden }: { hidden?: boolean }) {
    return (
        <ul className="pm-row" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Institutional partners"}>
            {PARTNERS.map((p) => (
                <li key={p.name} className={`pm-item${p.lead ? " pm-item--lead" : ""}${p.square ? " pm-item--square" : ""}`}>
                    <Image
                        src={p.logo}
                        alt={hidden ? "" : p.name}
                        width={p.w}
                        height={p.h}
                        sizes="240px"
                        className="pm-logo"
                    />
                </li>
            ))}
        </ul>
    );
}

/*
 * Partner logos drifting right-to-left in grey. Hovering the strip stops it;
 * the logo under the pointer comes back to full colour. Pure CSS, no JS.
 */
export function PartnerMarquee() {
    return (
        <div className="pm">
            <div className="pm-track">
                <Row />
                <Row hidden />
            </div>
        </div>
    );
}
