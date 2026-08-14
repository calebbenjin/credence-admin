import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { DealMemoTab } from "@/features/deal-review/deal-memo/deal-memo-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function DealMemoPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  if (!getDealDetail(appId)) notFound();

  return (
    <PageTransition>
      <DealMemoTab appId={appId} />
    </PageTransition>
  );
}
