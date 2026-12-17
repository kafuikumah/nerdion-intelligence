import { PageHero } from "@/components/brand/PageHero";
import { SceneIntegrate } from "@/components/how-we-work/scenes";
import { Globe, Code } from "lucide-react";
import { GlassmorphicIcon } from "@/components/GlassmorphicIcon";
import { HowWeWork } from "@/components/how-we-work/HowWeWork";
import { PhaseTimeline } from "@/components/how-we-work/PhaseTimeline";


export default function HowWeWorkPage() {
    return (
        <div className="bg-background min-h-screen pb-24 lg:pb-32 overflow-x-clip">
            
            <PageHero
                crumbs={[{ label: "How We Work" }]}
                title={<>Bridging software engineering & development.</>}
                lead="We transform fragmented data into interoperable systems for planning, tracking, and evaluation."
                scene={<SceneIntegrate />}
            >
                <p className="font-display text-xl lg:text-2xl text-text-primary/80">A small team. Serious engineering.</p>
            </PageHero>

            {/* Value Proposition */}
            <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
                <div className="text-center mb-16 lg:mb-24 animate-in">
                    <h2 className="font-display text-4xl lg:text-5xl text-text-primary tracking-tight">One Unified Delivery Model</h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    <div className="space-y-8 animate-in stagger-1">
                        <div className="p-8 bg-white/5 border border-border-warm rounded-2xl hover:border-accent-green transition-colors">
                            <h3 className="font-display text-2xl text-text-primary mb-6 flex items-center gap-4">
                                <GlassmorphicIcon icon={Code} size="sm" /> The Engineering Core
                            </h3>
                            <ul className="space-y-4 font-mono text-sm text-text-secondary">
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent-green rounded-full"></div> Software Engineers</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent-green rounded-full"></div> UI/UX Designers</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent-green rounded-full"></div> Data Analysts & Scientists</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent-green rounded-full"></div> Cloud System Engineers</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="space-y-8 animate-in stagger-2">
                        <div className="p-8 bg-[#146EF5]/10 border border-[#146EF5]/30 rounded-2xl hover:border-[#146EF5] transition-colors">
                            <h3 className="font-display text-2xl text-text-primary mb-6 flex items-center gap-4">
                                <GlassmorphicIcon icon={Globe} size="sm" /> Sector Data Experts
                            </h3>
                            <ul className="space-y-4 font-mono text-sm text-text-secondary">
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-[#146EF5] rounded-full"></div> Health Financing & Intelligence</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-[#146EF5] rounded-full"></div> Development Finance Analytics</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-[#146EF5] rounded-full"></div> Agricultural Value Chains</li>
                                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-[#146EF5] rounded-full"></div> Sustainability & Climate Finance</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Three phases */}
            <HowWeWork title="Three phases, one accountable team" />

            {/* Six delivery steps */}
            <section className="bg-[#05070D] text-white py-24 lg:py-32 border-t border-white/5">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                    <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 mb-14 lg:mb-20 items-end animate-in">
                        <h2 className="lg:col-span-6 font-display text-4xl lg:text-5xl tracking-tight">Six steps, delivered in the open</h2>
                        <p className="lg:col-span-5 lg:col-start-8 text-white/60 text-lg leading-relaxed">
                            A structured, iterative methodology designed to validate assumptions early, align with complex governance models, and deploy systems that operate beyond a single project cycle.
                        </p>
                    </div>
                    <PhaseTimeline />
                </div>
            </section>
        </div>
    );
}
