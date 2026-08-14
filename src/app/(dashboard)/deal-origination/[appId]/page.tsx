import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { DealSummaryCard } from "@/features/deal-review/deal-summary-card";
import { ReadinessPanel } from "@/features/deal-review/readiness-panel";
import { getDealDetail } from "@/features/deal-review/data";

export default async function DealOverviewPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  const detail = getDealDetail(appId);

  if (!detail) notFound();

  return (
    <PageTransition>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DealSummaryCard detail={detail} />
        </div>
        <ReadinessPanel items={detail.readiness} />
      </div>
    </PageTransition>
  );
}
