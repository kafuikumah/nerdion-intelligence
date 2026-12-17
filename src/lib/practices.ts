import {
    Code2,
    BrainCircuit,
    Database,
    Compass,
    Globe,
    Smartphone,
    PenTool,
    Server,
    Plug,
    ShieldCheck,
    TrendingUp,
    BellRing,
    ScanEye,
    FileText,
    Bot,
    Scale,
    Workflow,
    LayoutDashboard,
    MapPinned,
    BadgeCheck,
    Share2,
    Layers,
    Gauge,
    Route,
    ClipboardList,
    Search,
    ListChecks,
    GraduationCap,
    type LucideIcon,
} from "lucide-react";

export type Capability = { name: string; Icon: LucideIcon; text: string };
export type Practice = {
    n: string;
    id: string;
    title: string;
    short: string;
    summary: string;
    Icon: LucideIcon;
    capabilities: Capability[];
};

/*
 * The four practice areas, each with six capabilities. One source for the
 * home hub, the Services page and the footer.
 */
export const PRACTICES: Practice[] = [
    {
        n: "01",
        id: "product-engineering",
        title: "Product Engineering & Design",
        short: "Product",
        summary:
            "Production software across every layer of the stack, from research and interface design to APIs and cloud, built by one senior team from architecture to go-live.",
        Icon: Code2,
        capabilities: [
            { name: "Web platforms", Icon: Globe, text: "Full-stack web applications built for speed, accessibility and production-grade reliability." },
            { name: "Mobile apps", Icon: Smartphone, text: "Native and cross-platform apps for field teams, citizens and officials, designed to work offline." },
            { name: "UX & service design", Icon: PenTool, text: "Research-led design that turns policy and programme goals into clear, usable services." },
            { name: "Backend & cloud", Icon: Server, text: "APIs, service architectures and cloud infrastructure engineered to scale with demand." },
            { name: "Integrations", Icon: Plug, text: "Connections to the ministry, donor and partner systems you already run, so nothing is replaced for its own sake." },
            { name: "Security engineering", Icon: ShieldCheck, text: "Role-based access, encryption and audit trails designed in from the first sprint." },
        ],
    },
    {
        n: "02",
        id: "ml-ai",
        title: "Machine Learning & AI",
        short: "AI",
        summary:
            "Production ML systems that ship with monitoring and retraining, and with the outcomes they should move agreed before the first experiment runs.",
        Icon: BrainCircuit,
        capabilities: [
            { name: "Predictive analytics", Icon: TrendingUp, text: "Forecasts built from historical data that programme and finance teams can trust and act on." },
            { name: "Early warning", Icon: BellRing, text: "Risk signals that flag debt, health or climate stress before it becomes a crisis." },
            { name: "Computer vision", Icon: ScanEye, text: "Image and satellite analysis for detection, classification and change monitoring at scale." },
            { name: "Document AI", Icon: FileText, text: "Extraction and search across reports, budgets and declarations, in the languages they are written in." },
            { name: "AI agents", Icon: Bot, text: "Agents and automations for multi-step work, with a human in the loop where it matters." },
            { name: "Responsible AI", Icon: Scale, text: "Bias testing, explainability and governance so every model can be defended in public." },
        ],
    },
    {
        n: "03",
        id: "data-engineering",
        title: "Data Engineering & Analytics",
        short: "Data",
        summary:
            "Data platforms end to end: pipelines, warehouses, dashboards and open data portals, turning fragmented administrative and programme data into one trusted source.",
        Icon: Database,
        capabilities: [
            { name: "Data pipelines", Icon: Workflow, text: "Ingestion, validation and orchestration that keep every source flowing on schedule." },
            { name: "Warehousing", Icon: Layers, text: "Harmonised data models with one definition for every indicator, across every country." },
            { name: "Dashboards & BI", Icon: LayoutDashboard, text: "Decision dashboards that ministers, analysts and the public can each read at their level." },
            { name: "Geospatial", Icon: MapPinned, text: "Interactive maps and spatial analysis, from continental overviews to district detail." },
            { name: "Data quality", Icon: BadgeCheck, text: "Automated checks, lineage and validation cycles so every figure can be traced to its source." },
            { name: "Open data portals", Icon: Share2, text: "Publication and download tools that make public data genuinely usable." },
        ],
    },
    {
        n: "04",
        id: "strategy",
        title: "Strategy & Advisory",
        short: "Strategy",
        summary:
            "Builder-first advice from the engineers who ship our systems, for institutions planning digital investment, AI adoption or a new data mandate.",
        Icon: Compass,
        capabilities: [
            { name: "AI readiness", Icon: Gauge, text: "A structured look at your data, infrastructure and team to find where AI will pay off." },
            { name: "Digital strategy", Icon: Route, text: "Roadmaps that sequence investment, skills and systems over realistic timelines." },
            { name: "Feasibility studies", Icon: ClipboardList, text: "Technical assessments that test an idea before capital is committed." },
            { name: "Due diligence", Icon: Search, text: "Independent reviews of codebases, platforms and vendors for funders and acquirers." },
            { name: "Indicator frameworks", Icon: ListChecks, text: "Results frameworks and indicator definitions that a system can actually measure." },
            { name: "Capacity building", Icon: GraduationCap, text: "Training and embedded support so your own team can lead the work." },
        ],
    },
];
