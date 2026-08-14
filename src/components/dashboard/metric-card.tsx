import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const toneClasses = {
  neutral: "text-blue-600",
  warning: "text-amber-600",
  critical: "text-status-critical",
} as const;

export type MetricCardProps = {
  label: string;
  value: string | number;
  icon: IconSvgElement;
  /** Colors both the value and the icon — no icon chip, unlike StatCard. */
  tone: keyof typeof toneClasses;
};

/**
 * Compact KPI tile: label, colored icon, colored value — no icon chip or
 * badge (contrast with `StatCard`, which has both). Used on "my queue"
 * style pages where the count itself carries the severity, e.g.
 * src/app/(dashboard)/my-work-queue.
 */
export function MetricCard({ label, value, icon, tone }: MetricCardProps) {
  return (
    <Card className="flex flex-row items-start justify-between p-4">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className={cn("mt-1 text-3xl font-semibold", toneClasses[tone])}>{value}</p>
      </div>
      <HugeiconsIcon icon={icon} size={20} strokeWidth={2} className={cn("shrink-0", toneClasses[tone])} />
    </Card>
  );
}
