import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Decorative accent color for the icon chip — purely visual categorization,
// not a status signal. Status meaning lives in `badge.tone` below, which
// draws from the reserved status palette (good/warning/serious/critical).
const iconToneClasses = {
  blue: "bg-blue-500/10 text-blue-600",
  green: "bg-emerald-500/10 text-emerald-600",
  amber: "bg-amber-500/10 text-amber-600",
  purple: "bg-violet-500/10 text-violet-600",
  red: "bg-rose-500/10 text-rose-600",
} as const;

export type StatCardProps = {
  label: string;
  value: string | number;
  icon: IconSvgElement;
  iconTone: keyof typeof iconToneClasses;
  badge?: {
    label: string;
    tone: "good" | "warning" | "serious" | "critical" | "info";
  };
};

/**
 * Generic KPI tile used across dashboard screens (currently Command Centre).
 * Follows the stat-tile contract: label, semibold value, optional status
 * badge — see the dataviz skill for the full spec this was built against.
 */
export function StatCard({ label, value, icon, iconTone, badge }: StatCardProps) {
  return (
    <Card className="flex flex-col gap-3 p-4 ring-0 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            iconToneClasses[iconTone],
          )}
        >
          <HugeiconsIcon icon={icon} size={16} strokeWidth={2} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold text-foreground">{value}</span>
        {badge && (
          <Badge variant={badge.tone} className="h-auto py-1">
            {badge.label}
          </Badge>
        )}
      </div>
    </Card>
  );
}
