import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { RiskScoringTab } from "@/features/deal-review/risk-scoring/risk-scoring-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function RiskScoringPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  if (!getDealDetail(appId)) notFound();

  return (
    <PageTransition>
      <RiskScoringTab appId={appId} />
    </PageTransition>
  );
}
