import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/work";
import { WorkIndex } from "@/components/work/WorkIndex";
import { ScreenStack } from "@/components/work/ScreenStack";
import { ClientLogo } from "@/components/work/ClientLogo";

export const metadata: Metadata = {
    title: "Selected work",
    description:
        "Continental platforms for the African Union Commission, the African Renaissance Trust and BI Africa: debt monitoring, health financing and market intelligence.",
};

export default function OurWork() {
    return (
        <div className="bg-background text-text-primary">
            {/* Hero + index */}
            <section className="relative overflow-hidden">
                <div className="wk-glow" aria-hidden />
                <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-16 lg:pb-24">
                    <nav className="flex gap-2 text-xs text-text-secondary uppercase tracking-[0.14em] mb-10" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#146EF5] transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-text-primary">Work</span>
                    </nav>
                    <div className="grid lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-24">
                        <h1 className="lg:col-span-8 font-display text-[clamp(3.5rem,10vw,10rem)] leading-[0.88] tracking-[-0.045em]">
                            Selected
                            <br />
                            work
                        </h1>
                        <div className="lg:col-span-4 lg:pb-4">
                            <p className="text-lg text-text-secondary leading-relaxed mb-8">
                                Continental platforms for the institutions shaping Africa&rsquo;s future. Built to be trusted by ministers, read by the public and run for the long term.
                            </p>
                            <div className="flex items-center gap-8">
                                {PROJECTS.map((p) => (
                                    <ClientLogo key={p.slug} project={p} className="h-9" />
                                ))}
                            </div>
                        </div>
                    </div>
                    <WorkIndex />
                </div>
            </section>

            {/* Project stages */}
            {PROJECTS.map((p, i) => (
                <section
                    key={p.slug}
                    id={p.slug}
                    className="wk-stage group"
                    style={{ "--acc": p.accent, "--acc2": p.accent2 } as CSSProperties}
                    aria-labelledby={`wk-${p.slug}`}
                >
                    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24 lg:py-36 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                        <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
                            <div className="flex items-center gap-4 mb-10">
                                <span className="wk-n">0{i + 1}</span>
                                <span className="h-px flex-1 bg-border-warm" />
                                <ClientLogo project={p} className="h-8" />
                            </div>
                            <p className="text-sm text-text-secondary mb-3">
                                {p.client} · {p.sector}
                            </p>
                            <h2 id={`wk-${p.slug}`} className="font-display text-4xl lg:text-[3.4rem] leading-[1.02] tracking-tight mb-6">
                                {p.product}
                            </h2>
                            <p className="text-text-secondary text-lg leading-relaxed mb-10">{p.tagline}</p>
                            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 mb-12">
                                {p.stats.map((s) => (
                                    <div key={s.label} className="border-t border-border-warm pt-4">
                                        <dt className="sr-only">{s.label}</dt>
                                        <dd className="font-display text-4xl tracking-tight wk-stat">{s.value}</dd>
                                        <dd className="text-xs text-text-secondary mt-1">{s.label}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div className="flex flex-wrap gap-3">
                                <Link href={`/case-study/${p.slug}`} className="wk-btn wk-btn--solid">
                                    Read the case study <ArrowRight className="w-4 h-4" />
                                </Link>
                                <a href={p.url} target="_blank" rel="noopener noreferrer" className="wk-btn">
                                    Visit live <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                        <Link
                            href={`/case-study/${p.slug}`}
                            className={`lg:col-span-7 block ${i % 2 ? "lg:order-1 lg:col-start-1" : ""}`}
                            aria-label={`${p.product} case study`}
                            data-fx="off"
                        >
                            <ScreenStack project={p} priority={i === 0} />
                        </Link>
                    </div>
                </section>
            ))}

            {/* CTA */}
            <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-28 lg:py-40 text-center">
                <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.03em] mb-10">
                    Your platform could be next
                </h2>
                <Link href="/contact" className="wk-btn wk-btn--solid inline-flex">
                    Start a conversation <ArrowRight className="w-4 h-4" />
                </Link>
            </section>
        </div>
    );
}
