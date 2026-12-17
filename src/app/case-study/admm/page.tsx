import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/work/CaseStudyPage";

export const metadata: Metadata = {
    title: "African Debt Monitoring Mechanism",
    description: "African Debt Monitoring Mechanism for the African Union Commission: harmonised public debt data for all 55 AU Member States.",
};

export default function ADMMCaseStudy() {
    return <CaseStudyPage slug="admm" />;
}
