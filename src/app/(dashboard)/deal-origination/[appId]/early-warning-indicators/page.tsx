import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { EarlyWarningTab } from "@/features/deal-review/early-warning/early-warning-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function EarlyWarningIndicatorsPage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  if (!getDealDetail(appId)) notFound();

  return (
    <PageTransition>
      <EarlyWarningTab appId={appId} />
    </PageTransition>
  );
}
