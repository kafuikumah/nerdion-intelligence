/*
 * Interface sounds, synthesized with Web Audio: nothing to download.
 *
 * `flip()` is a soft, short card-flip "tock" for when scrolling moves a
 * section to its next view. Browsers only let a page play sound after the
 * visitor has clicked, tapped or pressed a key, so the audio context is
 * created and resumed on the first such gesture; until then flip() is
 * silent. Visitors can turn sounds off with the footer toggle.
 */

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let armed = false;
let last = 0;

const GESTURES = ["pointerdown", "keydown", "touchend"] as const;

function unlock() {
    if (!ctx) {
        const AC = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        // 60ms of white noise, reused for the click transient.
        noise = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.06), ctx.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") void ctx.resume();
    GESTURES.forEach((g) => window.removeEventListener(g, unlock));
}

/** Call once on the client; waits for the first user gesture. */
export function armSfx() {
    if (armed || typeof window === "undefined") return;
    armed = true;
    GESTURES.forEach((g) => window.addEventListener(g, unlock, { passive: true }));
}

const KEY = "nerdion:sound";
const EVENT = "nerdion:sound";
let memo: boolean | null = null; // fallback when storage is blocked

/** Whether interface sounds are on (default on). */
export function soundEnabled() {
    try {
        const v = localStorage.getItem(KEY);
        if (v !== null) return v !== "off";
    } catch {
        /* fall through */
    }
    return memo ?? true;
}

/** Turn sounds on or off; remembered across visits. */
export function setSoundEnabled(on: boolean) {
    memo = on;
    try {
        localStorage.setItem(KEY, on ? "on" : "off");
    } catch {
        /* storage blocked: the in-memory choice lasts for this page */
    }
    window.dispatchEvent(new Event(EVENT));
    if (on) {
        unlock(); // the click that turned it on is a valid gesture
        if (ctx && ctx.state !== "running") void ctx.resume().then(() => flip(1));
        else flip(1);
    }
}

/** Subscribe to changes (for useSyncExternalStore). */
export function onSoundChange(cb: () => void) {
    const h = (e: Event) => {
        if (e instanceof StorageEvent && e.key !== KEY) return;
        cb();
    };
    window.addEventListener(EVENT, h);
    window.addEventListener("storage", h);
    return () => {
        window.removeEventListener(EVENT, h);
        window.removeEventListener("storage", h);
    };
}

function muted() {
    return !soundEnabled();
}

/** A soft flip. `dir` 1 = forward (slightly brighter), -1 = back. */
export function flip(dir: 1 | -1 = 1) {
    if (!ctx || !noise || ctx.state !== "running" || document.hidden || muted()) return;
    const now = ctx.currentTime;
    if (now - last < 0.09) return; // fast scrolls: one sound per beat
    last = now;

    const out = ctx.createGain();
    out.gain.value = 0.55;
    out.connect(ctx.destination);

    // Transient: a short band-passed noise "tick", like paper edge.
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = dir > 0 ? 2600 : 2100;
    bp.Q.value = 1.1;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.11, now + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    src.connect(bp).connect(ng).connect(out);
    src.start(now);
    src.stop(now + 0.06);

    // Body: a quick, low sine "thock" that drops in pitch.
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const f = dir > 0 ? 340 : 280;
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(f * 0.55, now + 0.09);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, now);
    og.gain.exponentialRampToValueAtTime(0.16, now + 0.006);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(og).connect(out);
    osc.start(now);
    osc.stop(now + 0.14);
}
