import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProject } from "@/lib/work";
import { PRACTICES } from "@/lib/practices";
import { BrowserFrame } from "./BrowserFrame";
import { ClientLogo } from "./ClientLogo";

/*
 * One template for every case study: an immersive hero in the project's own
 * colours, the numbers, the brief, what we built, a gallery of the live
 * product, and the next project.
 */
export function CaseStudyPage({ slug }: { slug: string }) {
    const p = getProject(slug);
    if (!p) notFound();
    const idx = PROJECTS.indexOf(p);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    const vars = { "--acc": p.accent, "--acc2": p.accent2, "--ink": p.ink } as CSSProperties;
    const practiceLinks = p.practices
        .map((t) => PRACTICES.find((q) => q.title === t))
        .filter((q): q is (typeof PRACTICES)[number] => Boolean(q));

    return (
        <article style={vars}>
            {/* Hero */}
            <header className="cs-hero text-white">
                <div className="cs-hero-glow" aria-hidden />
                <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 pt-14 lg:pt-20">
                    <nav className="flex gap-2 text-xs text-white/50 uppercase tracking-[0.14em] mb-12" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/our-work" className="hover:text-white transition-colors">Work</Link>
                        <span>/</span>
                        <span className="text-white">{p.clientShort}</span>
                    </nav>
                    <div className="flex items-center gap-5 mb-8">
                        <ClientLogo project={p} white className="h-10" />
                        <span className="h-8 w-px bg-white/25" />
                        <span className="text-sm text-white/70">{p.product}</span>
                    </div>
                    <h1 className="font-display text-[clamp(2.8rem,7vw,7rem)] leading-[0.92] tracking-[-0.04em] max-w-6xl mb-10">
                        {p.title}
                    </h1>
                    <div className="grid lg:grid-cols-12 gap-10 pb-16 lg:pb-20">
                        <p className="lg:col-span-6 text-lg lg:text-xl text-white/75 leading-relaxed">{p.tagline}</p>
                        <dl className="lg:col-span-5 lg:col-start-8 grid grid-cols-2 gap-6 text-sm">
                            <div>
                                <dt className="text-white/45 mb-1">Client</dt>
                                <dd>{p.client}</dd>
                            </div>
                            <div>
                                <dt className="text-white/45 mb-1">Sector</dt>
                                <dd>{p.sector}</dd>
                            </div>
                            <div>
                                <dt className="text-white/45 mb-1">Practices</dt>
                                <dd>{p.practices.join(", ")}</dd>
                            </div>
                            <div>
                                <dt className="text-white/45 mb-1">Live</dt>
                                <dd>
                                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4 decoration-white/30 hover:decoration-white">
                                        Visit platform <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>
                    <div className="cs-hero-shot">
                        <BrowserFrame src={p.screens[0].src} alt={p.screens[0].alt} url={p.url} priority sizes="(max-width: 1440px) 100vw, 1340px" />
                    </div>
                </div>
            </header>

            {/* Numbers */}
            <section className="bg-background">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-40 lg:pt-56 pb-20 lg:pb-28">
                    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border-warm border border-border-warm rounded-xl overflow-hidden">
                        {p.stats.map((s) => (
                            <div key={s.label} className="bg-white p-8 lg:p-10">
                                <dd className="font-display text-5xl lg:text-6xl tracking-[-0.03em] cs-acc-text">{s.value}</dd>
                                <dt className="mt-3 text-sm text-text-secondary">{s.label}</dt>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Brief */}
            <section className="bg-background">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-24 lg:pb-32 grid lg:grid-cols-12 gap-10">
                    <h2 className="lg:col-span-4 font-display text-4xl lg:text-5xl tracking-tight text-text-primary">The brief</h2>
                    <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-lg lg:text-xl text-text-primary/80 leading-relaxed">
                        {p.brief.map((b) => (
                            <p key={b.slice(0, 24)}>{b}</p>
                        ))}
                    </div>
                </div>
            </section>

            {/* What we built */}
            <section className="bg-background border-t border-border-warm">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
                    <h2 className="font-display text-4xl lg:text-5xl tracking-tight text-text-primary mb-14">What we built</h2>
                    <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                        {p.features.map((f, i) => (
                            <li key={f.title} className="cs-feat">
                                <span className="cs-feat-n">0{i + 1}</span>
                                <h3 className="font-display text-xl lg:text-2xl tracking-tight text-text-primary mt-10 mb-3">{f.title}</h3>
                                <p className="text-sm text-text-secondary leading-relaxed">{f.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Gallery */}
            {p.screens.length > 1 && (
                <section className="cs-gallery text-white">
                    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24 lg:py-36 space-y-24 lg:space-y-36">
                        {p.screens.slice(1).map((s, i) => (
                            <figure key={s.src} className={`grid lg:grid-cols-12 gap-8 items-end ${i % 2 ? "" : ""}`}>
                                <div className={`lg:col-span-9 ${i % 2 ? "lg:col-start-4" : ""}`}>
                                    <BrowserFrame src={s.src} alt={s.alt} url={p.url} sizes="(max-width: 1024px) 100vw, 75vw" className="cs-tilt" />
                                </div>
                                <figcaption className={`lg:col-span-3 text-white/70 text-lg leading-snug ${i % 2 ? "lg:row-start-1 lg:col-start-1" : ""}`}>
                                    <span className="block text-xs tracking-[0.14em] uppercase text-white/40 mb-3">0{i + 2}</span>
                                    {s.caption}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            )}

            {/* Practices + live */}
            <section className="bg-background">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-28 flex flex-col lg:flex-row gap-10 lg:items-center justify-between">
                    <div>
                        <h2 className="text-sm text-text-secondary mb-4">Practices on this project</h2>
                        <ul className="flex flex-wrap gap-2">
                            {practiceLinks.map((q) => (
                                <li key={q.id}>
                                    <Link href={`/services#${q.id}`} className="cs-chip">
                                        <q.Icon className="w-4 h-4" strokeWidth={1.7} /> {q.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="wk-btn wk-btn--acc self-start lg:self-auto">
                        Explore the live platform <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>
            </section>

            {/* Next */}
            <Link
                href={`/case-study/${next.slug}`}
                className="cs-next group text-white"
                style={{ "--acc": next.accent, "--acc2": next.accent2, "--ink": next.ink } as CSSProperties}
                data-fx="off"
            >
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-28 grid lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6">
                        <p className="text-sm text-white/55 mb-4">Next project · {next.client}</p>
                        <p className="font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.95] tracking-[-0.03em] flex items-end gap-4">
                            {next.product}
                            <ArrowRight className="w-10 h-10 shrink-0 transition-transform duration-500 group-hover:translate-x-3" />
                        </p>
                    </div>
                    <div className="lg:col-span-6 relative aspect-[16/10] rounded-3xl overflow-hidden cs-next-shot">
                        <Image src={next.screens[0].src} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
                    </div>
                </div>
            </Link>
        </article>
    );
}
