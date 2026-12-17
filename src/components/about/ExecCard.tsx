import Image from "next/image";

/*
 * Executive portrait card: a blue tab and body behind a cut-out portrait.
 * On hover the body rises to fill the card, the vertical lettering scrolls,
 * a sheen sweeps across and the portrait lifts.
 */
export function ExecCard({ name, role, photo }: { name: string; role: string; photo: string }) {
    return (
        <article className="ex group">
            <div className="ex-card">
                <div className="ex-tab" aria-hidden />
                <div className="ex-body" aria-hidden />
                <div className="ex-letters" aria-hidden>
                    <span className="ex-word">
                        <span>Nerdion Nerdion Nerdion</span>
                        <span>Nerdion Nerdion Nerdion</span>
                    </span>
                </div>
                <div className="ex-sheen" aria-hidden />
                <div className="ex-photo">
                    <Image src={photo} alt={`${name}, ${role}`} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw" className="object-contain object-bottom" />
                </div>
                <div className="ex-fade" aria-hidden />
                <div className="ex-name">
                    <h3 className="font-display text-xl xl:text-2xl leading-tight text-white">{name}</h3>
                    <p className="text-sm text-white/75 mt-1">{role}</p>
                </div>
            </div>
        </article>
    );
}
