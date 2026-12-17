import Image from "next/image";

type Partner = { name: string; logo: string; w: number; h: number; lead?: boolean; square?: boolean };

// African Union and African Renaissance Trust lead the strip and sit larger.
const PARTNERS: Partner[] = [
    { name: "African Union Commission", logo: "/logos/african_union_logo.png", w: 1159, h: 561, lead: true },
    { name: "African Renaissance Trust", logo: "/logos/african_renaissance_logo.png", w: 1261, h: 378, lead: true },
    { name: "MTN", logo: "/logos/mtn_logo.png", w: 960, h: 397 },
    { name: "Eco Africa Network", logo: "/logos/eco_africa_logo.png", w: 1379, h: 502 },
    { name: "Ghana Water Company Limited", logo: "/logos/ghanawater_logo.png", w: 437, h: 421, square: true },
    { name: "CalBank", logo: "/logos/calbank_logo.png", w: 1144, h: 406 },
    { name: "AirtelTigo", logo: "/logos/airteltigo_logo.png", w: 860, h: 269 },
];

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
