import type { Metadata, Viewport } from "next";
import { Zalando_Sans } from "next/font/google";
import "./globals.css";

import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { IsoDefs } from "@/components/brand/iso";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SplashScreen, SPLASH_BOOT_SCRIPT } from "@/components/brand/SplashScreen";
import { ButtonFX } from "@/components/brand/ButtonFX";
import { CookieConsent } from "@/components/consent/CookieConsent";

// One variable font file for the whole site (replaces Playfair, DM Sans and Geist).
const zalando = Zalando_Sans({
    variable: "--font-zalando",
    subsets: ["latin"],
    display: "swap",
    fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
    adjustFontFallback: false,
});

export const metadata: Metadata = {
    metadataBase: new URL("https://nerdionsystems.com"),
    title: { default: "Nerdion Systems — Intelligence for Global Impact", template: "%s — Nerdion Systems" },
    description:
        "Nerdion Systems builds decision-support tools, monitoring platforms, and data systems for international development organizations. Based in Accra and Manchester.",
    referrer: "strict-origin-when-cross-origin",
    formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
    themeColor: "#146EF5",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={zalando.variable} suppressHydrationWarning>
            <head>
                {/* Runs before paint: skips the splash for returning visitors in this tab and for reduced motion. */}
                <script dangerouslySetInnerHTML={{ __html: SPLASH_BOOT_SCRIPT }} />
            </head>
            <body className="antialiased font-body font-light overflow-x-hidden">
                <SplashScreen />
                <ScrollProgress />
                <Navigation />
                <IsoDefs />
                <main id="main" className="min-h-screen">
                    {children}
                </main>
                <Footer />
                <CookieConsent />
                <ButtonFX />
            </body>
        </html>
    );
}
