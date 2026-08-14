import { DashboardHeader } from "@/components/layout/dashboard-header";
import { PageTransition } from "@/components/dashboard/page-transition";
import { StatGrid } from "@/features/command-center/stat-grid";
import { QuickAccess } from "@/features/command-center/quick-access";
import { ActivityTable } from "@/features/command-center/activity-table";
import { AlertsPanel } from "@/features/command-center/alerts-panel";

/**
 * Landing page after login ("/"). Composes the Command Centre feature
 * pieces from src/features/command-center/* — this file stays a thin
 * layout/composition shell; the actual widgets and their mock data live
 * in that feature folder.
 */
export default function CommandCentrePage() {
  return (
    <>
      <DashboardHeader
        title="Command Centre"
        subtitle="Operational overview — Trade Desk, Risk, Compliance & Platform"
        notificationCount={4}
      />
      <PageTransition>
        <main className="flex flex-col gap-6 p-6">
          <StatGrid />
          <QuickAccess />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ActivityTable />
            </div>
            <AlertsPanel />
          </div>
        </main>
      </PageTransition>
    </>
  );
}
