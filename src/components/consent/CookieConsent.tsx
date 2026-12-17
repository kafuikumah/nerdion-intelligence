"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    CATEGORIES,
    OPEN_PREFS_EVENT,
    readConsent,
    writeConsent,
    type ConsentCategory,
} from "@/lib/consent";
import { NerdionMark } from "@/components/brand/NerdionLogo";
import { isSplashDone, SPLASH_DONE_EVENT } from "@/components/brand/SplashScreen";

type Choice = Record<ConsentCategory, boolean>;
const NONE: Choice = { analytics: false, functional: false, marketing: false };
const ALL: Choice = { analytics: true, functional: true, marketing: true };

/*
 * GDPR / ePrivacy-style banner: nothing non-essential runs until the visitor
 * opts in; "Reject" is as prominent as "Accept"; choices can be changed any
 * time from the footer. Waits for the welcome splash to finish.
 */
export function CookieConsent() {
    const [open, setOpen] = useState(false);
    const [showPrefs, setShowPrefs] = useState(false);
    const [choice, setChoice] = useState<Choice>(NONE);
    const panel = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ask = () => {
            if (!readConsent()) setTimeout(() => setOpen(true), 500);
        };
        if (isSplashDone()) ask();
        else window.addEventListener(SPLASH_DONE_EVENT, ask, { once: true });

        const reopen = () => {
            const current = readConsent();
            setChoice(current ? { analytics: current.analytics, functional: current.functional, marketing: current.marketing } : NONE);
            setShowPrefs(true);
            setOpen(true);
        };
        window.addEventListener(OPEN_PREFS_EVENT, reopen);
        return () => {
            window.removeEventListener(SPLASH_DONE_EVENT, ask);
            window.removeEventListener(OPEN_PREFS_EVENT, reopen);
        };
    }, []);

    useEffect(() => {
        if (open) panel.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    }, [open, showPrefs]);

    const save = (c: Choice) => {
        writeConsent(c);
        setOpen(false);
        setShowPrefs(false);
    };

    if (!open) return null;

    return (
        <div
            ref={panel}
            className="cc"
            role="dialog"
            aria-modal="false"
            aria-labelledby="cc-title"
            aria-describedby="cc-desc"
            onKeyDown={(e) => { if (e.key === "Escape" && readConsent()) setOpen(false); }}
        >
            <h2 id="cc-title">
                <span className="block h-4 w-4"><NerdionMark title="" /></span>
                Your privacy, your call
            </h2>
            <p id="cc-desc">
                We use strictly necessary cookies to run this site. With your permission we&rsquo;d also use
                optional ones for analytics and embedded content. See our{" "}
                <Link href="/privacy-policy#cookies">cookie policy</Link>.
            </p>

            {showPrefs && (
                <div className="cc-prefs">
                    {CATEGORIES.map((cat) => {
                        const locked = cat.id === "necessary";
                        const checked = locked ? true : choice[cat.id as ConsentCategory];
                        return (
                            <div key={cat.id} className="cc-row">
                                <label htmlFor={`cc-${cat.id}`}>
                                    <b>{cat.title}</b>
                                    <span>{cat.text}</span>
                                </label>
                                <span className="cc-switch">
                                    <input
                                        id={`cc-${cat.id}`}
                                        type="checkbox"
                                        role="switch"
                                        checked={checked}
                                        disabled={locked}
                                        aria-checked={checked}
                                        onChange={(e) =>
                                            setChoice((c) => ({ ...c, [cat.id]: e.target.checked }))
                                        }
                                    />
                                    <i />
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}

            <div className="cc-actions">
                {showPrefs ? (
                    <>
                        <button type="button" className="cc-btn" onClick={() => save(NONE)}>Reject all</button>
                        <button type="button" className="cc-btn cc-btn--primary" onClick={() => save(choice)}>Save choices</button>
                    </>
                ) : (
                    <>
                        <button type="button" className="cc-btn" onClick={() => save(NONE)}>Reject non-essential</button>
                        <button type="button" className="cc-btn cc-btn--primary" onClick={() => save(ALL)}>Accept all</button>
                        <button type="button" className="cc-btn cc-btn--ghost" onClick={() => setShowPrefs(true)}>Preferences</button>
                    </>
                )}
            </div>
        </div>
    );
}

/** Footer link that re-opens the panel. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
    return (
        <button
            type="button"
            data-fx="off"
            className={className}
            onClick={() => window.dispatchEvent(new Event(OPEN_PREFS_EVENT))}
        >
            Cookie Settings
        </button>
    );
}
