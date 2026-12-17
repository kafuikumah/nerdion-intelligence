"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CONSENT_EVENT, readConsent, type ConsentCategory } from "@/lib/consent";

/*
 * Renders its children (e.g. a next/script analytics tag or an iframe embed)
 * only once the visitor has opted in to `category`, and only on the client.
 *
 *   <ConsentGate category="analytics">
 *     <Script src="https://…" strategy="afterInteractive" />
 *   </ConsentGate>
 *
 * Remember to allow the provider's origin in the CSP in next.config.ts.
 */
export function ConsentGate({
    category,
    children,
    fallback = null,
}: {
    category: ConsentCategory;
    children: ReactNode;
    fallback?: ReactNode;
}) {
    const [granted, setGranted] = useState(false);

    useEffect(() => {
        const sync = () => setGranted(readConsent()?.[category] === true);
        sync();
        window.addEventListener(CONSENT_EVENT, sync);
        return () => window.removeEventListener(CONSENT_EVENT, sync);
    }, [category]);

    return <>{granted ? children : fallback}</>;
}
