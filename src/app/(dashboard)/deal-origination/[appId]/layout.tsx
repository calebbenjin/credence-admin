import { notFound } from "next/navigation";

import { DashboardHeader } from "@/components/layout/dashboard-header";
import { DealHeader } from "@/features/deal-review/deal-header";
import { DealTabsNav } from "@/features/deal-review/deal-tabs-nav";
import { getDealDetail } from "@/features/deal-review/data";

/**
 * Shell for the Deal Review Workspace: header (no page action button — this
 * screen doesn't have one), the back-link + summary hero card, and the tab
 * bar. Shared across all 9 tabs so switching tabs doesn't re-fetch or
 * re-render the identity strip — only `children` (the active tab's page)
 * changes.
 */
export default async function DealReviewLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ appId: string }>;
}) {
  const { appId } = await params;
  const detail = getDealDetail(appId);

  if (!detail) notFound();

  return (
    <>
      <DashboardHeader title="Deal Review Workspace" subtitle={`${detail.appId} — ${detail.traderName}`} notificationCount={4} actions={false} />
      <DealHeader detail={detail} />
      <div className="mt-6">
        <DealTabsNav appId={detail.appId} documentsCount={detail.documentsCount} />
      </div>
      <div className="p-6">{children}</div>
    </>
  );
}
