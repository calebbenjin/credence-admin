import { Task01Icon } from "@hugeicons/core-free-icons";

import { MetricCard } from "@/components/dashboard/metric-card";
import { myWorkQueueTasks } from "@/features/my-work-queue/data";

/** Derives the 4 KPI counts from the task list instead of hardcoding them, so they can't drift out of sync with the table. */
export function StatRow() {
  const total = myWorkQueueTasks.length;
  const pending = myWorkQueueTasks.filter((t) => t.status !== "Completed").length;
  const overdue = myWorkQueueTasks.filter((t) => t.status === "Overdue").length;
  const critical = myWorkQueueTasks.filter((t) => t.priority === "Critical").length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard label="Total Assigned" value={total} icon={Task01Icon} tone="neutral" />
      <MetricCard label="Pending" value={pending} icon={Task01Icon} tone="warning" />
      <MetricCard label="Overdue" value={overdue} icon={Task01Icon} tone="critical" />
      <MetricCard label="Critical" value={critical} icon={Task01Icon} tone="critical" />
    </div>
  );
}
