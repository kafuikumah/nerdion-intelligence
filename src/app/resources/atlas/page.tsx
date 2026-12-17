import Link from "next/link";
import { PageHero } from "@/components/brand/PageHero";
import { SceneMonitor } from "@/components/how-we-work/scenes";
import { ArrowLeft } from "lucide-react";

export default function Atlas() {
    return (
        <div className="bg-background pb-24 lg:pb-32">
            <PageHero
                crumbs={[{ label: "Resources" }, { label: "ATLAS by Nerdion" }]}
                title="ATLAS by Nerdion"
                scene={<SceneMonitor />}
            >
                <span className="pgh-badge">ADVANCED TRANSPARENCY, LEARNING & ACCOUNTABILITY SYSTEM</span>
            </PageHero>

            <section className="max-w-[1440px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-16">
                <div className="hidden lg:block lg:col-span-3">
                    <div className="sticky top-32 space-y-4 border-l border-border-warm pl-6 text-sm">
                        <p className="font-mono text-[10px] text-text-secondary uppercase mb-6">Overview</p>
                        <a href="#about" className="block text-text-secondary hover:text-accent-green transition-colors">1. What is ATLAS?</a>
                        <a href="#features" className="block text-text-secondary hover:text-accent-green transition-colors">2. Platform Architecture</a>
                    </div>
                </div>

                <div className="lg:col-span-9 animate-in stagger-1">
                    <div className="prose prose-lg max-w-none text-text-secondary leading-relaxed space-y-12">
                        <section id="about" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">1. What is ATLAS?</h2>
                            <p className="mb-4">
                                ATLAS (Advanced Transparency, Learning & Accountability System) is our flagship Monitoring & Evaluation (M&E) platform. Designed specifically for complex, multi-country developmental frameworks, ATLAS replaces fragmented spreadsheets with an interoperable, real-time tracking registry.
                            </p>
                        </section>
                        <section id="features" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">2. Platform Architecture</h2>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Real-time Theory of Change mapping</li>
                                <li>Automated compliance & donor reporting packs</li>
                                <li>Interoperable data pipeline integrations</li>
                                <li>Strict Sovereign Staging Isolation</li>
                            </ul>
                        </section>
                    </div>
                </div>
            </section>
            
            <section className="max-w-[1440px] mx-auto px-6 lg:px-12 mt-24">
                <Link href="/" className="inline-flex items-center gap-3 text-text-secondary hover:text-accent-green font-mono text-xs uppercase transition-colors group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
                </Link>
            </section>
        </div>
    );
}
