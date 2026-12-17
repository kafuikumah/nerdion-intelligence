/*
 * Cookie consent state, shared by the banner and anything that wants to load
 * a non-essential script. Stored in one first-party cookie so the choice is
 * readable server-side too if ever needed.
 *
 * Bump CONSENT_VERSION when the categories or the policy change materially:
 * everyone is asked again.
 */

export const CONSENT_COOKIE = "nerdion_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_DAYS = 180; // re-ask about every six months
export const CONSENT_EVENT = "nerdion:consent";
export const OPEN_PREFS_EVENT = "nerdion:consent-open";

export type ConsentCategory = "analytics" | "functional" | "marketing";

export interface Consent {
    v: number;
    necessary: true;
    analytics: boolean;
    functional: boolean;
    marketing: boolean;
    /** ISO time of the decision, kept as a record of consent. */
    at: string;
}

export const CATEGORIES: { id: ConsentCategory | "necessary"; title: string; text: string }[] = [
    { id: "necessary", title: "Strictly necessary", text: "Security, load balancing and remembering this choice. Always on." },
    { id: "functional", title: "Functional", text: "Embedded maps, video and other third-party content." },
    { id: "analytics", title: "Analytics", text: "Anonymous, aggregated measurement of how pages are used." },
    { id: "marketing", title: "Marketing", text: "Measuring the reach of our campaigns on other sites." },
];

export function readConsent(): Consent | null {
    if (typeof document === "undefined") return null;
    const raw = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
    if (!raw) return null;
    try {
        const parsed = JSON.parse(decodeURIComponent(raw.slice(CONSENT_COOKIE.length + 1)));
        if (!parsed || parsed.v !== CONSENT_VERSION) return null;
        return {
            v: CONSENT_VERSION,
            necessary: true,
            analytics: parsed.analytics === true,
            functional: parsed.functional === true,
            marketing: parsed.marketing === true,
            at: typeof parsed.at === "string" ? parsed.at : "",
        };
    } catch {
        return null;
    }
}

export function writeConsent(choice: Pick<Consent, ConsentCategory>): Consent {
    const consent: Consent = { v: CONSENT_VERSION, necessary: true, ...choice, at: new Date().toISOString() };
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie =
        `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(consent))}` +
        `; Max-Age=${CONSENT_MAX_AGE_DAYS * 86400}; Path=/; SameSite=Lax${secure}`;
    window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: consent }));
    return consent;
}

export function hasConsent(category: ConsentCategory): boolean {
    return readConsent()?.[category] === true;
}

/** Re-open the preferences panel (e.g. from a "Cookie settings" link). */
export function openConsentPreferences() {
    window.dispatchEvent(new Event(OPEN_PREFS_EVENT));
}
