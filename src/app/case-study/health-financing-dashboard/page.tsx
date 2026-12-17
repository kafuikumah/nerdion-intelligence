import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/work/CaseStudyPage";

export const metadata: Metadata = {
    title: "Health Financing Insights Africa",
    description: "Health Financing Insights Africa for the African Renaissance Trust: health financing across all 55 AU Member States.",
};

export default function HealthFinancingCaseStudy() {
    return <CaseStudyPage slug="health-financing-dashboard" />;
}
