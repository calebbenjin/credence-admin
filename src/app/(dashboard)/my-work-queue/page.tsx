import { DashboardHeader } from "@/components/layout/dashboard-header";
import { PageTransition } from "@/components/dashboard/page-transition";
import { StatRow } from "@/features/my-work-queue/stat-row";
import { TaskTable } from "@/features/my-work-queue/task-table";

// Mock session user until real auth lands (see src/components/layout/sidebar.tsx).
const currentUserName = "Chidi Okonkwo";

export default function MyWorkQueuePage() {
  return (
    <>
      <DashboardHeader
        title="My Work Queue"
        subtitle={`Tasks assigned to you — ${currentUserName}`}
        notificationCount={4}
      />
      <PageTransition>
        <main className="flex flex-col gap-6 p-6">
          <StatRow />
          <TaskTable />
        </main>
      </PageTransition>
    </>
  );
}
