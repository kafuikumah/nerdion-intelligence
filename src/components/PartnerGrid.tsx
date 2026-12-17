import Image from "next/image";
import { PARTNERS } from "@/lib/partners";

const LEAD = PARTNERS.filter((p) => p.lead);
const REST = PARTNERS.filter((p) => !p.lead);

/*
 * Institutional partners as a ruled grid of logo cells. Logos sit in a dark,
 * high-contrast grey by default and come back to full colour on hover or
 * keyboard focus. Server-rendered; hover is pure CSS.
 */
export function PartnerGrid({ className = "" }: { className?: string }) {
    return (
        <ul
            className={`pg grid grid-cols-2 lg:grid-cols-10 gap-px bg-text-primary border border-text-primary ${className}`}
            aria-label="Institutional partners"
        >
            {LEAD.map((p) => (
                <li key={p.name} className="pg-cell col-span-2 lg:col-span-5 h-44 sm:h-56 lg:h-64">
                    <Image
                        src={p.logo}
                        alt={p.name}
                        width={p.w}
                        height={p.h}
                        sizes="(max-width: 1024px) 70vw, 30vw"
                        className="pg-logo max-h-24 sm:max-h-28 lg:max-h-32 max-w-[72%]"
                    />
                </li>
            ))}
            {REST.map((p, i) => (
                <li
                    key={p.name}
                    className={`pg-cell lg:col-span-2 h-36 sm:h-44 ${i === REST.length - 1 ? "col-span-2 lg:col-span-2" : ""}`}
                >
                    <Image
                        src={p.logo}
                        alt={p.name}
                        width={p.w}
                        height={p.h}
                        sizes="(max-width: 1024px) 40vw, 15vw"
                        className="pg-logo max-h-14 sm:max-h-16 max-w-[70%]"
                    />
                </li>
            ))}
        </ul>
    );
}
