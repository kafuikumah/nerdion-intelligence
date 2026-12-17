import Link from "next/link";
import type { ReactNode } from "react";

/*
 * The inner-page hero: headline on the left, an isometric glass scene on the
 * right, on the same light ground as the home hero. Renders the shared iso
 * gradients once for the page.
 */
export function PageHero({
    crumbs,
    title,
    lead,
    scene,
    children,
    id,
}: {
    crumbs: { label: string; href?: string }[];
    title: ReactNode;
    lead?: ReactNode;
    scene: ReactNode;
    children?: ReactNode;
    id?: string;
}) {
    return (
        <section id={id} className="pgh scroll-mt-24">
            <div className="pgh-glow" aria-hidden />
            <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 pt-10 lg:pt-16 pb-14 lg:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-6 min-w-0 animate-in">
                    <nav className="flex flex-wrap gap-2 text-xs text-text-secondary uppercase tracking-[0.14em] mb-8 lg:mb-10" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#146EF5] transition-colors">Home</Link>
                        {crumbs.map((c) => (
                            <span key={c.label} className="flex gap-2">
                                <span>/</span>
                                {c.href ? (
                                    <Link href={c.href} className="hover:text-[#146EF5] transition-colors">{c.label}</Link>
                                ) : (
                                    <span className="text-text-primary">{c.label}</span>
                                )}
                            </span>
                        ))}
                    </nav>
                    <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[clamp(3.2rem,5.2vw,5.4rem)] leading-[1.02] tracking-[-0.03em] text-text-primary mb-6">
                        {title}
                    </h1>
                    {lead && <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-xl">{lead}</p>}
                    {children && <div className="mt-8 lg:mt-10">{children}</div>}
                </div>
                <div className="lg:col-span-6 min-w-0 animate-in stagger-2">
                    <div className="pgh-ill">{scene}</div>
                </div>
            </div>
        </section>
    );
}
