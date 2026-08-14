import { HugeiconsIcon } from "@hugeicons/react";
import { Alert02Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { activeAlerts, type AlertSeverity } from "@/features/command-center/data";

const severityTone: Record<AlertSeverity, "critical" | "serious" | "warning"> = {
  Critical: "critical",
  High: "serious",
  Medium: "warning",
};

const severityIconClasses: Record<AlertSeverity, string> = {
  Critical: "bg-status-critical/10 text-status-critical",
  High: "bg-status-serious/15 text-orange-700",
  Medium: "bg-status-warning/15 text-amber-700",
};

/**
 * Right-rail list of active alerts, severity-coded via `severityTone`/
 * `severityIconClasses` against the reserved status palette (never reused
 * as a categorical color — see the dataviz skill's color-formula rules).
 */
export function AlertsPanel() {
  return (
    <Card className="gap-0 p-0">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="text-base font-semibold text-foreground">
          Active Alerts
        </h2>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-status-critical px-1.5 text-xs font-medium text-white">
          {activeAlerts.length}
        </span>
      </div>
      <ul className="space-y-3 p-4 overflow-hidden h-[calc(60vh-200px)] lg:h-[calc(100vh-400px)] overflow-y-auto">
        {activeAlerts.map((alert) => (
          <li
            key={alert.title + alert.description}
            className="flex gap-3 px-5 py-4 bg-gray-50 hover:bg-gray-100 rounded-xl border border-[#DC262622] transition-colors cursor-pointer"
          >
            <div
              className={cn(
                "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                severityIconClasses[alert.severity],
              )}
            >
              <HugeiconsIcon icon={Alert02Icon} size={14} strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-medium text-foreground">
                  {alert.title}
                </p>
                <Badge variant={severityTone[alert.severity]}>
                  {alert.severity}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {alert.description}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {alert.module}
              </p>
            </div>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={14}
              className="mt-1 shrink-0 text-muted-foreground"
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}
