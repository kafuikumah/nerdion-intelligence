/** BI Africa's hexagon mark, as used on the platform. */
export function BiAfricaMark({ className = "" }: { className?: string }) {
    return (
        <span className={`inline-flex items-center gap-2 ${className}`}>
            <svg viewBox="0 0 28 28" className="h-[1.4em] w-[1.4em]" aria-hidden>
                <path d="M14 2l10.4 6v12L14 26 3.6 20V8z" fill="none" stroke="#38e1ff" strokeWidth="1.4" />
                <path d="M14 8l5.2 3v6L14 20l-5.2-3v-6z" fill="#ff7a2f" opacity=".9" />
            </svg>
            <span className="font-semibold tracking-[0.18em]">BI/AFRICA</span>
        </span>
    );
}
