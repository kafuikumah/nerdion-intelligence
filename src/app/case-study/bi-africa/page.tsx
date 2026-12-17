import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/work/CaseStudyPage";

export const metadata: Metadata = {
    title: "BI Africa Opportunity Command",
    description: "BI Africa Opportunity Command: an isometric opportunity map of 54 African markets.",
};

export default function BIAfricaCaseStudy() {
    return <CaseStudyPage slug="bi-africa" />;
}
