import Image from "next/image";
import type { Project } from "@/lib/work";
import { BiAfricaMark } from "./BiAfricaMark";

/** Client logo, optionally knocked out to white for dark grounds. */
export function ClientLogo({ project, white, className = "" }: { project: Project; white?: boolean; className?: string }) {
    if (!project.logo) return <BiAfricaMark className={`${white ? "text-white" : "text-text-primary"} ${className}`} />;
    return (
        <Image
            src={project.logo.src}
            alt={project.client}
            width={project.logo.w}
            height={project.logo.h}
            sizes="220px"
            className={`w-auto object-contain ${white ? "brightness-0 invert" : ""} ${className}`}
        />
    );
}
