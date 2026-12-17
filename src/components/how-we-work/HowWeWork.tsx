import type { CSSProperties, ComponentType } from "react";
import { StackScroll } from "./StackScroll";
import {
    SceneDiscover,
    SceneEngineer,
    SceneIntegrate,
    SceneSpecialists,
    ScenePartners,
    SceneGovernance,
    SceneMonitor,
    SceneIterate,
    SceneCapacity,
} from "./scenes";

type Card = { title: string; text: string; Scene: ComponentType };
type Phase = { n: string; name: string; title: string; text: string; cards: Card[] };

const PHASES: Phase[] = [
    {
        n: "01",
        name: "Build",
        title: "We design and engineer the system.",
        text: "Discovery, co-design and engineering, delivered in short, reviewable cycles against your real data and workflows.",
        cards: [
            {
                title: "Discover and co-design",
                text: "We map your data landscape, workflows and indicators with your team, and agree the architecture before any code is written.",
                Scene: SceneDiscover,
            },
            {
                title: "Engineer the platform",
                text: "Data, services and interface are built in layers, tested against real datasets and reviewed with you every sprint.",
                Scene: SceneEngineer,
            },
            {
                title: "Integrate and deploy",
                text: "We connect to the systems you already run, migrate data safely and take the platform live with your users.",
                Scene: SceneIntegrate,
            },
        ],
    },
    {
        n: "02",
        name: "Convene",
        title: "We bring the right expertise to the table.",
        text: "Our in-house specialists work alongside institutional partners, so every system is grounded in policy, sector knowledge and local context.",
        cards: [
            {
                title: "In-house specialists",
                text: "Data scientists, engineers, economists and designers on one team, so analysis and delivery never drift apart.",
                Scene: SceneSpecialists,
            },
            {
                title: "Institutional partners",
                text: "We draw on partners across government, multilaterals, research and civil society for sector depth and local reach.",
                Scene: ScenePartners,
            },
            {
                title: "Governance and assurance",
                text: "Data protection, the AU Data Policy Framework and full audit trails are built in from the start, not added later.",
                Scene: SceneGovernance,
            },
        ],
    },
    {
        n: "03",
        name: "Sustain",
        title: "We stay, iterate and hand over.",
        text: "Monitoring, support and continuous improvement after go-live, with training that leaves your team in control.",
        cards: [
            {
                title: "Monitor and support",
                text: "Uptime, data quality and usage are watched continuously, with support on hand when something needs attention.",
                Scene: SceneMonitor,
            },
            {
                title: "Iterate with users",
                text: "Feedback from real users drives a steady cadence of improvements, released safely and measured for impact.",
                Scene: SceneIterate,
            },
            {
                title: "Build local capacity",
                text: "Training, documentation and a structured handover, so your own staff can run, extend and own the system.",
                Scene: SceneCapacity,
            },
        ],
    },
];

/*
 * How We Work: three phases as stacked panels. On large screens each panel
 * sticks under the nav and the next one slides up over it, while the one
 * beneath recedes. On smaller screens they simply follow each other.
 */
export function HowWeWork({ title = "How we work" }: { title?: string } = {}) {
    return (
        <section className="hw bg-dark-bg text-white py-24 lg:py-32" aria-labelledby="hw-title">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 mb-14 lg:mb-20 items-end">
                    <h2 id="hw-title" className="lg:col-span-6 font-display text-4xl md:text-5xl lg:text-6xl tracking-tight">
                        {title}
                    </h2>
                    <p className="lg:col-span-5 lg:col-start-8 text-base lg:text-lg text-gray-400 leading-relaxed">
                        Institutional systems need more than a build team. Every engagement runs through three phases, with one
                        accountable team from first workshop to handover.
                    </p>
                </div>

                <StackScroll>
                    {PHASES.map((p, i) => (
                        <article
                            key={p.n}
                            className="hw-panel"
                            style={{ "--k": i, zIndex: i + 1 } as CSSProperties}
                            aria-labelledby={`hw-phase-${p.n}`}
                        >
                            <div className="hw-sheet">
                                <header className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-12 mb-8 lg:mb-10">
                                    <div className="flex items-start gap-5 lg:gap-8 lg:max-w-[46%]">
                                        <span className="hw-num" aria-hidden>{p.n}</span>
                                        <div>
                                            <h3 id={`hw-phase-${p.n}`} className="font-display text-3xl lg:text-[2.6rem] leading-[1.05] tracking-tight text-text-primary">
                                                {p.name}
                                            </h3>
                                            <p className="mt-2 text-lg lg:text-xl text-text-primary/80">{p.title}</p>
                                        </div>
                                    </div>
                                    <div className="lg:max-w-[40%] flex flex-col gap-5">
                                        <ol className="hw-steps" aria-label="Phases">
                                            {PHASES.map((q) => (
                                                <li key={q.n} aria-current={q.n === p.n ? "step" : undefined}>
                                                    <span>{q.n}</span> {q.name}
                                                </li>
                                            ))}
                                        </ol>
                                        <p className="text-sm lg:text-base text-text-secondary leading-relaxed">{p.text}</p>
                                    </div>
                                </header>
                                <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
                                    {p.cards.map(({ title, text, Scene }, j) => (
                                        <div key={title} className="hw-card" style={{ "--j": j } as CSSProperties}>
                                            <div className="hw-ill">
                                                <Scene />
                                            </div>
                                            <h4 className="font-display text-xl lg:text-[1.4rem] tracking-tight text-text-primary mt-5 mb-2">{title}</h4>
                                            <p className="text-sm text-text-secondary leading-relaxed">{text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </StackScroll>
            </div>
        </section>
    );
}
