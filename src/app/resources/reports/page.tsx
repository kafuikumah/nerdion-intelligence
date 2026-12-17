import Link from "next/link";
import { PageHero } from "@/components/brand/PageHero";
import { SceneLibrary } from "@/components/brand/heroScenes";
import { ArrowLeft } from "lucide-react";

export default function Reports() {
    return (
        <div className="bg-background pb-24 lg:pb-32">
            <PageHero
                crumbs={[{ label: "Resources" }, { label: "Reports" }]}
                title={<>Reports & Industry Findings</>}
                lead="COMING SOON"
                scene={<SceneLibrary />}
            />

            <section className="max-w-[1440px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-16">
                <div className="hidden lg:block lg:col-span-3">
                    <div className="sticky top-32 space-y-4 border-l border-border-warm pl-6 text-sm">
                        <p className="font-mono text-[10px] text-text-secondary uppercase mb-6">Directory</p>
                        <a href="#about" className="block text-text-secondary hover:text-accent-green transition-colors">1. The Knowledgebase</a>
                    </div>
                </div>

                <div className="lg:col-span-9 animate-in stagger-1">
                    <div className="prose prose-lg max-w-none text-text-secondary leading-relaxed space-y-12">
                        <section id="about" className="scroll-mt-24">
                            <h2 className="font-display text-2xl text-text-primary mb-4 border-b border-border-warm pb-3">1. The Knowledgebase</h2>
                            <p className="mb-4">
                                Our reports repository will feature deep-dive impact analyses, post-deployment technical assessments, and macroeconomic findings across our core practice areas (Health, Dev Finance, Agriculture, and Climate).
                            </p>
                            <p>
                                Stay tuned as we compile our field insights into accessible, high-value reports.
                            </p>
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
