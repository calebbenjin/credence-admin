import { HugeiconsIcon } from "@hugeicons/react";
import { Download01Icon } from "@hugeicons/core-free-icons";

import { DashboardHeader } from "@/components/layout/dashboard-header";
import { PageTransition } from "@/components/dashboard/page-transition";
import { Button } from "@/components/ui/button";
import { StatRow } from "@/features/deal-queue/stat-row";
import { SlaLegend } from "@/features/deal-queue/sla-legend";
import { ApplicationTable } from "@/features/deal-queue/application-table";

export default function DealOriginationPage() {
  return (
    <>
      <DashboardHeader
        title="Deal Origination Queue"
        subtitle="Review and manage all incoming financing applications from Traders"
        notificationCount={4}
        actions={
          // No export pipeline yet — wire this up once one exists.
          <Button variant="outline" size="sm">
            <HugeiconsIcon icon={Download01Icon} size={15} data-icon="inline-start" />
            Export
          </Button>
        }
      />
      <PageTransition>
        <main className="flex flex-col gap-6 p-6">
          <StatRow />
          <SlaLegend />
          <ApplicationTable />
        </main>
      </PageTransition>
    </>
  );
}
