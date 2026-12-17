"use client";

import { useState, type CSSProperties } from "react";
import { Search, Users, Layers, Code, Globe, GitBranch } from "lucide-react";

const PHASES = [
    { title: "Discovery", Icon: Search, text: "Context analysis, stakeholder interviews, data landscape assessment, problem definition." },
    { title: "Co-Design", Icon: Users, text: "Collaborative definition of architecture, indicator framework, reporting requirements, and governance model." },
    { title: "Prototype", Icon: Layers, text: "Rapid working prototype validated against real workflows and data before full development." },
    { title: "Build", Icon: Code, text: "Structured engineering with iterative review cycles, QA, and client feedback loops throughout." },
    { title: "Deploy", Icon: Globe, text: "Production deployment, data migration, integration testing, user acceptance, go-live support." },
    { title: "Iterate", Icon: GitBranch, text: "Post-launch monitoring, performance review, user feedback incorporation, improvement cycles." },
];

/** The six delivery steps as a selector: pick a step, read what happens in it. */
export function PhaseTimeline() {
    const [a, setA] = useState(0);
    const P = PHASES[a];
    return (
        <div className="pt" style={{ "--a": a, "--n": PHASES.length } as CSSProperties}>
            <div className="pt-track" role="tablist" aria-label="Delivery steps">
                <span className="pt-line" aria-hidden />
                {PHASES.map((p, i) => (
                    <button
                        key={p.title}
                        role="tab"
                        id={`pt-tab-${i}`}
                        aria-selected={a === i}
                        aria-controls="pt-panel"
                        className={`pt-step${a === i ? " is-on" : ""}${i < a ? " is-done" : ""}`}
                        onClick={() => setA(i)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setA(i)}
                        data-fx="off"
                    >
                        <span className="pt-dot">
                            <p.Icon className="w-5 h-5" strokeWidth={1.7} />
                        </span>
                        <span className="pt-num">0{i + 1}</span>
                        <span className="pt-name">{p.title}</span>
                    </button>
                ))}
            </div>
            <div id="pt-panel" role="tabpanel" aria-labelledby={`pt-tab-${a}`} className="pt-panel" key={a}>
                <span className="pt-big" aria-hidden>0{a + 1}</span>
                <div>
                    <h3 className="font-display text-3xl lg:text-4xl tracking-tight mb-3">{P.title}</h3>
                    <p className="text-white/65 text-lg leading-relaxed max-w-2xl">{P.text}</p>
                </div>
            </div>
        </div>
    );
}
