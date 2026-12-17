/** Institutional partners, in display order. Lead partners are shown larger. */
export type Partner = { name: string; logo: string; w: number; h: number; lead?: boolean; square?: boolean };

export const PARTNERS: Partner[] = [
    { name: "African Union Commission", logo: "/logos/african_union_logo.png", w: 1159, h: 561, lead: true },
    { name: "African Renaissance Trust", logo: "/logos/african_renaissance_logo.png", w: 1261, h: 378, lead: true },
    { name: "MTN", logo: "/logos/mtn_logo.png", w: 960, h: 397 },
    { name: "Eco Africa Network", logo: "/logos/eco_africa_logo.png", w: 1379, h: 502 },
    { name: "Ghana Water Company Limited", logo: "/logos/ghanawater_logo.png", w: 437, h: 421, square: true },
    { name: "CalBank", logo: "/logos/calbank_logo.png", w: 1144, h: 406 },
    { name: "AirtelTigo", logo: "/logos/airteltigo_logo.png", w: 860, h: 269 },
];

/** A partner's logo as { src, w, h }, for reuse elsewhere (e.g. case studies). */
export function partnerLogo(name: string) {
    const p = PARTNERS.find((x) => x.name === name);
    if (!p) throw new Error(`Unknown partner: ${name}`);
    return { src: p.logo, w: p.w, h: p.h };
}
