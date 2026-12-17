/*
 * Portfolio. Facts, figures and features are taken from the live platforms;
 * screenshots in /public/work were captured from them.
 */

export type Screen = { src: string; alt: string; caption: string };
export type Feature = { title: string; text: string };
export type Project = {
    slug: string;
    client: string;
    clientShort: string;
    logo?: { src: string; w: number; h: number };
    product: string;
    title: string;
    tagline: string;
    sector: string;
    url: string;
    accent: string;
    accent2: string;
    ink: string;
    dark: boolean;
    stats: { value: string; label: string }[];
    brief: string[];
    features: Feature[];
    practices: string[];
    screens: Screen[];
};

export const PROJECTS: Project[] = [
    {
        slug: "admm",
        client: "African Union Commission",
        clientShort: "AUC",
        logo: { src: "/logos/african_union_logo.png", w: 1159, h: 561 },
        product: "African Debt Monitoring Mechanism",
        title: "One continent. One debt picture.",
        tagline:
            "The continental platform that brings together, harmonises and publishes public debt data for all 55 AU Member States, so Africa can govern its debt on its own evidence.",
        sector: "Public finance",
        url: "https://admm-v4.vercel.app/",
        accent: "#1E5B34",
        accent2: "#B3A369",
        ink: "#0E1A12",
        dark: true,
        stats: [
            { value: "55", label: "AU Member States covered" },
            { value: "5", label: "Tools on one platform" },
            { value: "4", label: "Debt ratio map layers" },
            { value: "2015→", label: "World Bank IDS series" },
        ],
        brief: [
            "The ADMM is a continental reference platform established by the AU Commission (ETTIM) under Executive Council Decision EX.CL/Dec.1147(XL). Its job: give ministers, analysts and markets one harmonised, African-owned view of public debt.",
            "That meant one definition for every indicator across 55 states, a validation workflow the AU controls, and a public face credible enough to anchor negotiations at the G20, the IMF and the World Bank.",
        ],
        features: [
            { title: "Debt dashboards", text: "External debt, ratios, debt service and creditors from World Bank IDS, 2015 to today, filterable by region and year." },
            { title: "One continental map", text: "Every Member State on one map, switchable between external debt / GNI, PV of debt / GNI, debt service / exports and an indicative DSF screen." },
            { title: "Country profiles", text: "A debt profile for each state, reachable from the map or by search." },
            { title: "Data portal", text: "Open downloads of the harmonised series for researchers, journalists and the public." },
            { title: "Early warning", text: "Risk signals that flag states crossing debt thresholds before they become crises." },
            { title: "Submit, validate, publish", text: "Debt offices submit, the AU validates, the world reads, with signed-in access for country teams." },
        ],
        practices: ["Data Engineering & Analytics", "Product Engineering & Design", "Machine Learning & AI"],
        screens: [
            { src: "/work/admm-home.webp", alt: "ADMM home page: One continent. One debt picture.", caption: "A public front door with the mandate up front." },
            { src: "/work/admm-dash.webp", alt: "ADMM dashboards: the continent at a glance", caption: "Dashboards: the continent at a glance, filterable by region and year." },
            { src: "/work/admm-map.webp", alt: "ADMM choropleth map of external debt to GNI", caption: "Every Member State, one map, four ratio layers." },
        ],
    },
    {
        slug: "health-financing-dashboard",
        client: "African Renaissance Trust",
        clientShort: "ART",
        logo: { src: "/logos/african_renaissance_logo.png", w: 1261, h: 378 },
        product: "Health Financing Insights Africa",
        title: "Drumming Africa towards transformational development.",
        tagline:
            "An interactive platform that maps how every AU Member State funds health, benchmarks it against continental pledges, and turns 300+ data points into stories policymakers can act on.",
        sector: "Health financing",
        url: "https://dashboard.the-african-renaissance.org/",
        accent: "#E8541E",
        accent2: "#8E1B3A",
        ink: "#1B1020",
        dark: true,
        stats: [
            { value: "55", label: "AU Member States tracked" },
            { value: "27", label: "Core primary indicators" },
            { value: "4", label: "Standardised categories" },
            { value: "300+", label: "Data points from WHO, IMF and more" },
        ],
        brief: [
            "Africa's health future depends on how it pays for health. The African Renaissance Trust needed one place where governments, partners and citizens could see domestic health financing across the continent, measured the same way everywhere.",
            "The platform had to hold up to scrutiny against the Abuja 15% pledge, the ALM Declaration and Agenda 2063, and still be inviting enough for a non-specialist to explore.",
        ],
        features: [
            { title: "Interactive continental map", text: "Every Member State, coloured by any indicator layer, with full support for small island states." },
            { title: "Indicator explorer", text: "27 indicators in four categories, each with a definition, a benchmark and a computed African average." },
            { title: "Comparison engine", text: "Key financing metrics for several countries side by side." },
            { title: "Benchmarking engine", text: "A country's performance measured against the peer group it chooses." },
            { title: "Country profiles", text: "Score sheets, budget utilisation and fiscal indicators for each state, filterable by region, REC and income level." },
            { title: "Exemplars and deep dives", text: "A library of peer-reviewed case studies on Africa's health financing innovations." },
        ],
        practices: ["Data Engineering & Analytics", "Product Engineering & Design", "Strategy & Advisory"],
        screens: [
            { src: "/work/art-home.webp", alt: "Health Financing Insights Africa home page", caption: "An editorial front door rooted in African identity." },
            { src: "/work/art-map.webp", alt: "Health Financing Insights map view with country list", caption: "Map view: search, filter by region or REC, colour by indicator." },
            { src: "/work/art-profiles.webp", alt: "Country profiles grid", caption: "Country profiles for all 55 AU Member States." },
        ],
    },
    {
        slug: "bi-africa",
        client: "BI Africa",
        clientShort: "BI Africa",
        product: "BI Africa Opportunity Command",
        title: "Africa, read as opportunity.",
        tagline:
            "Country, sector and business-level opportunity intelligence for African markets: an isometric command map where every column is a market and its height is the opportunity.",
        sector: "Market intelligence",
        url: "https://b-i-africa.vercel.app/",
        accent: "#FF7A2F",
        accent2: "#38E1FF",
        ink: "#04070D",
        dark: true,
        stats: [
            { value: "54", label: "Markets assessed" },
            { value: "17", label: "Sectors" },
            { value: "50", label: "Business types" },
            { value: "$1.36tn", label: "Tracked market" },
        ],
        brief: [
            "Investors and operators looking at Africa face 54 markets, thin data and noisy signals. BI Africa needed to make the continent legible at a glance, then let users drill from a country to a sector to a specific, fundable gap.",
            "We designed it as a command centre: a 3D terrain of opportunity you can rotate, filter and interrogate, with the analysis one click away.",
        ],
        features: [
            { title: "Isometric command map", text: "Every market extruded by its opportunity index, viewable in 3D, flat or orbit modes." },
            { title: "Four signal layers", text: "Switch between opportunity index, economic trust, democratic strength and data coverage." },
            { title: "Country rankings", text: "All 54 states ranked, with economic trust plotted against democratic strength and sized by GDP." },
            { title: "Lead opportunities", text: "The top gap in each market with market size, gap score and indicative capex." },
            { title: "Six analytics lenses", text: "Matrix, market map, network, wheel, linkage and skyline views on every country profile." },
            { title: "Missions and ranks", text: "Guided missions with XP and ranks that teach new users how to read the platform." },
        ],
        practices: ["Product Engineering & Design", "Data Engineering & Analytics", "Machine Learning & AI"],
        screens: [
            { src: "/work/bia-home.webp", alt: "BI Africa command map: isometric 3D map of Africa", caption: "Every column is a market. Height is its opportunity index." },
            { src: "/work/bia-rank.webp", alt: "BI Africa country rankings with bubble chart", caption: "Rankings: economic trust against democratic strength." },
        ],
    },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
