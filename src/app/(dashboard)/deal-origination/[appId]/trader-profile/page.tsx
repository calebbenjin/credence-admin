import { notFound } from "next/navigation";

import { PageTransition } from "@/components/dashboard/page-transition";
import { TraderProfileTab } from "@/features/deal-review/trader-profile/trader-profile-tab";
import { getDealDetail } from "@/features/deal-review/data";

export default async function TraderProfilePage({ params }: { params: Promise<{ appId: string }> }) {
  const { appId } = await params;
  if (!getDealDetail(appId)) notFound();

  return (
    <PageTransition>
      <TraderProfileTab appId={appId} />
    </PageTransition>
  );
}
