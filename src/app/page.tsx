import Link from "next/link";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { HeroPipeline } from "@/components/brand/HeroPipeline";
import { HowWeWork } from "@/components/how-we-work/HowWeWork";
import { PracticeHub } from "@/components/practice/PracticeHub";
import { PROJECTS } from "@/lib/work";
import { ScreenStack } from "@/components/work/ScreenStack";
import { ClientLogo } from "@/components/work/ClientLogo";
import type { CSSProperties } from "react";
import {
  ArrowRight,
  ShieldCheck,
  LineChart,
  LayoutDashboard,
  History,
  Layers,
} from "lucide-react";
import { GlassmorphicIcon } from "@/components/GlassmorphicIcon";

export default function Home() {
  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 md:py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="animate-in stagger-1 min-w-0">
            <h1 className="font-display text-[2rem] sm:text-4xl md:text-5xl lg:text-[clamp(3rem,5.4vw,5.5rem)] leading-[1.1] lg:leading-[1.02] text-text-primary mb-5 md:mb-6 lg:mb-8 tracking-tight break-words">
              Technology built for African development.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-text-secondary mb-8 lg:mb-10 leading-relaxed">
              Nerdion Systems turns fragmented administrative, program, geospatial, and economic datasets into interoperable decision-support systems that support planning, implementation tracking, and evaluation.
            </p>

            <div className="flex flex-row gap-3 sm:gap-4 mb-10 lg:mb-16">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-8 py-3 sm:py-4 bg-[#146EF5] text-white text-[12px] sm:text-[15px] font-medium rounded-sm hover:bg-[#0B5AD9] transition-all shadow-sm whitespace-nowrap"
              >
                WORK WITH US <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-5 sm:px-8 py-3 sm:py-4 border border-[#146EF5] text-[#146EF5] text-[12px] sm:text-[15px] font-medium rounded-sm hover:bg-[#146EF5]/5 transition-all whitespace-nowrap"
              >
                OUR SERVICES
              </Link>
            </div>

          </div>
          {/* Hero illustration: the data pipeline, from raw sources to decisions */}
          <div className="animate-in stagger-2 min-w-0">
            <HeroPipeline />
          </div>
        </div>
      </section>

      {/* Institutional partners */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-20 lg:pb-28">
        <h2 className="font-display text-2xl lg:text-4xl text-text-primary mb-6 lg:mb-8">
          Trusted by the institutions shaping Africa&rsquo;s future.
        </h2>
        <PartnerMarquee />
      </section>

      {/* Practice areas: interactive hub */}
      <PracticeHub />

      {/* Delivery Model Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24 lg:py-32 border-t border-border-warm animate-in">
        <div className="mb-20">
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-text-primary mb-6">
            Data and systems as delivery infrastructure
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl leading-relaxed">
            Our delivery model treats data systems as critical administrative infrastructure, supporting programme tracking, governmental operational needs, and traceable donor reporting.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Governed Data Foundation",
              icon: ShieldCheck,
              bullets: [
                "Automated ingestion pipelines & validation logic",
                "Strict access controls & data classification schemas",
                "Lawful processing pathways agreed with clients"
              ]
            },
            {
              title: "Decision-Ready Analytics",
              icon: LineChart,
              bullets: [
                "Consistent core metrics and historical trend analysis",
                "Interactive scenario-modeling and projection tools",
                "Analytics explicitly tied to key project decisions"
              ]
            },
            {
              title: "Workflow-Integrated Tooling",
              icon: LayoutDashboard,
              bullets: [
                "Dynamic dashboards and automated reporting packs",
                "Low-bandwidth notifications and SMS alert systems",
                "Custom tools built around actual operational workflows"
              ]
            },
            {
              title: "Auditability & Traceability",
              icon: History,
              bullets: [
                "Complete data lineage mapping and source registers",
                "Version-controlled codebases & reproducible datasets",
                "Fully traceable assumptions and parameters throughout"
              ]
            },
            {
              title: "Capacity Transfer & Evolution",
              icon: Layers,
              bullets: [
                "Comprehensive technical documentation and training",
                "Transition frameworks and handover support plans",
                "Systems built to operate beyond single project cycles"
              ]
            }
          ].map((pillar, idx) => (
            <div key={idx} className="bg-white border border-border-warm p-10 hover:border-accent-green hover:shadow-sm transition-all group flex flex-col justify-between rounded-2xl" style={{ animationDelay: `${0.1 * idx}s` }}>
              <div>
                <GlassmorphicIcon icon={pillar.icon} size="md" className="mb-8" />
                <h3 className="font-display text-2xl text-text-primary mb-6">{pillar.title}</h3>
                <ul className="space-y-4">
                  {pillar.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-3 text-sm text-text-secondary leading-relaxed items-start">
                      <div className="w-1.5 h-1.5 bg-accent-green rounded-full mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work: three stacked phases */}
      <HowWeWork />

      {/* Featured work */}
      <section className="border-t border-border-warm py-24 lg:py-32 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6 mb-14 lg:mb-20">
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-[-0.03em] leading-[0.95] text-text-primary">
              Selected work
            </h2>
            <Link href="/our-work" className="wk-btn self-start sm:self-auto">
              All projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <Link
                key={p.slug}
                href={`/case-study/${p.slug}`}
                className="fw-card group"
                style={{ "--acc": p.accent, "--acc2": p.accent2 } as CSSProperties}
                data-fx="off"
              >
                <ScreenStack project={p} />
                <div className="p-7 pt-2">
                  <ClientLogo project={p} className="h-9 mb-5" />
                  <h3 className="font-display text-2xl tracking-tight text-text-primary mb-2">{p.product}</h3>
                  <p className="text-sm text-text-secondary flex items-center justify-between">
                    {p.client} · {p.sector}
                    <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-hover/50 border-t border-accent-green py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center animate-in">
          <h2 className="font-display text-3xl md:text-5xl lg:text-7xl text-text-primary mb-8 max-w-4xl mx-auto leading-tight">
            Ready to make your data work for the world?
          </h2>
          <p className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
            Let&apos;s discuss how we can help your organization turn evidence into impact with precision and clarity.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-accent-green text-white rounded-sm hover:bg-accent-green/90 transition-all shadow-md group"
            >
              Start a Conversation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 px-10 py-5 border-2 border-accent-green text-accent-green rounded-sm hover:bg-white transition-all shadow-sm"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
