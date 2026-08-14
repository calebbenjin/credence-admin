import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle01Icon, Clock01Icon, MinusSignCircleIcon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ReadinessItem, ReadinessStatus } from "@/features/deal-review/data";

const statusMeta: Record<ReadinessStatus, { label: string; tone: "good" | "warning" | "critical"; icon: typeof CheckmarkCircle01Icon }> = {
  complete: { label: "Complete", tone: "good", icon: CheckmarkCircle01Icon },
  pending: { label: "Pending", tone: "warning", icon: Clock01Icon },
  missing: { label: "Missing", tone: "critical", icon: MinusSignCircleIcon },
};

/** Right-rail checklist showing how close this application is to a final decision. */
export function ReadinessPanel({ items }: { items: ReadinessItem[] }) {
  return (
    <Card className="gap-0 p-5">
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Review Readiness</p>
      <ul className="mt-3 divide-y divide-border">
        {items.map((item) => {
          const meta = statusMeta[item.status];
          return (
            <li key={item.label} className="flex items-center justify-between py-3 text-sm">
              <span className="text-foreground">{item.label}</span>
              <Badge variant={meta.tone}>
                <HugeiconsIcon icon={meta.icon} size={11} data-icon="inline-start" />
                {meta.label}
              </Badge>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
