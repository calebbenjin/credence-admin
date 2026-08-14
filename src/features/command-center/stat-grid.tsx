import { StatCard } from "@/components/dashboard/stat-card";
import { commandCenterStats } from "@/features/command-center/data";

/** Renders the 8 Command Centre KPI tiles from mock data in data.ts. */
export function StatGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {commandCenterStats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
