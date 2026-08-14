import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { DecisionSignoffTab } from "@/features/deal-review/decision-signoff/decision-signoff-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function DecisionSignOffPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  const detail = getDealDetail(appId);
  if (!detail) notFound();

  return (
    <PageTransition>
      <DecisionSignoffTab appId={appId} kyb={detail.kyb} submittedDate={detail.submittedDate} />
    </PageTransition>
  );
}
