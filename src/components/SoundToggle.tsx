"use client";

import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { onSoundChange, setSoundEnabled, soundEnabled } from "@/lib/sfx";

/** Footer switch for the interface sounds; the choice is remembered. */
export function SoundToggle({ className = "" }: { className?: string }) {
    const on = useSyncExternalStore(onSoundChange, soundEnabled, () => true);
    const Icon = on ? Volume2 : VolumeX;
    return (
        <button
            type="button"
            aria-pressed={on}
            onClick={() => setSoundEnabled(!on)}
            className={`inline-flex items-center gap-1.5 ${className}`}
            data-fx="off"
        >
            <Icon className="w-3.5 h-3.5" aria-hidden />
            Sound: {on ? "On" : "Off"}
        </button>
    );
}
