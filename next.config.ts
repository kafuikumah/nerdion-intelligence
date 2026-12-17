import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/*
 * Content Security Policy.
 * - Everything is self-hosted (next/font serves Zalando Sans from our origin),
 *   so the default is 'self' only.
 * - 'unsafe-inline' scripts are still needed for Next.js's inline RSC payload
 *   and the splash boot script on statically rendered pages. Moving to
 *   per-request nonces would force every page to render dynamically; revisit
 *   if the site ever handles user data in the browser.
 * - When a consented analytics or embed provider is added (gate it on
 *   readConsent() from src/lib/consent.ts), add its origin to
 *   script-src / connect-src / frame-src here.
 */
const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
    "media-src 'self'",
    "frame-src 'none'",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "manifest-src 'self'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
    { key: "Content-Security-Policy", value: csp },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=(), interest-cohort=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
    { key: "X-DNS-Prefetch-Control", value: "on" },
    { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

const nextConfig: NextConfig = {
    reactCompiler: true,
    poweredByHeader: false,
    productionBrowserSourceMaps: false,
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 60 * 60 * 24 * 30,
        dangerouslyAllowSVG: false,
    },
    experimental: {
        optimizePackageImports: ["lucide-react"],
        // Run Turbopack's PostCSS/Babel evaluation in worker threads rather
        // than child processes talking over loopback TCP, which some hosting
        // build sandboxes (e.g. Hostinger) block. Safe on Node 22.
        turbopackPluginRuntimeStrategy: "workerThreads",
    },
    // Retired case studies: send old links and search results to the portfolio.
    async redirects() {
        return [
            "early-warning-system",
            "education-tracking",
            "beneficiary-feedback",
            "infrastructure-reporting",
            "portfolio-management",
            "regional-monitoring",
        ].map((slug) => ({ source: `/case-study/${slug}`, destination: "/our-work", permanent: true }));
    },
    async headers() {
        return [
            { source: "/:path*", headers: securityHeaders },
            {
                // long-lived caching for static brand imagery
                source: "/:file(.+\\.(?:png|jpg|jpeg|webp|avif|svg|ico))",
                headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
            },
        ];
    },
};

export default nextConfig;
