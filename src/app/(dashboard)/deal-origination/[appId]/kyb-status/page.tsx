import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { KybStatusTab } from "@/features/deal-review/kyb-status/kyb-status-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function KybStatusPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  const detail = getDealDetail(appId);
  if (!detail) notFound();

  return (
    <PageTransition>
      <KybStatusTab appId={appId} kyb={detail.kyb} submittedDate={detail.submittedDate} />
    </PageTransition>
  );
}
