import Link from "next/link";
import { Linkedin, Twitter, Globe, Mail, Phone, ArrowRight, ArrowUpRight } from "lucide-react";
import { NerdionLogo } from "@/components/brand/NerdionLogo";
import { FooterWordmark } from "@/components/brand/FooterWordmark";
import { CookieSettingsButton } from "@/components/consent/CookieConsent";
import { SoundToggle } from "@/components/SoundToggle";
import { SceneIntegrate } from "@/components/how-we-work/scenes";
import { PRACTICES } from "@/lib/practices";
import { PROJECTS } from "@/lib/work";

const SOLUTIONS = [
    { label: "Multilaterals & Agencies", href: "/how-we-work#multilaterals" },
    { label: "INGOs & Partners", href: "/how-we-work#ingos" },
    { label: "Regional Intergovernmental", href: "/how-we-work#regional-bodies" },
    { label: "Social Impact & Research", href: "/how-we-work#research-teams" },
];

const CORPORATE = [
    { label: "Our Story", href: "/about#story" },
    { label: "Executive Committee", href: "/about#team" },
    { label: "Operating Values (TECH)", href: "/about#values" },
    { label: "Corporate Structure", href: "/about#structure" },
    { label: "Partnerships & Allies", href: "/about#partners" },
    { label: "Insights & Guides", href: "/insights" },
];

const OFFICES = [
    { city: "Accra, Ghana (HQ)", line: "Airport Residential Area, Accra" },
    { city: "Manchester, UK", line: "Spinningfields, Manchester" },
    { city: "Washington D.C., USA", line: "K Street NW, Washington D.C." },
];

function Heading({ children }: { children: React.ReactNode }) {
    return <h4 className="text-[11px] tracking-[0.14em] uppercase text-white/40 mb-6">{children}</h4>;
}

export function Footer() {
    return (
        <footer className="ft bg-[#050B1A] text-[#94A3B8]">
            {/* CTA band */}
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-20 lg:pt-28">
                <div className="ft-cta">
                    <div className="ft-cta-glow" aria-hidden />
                    <div className="relative grid lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 lg:pr-0">
                            <h2 className="font-display text-white text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[0.98] tracking-[-0.035em] mb-6">
                                Let&rsquo;s build systems
                                <br />
                                that outlast the project
                            </h2>
                            <p className="text-base lg:text-lg text-white/60 leading-relaxed max-w-xl mb-10">
                                One accountable team for product, data, AI and strategy, from the first workshop to the handover.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link href="/contact" className="wk-btn wk-btn--solid">
                                    Start a project <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link href="/our-work" className="wk-btn wk-btn--onDark">
                                    See our work
                                </Link>
                            </div>
                        </div>
                        <div className="lg:col-span-5 px-8 pb-8 lg:p-8">
                            <div className="ft-ill">
                                <SceneIntegrate />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-20 lg:pt-24">
                {/* Directory */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-x-8 gap-y-12 mb-20">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-3">
                        <Link href="/" className="inline-flex items-center gap-3 mb-8">
                            <span className="block h-10">
                                <NerdionLogo tone="white" title="Nerdion Systems — home" />
                            </span>
                        </Link>
                        <p className="text-sm text-[#94A3B8]/80 leading-relaxed mb-8 max-w-xs">
                            Nerdion Systems builds sustainable, auditable administrative and programmatic data systems for global development agencies, international NGOs, and sovereign institutions.
                        </p>
                        <div className="flex gap-2.5">
                            {[
                                { icon: Linkedin, label: "LinkedIn" },
                                { icon: Twitter, label: "Twitter" },
                                { icon: Globe, label: "Website" },
                            ].map((social) => (
                                <a key={social.label} className="ft-soc" aria-label={social.label}>
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Practices */}
                    <div className="col-span-2 md:col-span-1 lg:col-span-3">
                        <Heading>Practice areas</Heading>
                        <ul className="space-y-3.5 text-sm">
                            {PRACTICES.map((p) => (
                                <li key={p.id}>
                                    <Link href={`/services#${p.id}`} className="ft-link">
                                        {p.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Work */}
                    <div className="lg:col-span-2">
                        <Heading>Selected work</Heading>
                        <ul className="space-y-3.5 text-sm">
                            {PROJECTS.map((p) => (
                                <li key={p.slug}>
                                    <Link href={`/case-study/${p.slug}`} className="ft-link">
                                        {p.product}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/our-work" className="ft-link text-white">All work →</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Solutions + corporate */}
                    <div className="lg:col-span-2">
                        <Heading>Solutions</Heading>
                        <ul className="space-y-3.5 text-sm mb-10">
                            {SOLUTIONS.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="ft-link">{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                        <Heading>Corporate</Heading>
                        <ul className="space-y-3.5 text-sm">
                            {CORPORATE.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="ft-link">{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Offices */}
                    <div className="col-span-2 md:col-span-1 lg:col-span-2">
                        <Heading>Global offices</Heading>
                        <ul className="space-y-5 text-sm leading-relaxed">
                            {OFFICES.map((o, i) => (
                                <li key={o.city} className="ft-office">
                                    <span className={`ft-pin${i === 0 ? " ft-pin--hq" : ""}`} aria-hidden />
                                    <div>
                                        <p className="text-white">{o.city}</p>
                                        <p className="text-xs text-[#94A3B8]/75">{o.line}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 pt-5 border-t border-white/10 space-y-2 text-xs">
                            <a href="mailto:info@nerdionsystems.com" className="ft-link flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-[#6FA8FF]" /> info@nerdionsystems.com
                            </a>
                            <a href="tel:+233241049063" className="ft-link flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-[#6FA8FF]" /> +233 24 104 9063
                            </a>
                        </div>
                    </div>
                </div>

                {/* Compliance */}
                <div className="border-t border-white/10 pt-8 pb-10 text-xs text-[#94A3B8]/65 leading-relaxed grid lg:grid-cols-12 gap-6">
                    <p className="lg:col-span-9">
                        <strong className="text-white/70 font-medium">Registrations & Compliance:</strong> Nerdion Systems is a registered corporate contractor complying with the African Union Data Policy Framework, EU General Data Protection Regulation (GDPR), and localized sovereign data classification standards. All software delivery cycles incorporate strict source registers, repeatable logic validations, and data lineage auditability records.
                    </p>
                    <Link href="/system-security" className="lg:col-span-3 lg:justify-self-end ft-link inline-flex items-center gap-1.5 self-start">
                        Security posture <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] tracking-[0.08em] uppercase">
                    <p>© 2026 Nerdion Systems. All rights reserved.</p>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[#94A3B8]/80">
                        <Link href="/privacy-policy" className="ft-link">Privacy Policy</Link>
                        <Link href="/terms-of-service" className="ft-link">Terms of Service</Link>
                        <Link href="/system-security" className="ft-link">System Security</Link>
                        <CookieSettingsButton className="uppercase ft-link cursor-pointer" />
                        <SoundToggle className="uppercase ft-link cursor-pointer" />
                    </div>
                </div>
            </div>
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-10 lg:pb-14">
                <FooterWordmark />
            </div>
        </footer>
    );
}
