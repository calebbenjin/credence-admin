import { Alert02Icon, Clock01Icon, FilterIcon, InboxIcon } from "@hugeicons/core-free-icons";

import { StatCard } from "@/components/dashboard/stat-card";
import { dealApplications } from "@/features/deal-queue/data";

/** Derives the 4 KPI counts from the application list instead of hardcoding them. */
export function StatRow() {
  const total = dealApplications.length;
  const newUnreviewed = dealApplications.filter((a) => a.appStatus === "New").length;
  const activeRiskReviews = dealApplications.filter((a) => a.riskReview === "In Review").length;
  const escalated = dealApplications.filter((a) => a.appStatus === "Escalated").length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Total Applications" value={total} icon={InboxIcon} iconTone="blue" />
      <StatCard
        label="New (Unreviewed)"
        value={newUnreviewed}
        icon={Clock01Icon}
        iconTone="blue"
        badge={{ label: "Pending intake", tone: "info" }}
      />
      <StatCard
        label="Active Risk Reviews"
        value={activeRiskReviews}
        icon={FilterIcon}
        iconTone="amber"
        badge={{ label: "In progress", tone: "warning" }}
      />
      <StatCard
        label="Escalated"
        value={escalated}
        icon={Alert02Icon}
        iconTone="red"
        badge={{ label: "Needs attention", tone: "critical" }}
      />
    </div>
  );
}
