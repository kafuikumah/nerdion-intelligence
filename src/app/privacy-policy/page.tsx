import Link from "next/link";
import { PageHero } from "@/components/brand/PageHero";
import { SceneEngineer } from "@/components/how-we-work/scenes";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
    return (
        <div className="bg-background pb-24 lg:pb-32">
            {/* Header */}
            <PageHero
                crumbs={[{ label: "Privacy Policy" }]}
                title="Privacy Policy"
                scene={<SceneEngineer labels={["STAGING", "ISOLATION", "ACCESS"]} />}
            >
                <span className="pgh-badge">LAST UPDATED: JULY 28, 2026</span>
            </PageHero>

            {/* Content Section */}
            <section className="max-w-[1440px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-16">
                {/* Side Directory */}
                <div className="hidden lg:block lg:col-span-3">
                    <div className="sticky top-32 space-y-4 border-l border-border-warm pl-6 text-sm">
                        <p className="font-mono text-[10px] text-text-secondary uppercase mb-6">Sections</p>
                        <a href="#scope" className="block text-text-secondary hover:text-accent-green transition-colors">1. Scope & Jurisdiction</a>
                        <a href="#compliance" className="block text-text-secondary hover:text-accent-green transition-colors">2. Policy Compliance</a>
                        <a href="#staging" className="block text-text-secondary hover:text-accent-green transition-colors">3. Data Staging Isolation</a>
                        <a href="#subject-rights" className="block text-text-secondary hover:text-accent-green transition-colors">4. Data Subject Rights</a>
                        <a href="#retention" className="block text-text-secondary hover:text-accent-green transition-colors">5. Retention & Disposal</a>
                        <a href="#cookies" className="block text-text-secondary hover:text-accent-green transition-colors">6. Cookies & Consent</a>
                        <a href="#contact" className="block text-text-secondary hover:text-accent-green transition-colors">7. Officer Contacts</a>
                    </div>
                </div>

                {/* Policy Body */}
                <div className="lg:col-span-9 animate-in stagger-1">
                    <div className="prose prose-lg max-w-none text-text-secondary leading-relaxed space-y-12">
                        
                        <section id="scope" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">1. Scope & Jurisdiction</h2>
                            <p className="mb-4">
                                Nerdion Systems operates as a technology contractor and data processor for international development agencies, intergovernmental bodies, and national ministries. This Privacy Policy governs all public web services operated directly by Nerdion Systems, as well as the database staging structures managed under strict client instructions.
                            </p>
                            <p>
                                Because our operations process indicators and registers across regional borders (including sub-Saharan Africa, the United Kingdom, and North America), our data handling procedures are adapted to meet localized sovereign statutory mandates, regional intergovernmental guidelines, and international treaties.
                            </p>
                        </section>

                        <section id="compliance" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">2. Policy Compliance</h2>
                            <p className="mb-4">
                                Our data processing protocols align with and respect the following primary regulatory frameworks:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 mb-4">
                                <li><strong>African Union Data Policy Framework:</strong> Direct compliance with the principles of data sovereignty, interoperability, and lawful processing agreed under AU Executive Council standards.</li>
                                <li><strong>EU General Data Protection Regulation (GDPR):</strong> Standard principles of transparency, processing limitation, data minimization, and secure storage for all records.</li>
                                <li><strong>National Statutory Compliances:</strong> Adherence to local frameworks including the Ghana Data Protection Act (Act 843) and the UK Data Protection Act.</li>
                            </ul>
                        </section>

                        <section id="staging" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">3. Data Staging Isolation</h2>
                            <p className="mb-4">
                                Unlike commercial platforms that aggregate consumer behavior for advertising, Nerdion Systems enforces a strict <strong>Sovereign Isolation Policy</strong>. Staging databases configured for project pipelines (such as farmer value-chain registers, health financing indicators, and debt monitoring metrics) are staging-isolated:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Data is hosted on segregated virtual private servers with Role-Based Access Control (RBAC).</li>
                                <li>We do not sell, share, trade, or monetize any client staging registers under any circumstances.</li>
                                <li>Data processing is executed solely under written instruction from the contracting agency or ministry.</li>
                            </ul>
                        </section>

                        <section id="subject-rights" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">4. Data Subject Rights</h2>
                            <p className="mb-4">
                                For beneficiary feedback mechanisms and local program registers developed on behalf of NGOs, Nerdion Systems ensures that data subjects retain all recognized rights. This includes:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>The right to be informed about how their personal indicators are processed.</li>
                                <li>The right to access their specific records and request corrections.</li>
                                <li>The right to request erasure (&ldquo;the right to be forgotten&rdquo;) from staging platforms.</li>
                            </ul>
                            <p className="mt-4">
                                If you are a program participant seeking to exercise these rights, please contact the specific executing agency/NGO, or reach out to our office for redirection.
                            </p>
                        </section>

                        <section id="retention" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">5. Retention & Disposal</h2>
                            <p className="mb-4">
                                Data is retained only for the duration specified in the contractual agreement with the contracting organization. Upon project handover and completion of capacity transfer protocols, Nerdion Systems executes secure data wiping and decommissioning of staging sandbox servers.
                            </p>
                            <p>
                                All backup registers and audit logs are deleted using standardized protocols, ensuring that no orphaned databases remain in our infrastructure post-handover.
                            </p>
                        </section>

                        <section id="cookies" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">6. Cookies &amp; Consent</h2>
                            <p className="mb-4">
                                This website sets only strictly necessary cookies by default. Optional categories (functional, analytics and marketing) stay off until you opt in through the cookie banner, and you can change or withdraw your choice at any time from &ldquo;Cookie Settings&rdquo; in the site footer.
                            </p>
                            <ul className="list-disc pl-6 space-y-2 mb-4">
                                <li><strong className="text-text-primary">nerdion_consent</strong> &mdash; strictly necessary. Records your cookie choices and when you made them. First-party, kept for 180 days.</li>
                                <li><strong className="text-text-primary">nerdion:splash</strong> &mdash; strictly necessary, session storage (not a cookie). Remembers that you have seen the welcome animation in this browser tab and is cleared when the tab closes.</li>
                            </ul>
                            <p>
                                We will list any functional, analytics or marketing cookies here, with their provider and lifetime, before we introduce them. We ask for consent again roughly every six months, or sooner if these categories change.
                            </p>
                        </section>

                        <section id="contact" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">7. Officer Contacts</h2>
                            <p className="mb-4">
                                If you have any inquiries regarding data protection policies or wish to report a perceived data discrepancy, please contact our Data Protection Officer:
                            </p>
                            <div className="p-6 bg-white border border-border-warm text-xs font-mono space-y-1.5 w-fit rounded-xl">
                                <p className="font-semibold text-text-primary">Data Protection Officer (DPO)</p>
                                <p>Nerdion Systems Limited</p>
                                <p>Email: dpo@nerdionsystems.com</p>
                                <p>HQ: Airport Residential Area, Accra, Ghana</p>
                            </div>
                        </section>

                    </div>
                </div>
            </section>

            {/* Back Button */}
            <section className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-24">
                <Link href="/" className="inline-flex items-center gap-3 text-text-secondary hover:text-accent-green font-mono text-xs uppercase transition-colors group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
                </Link>
            </section>
        </div>
    );
}
