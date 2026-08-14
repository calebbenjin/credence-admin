import { HugeiconsIcon } from "@hugeicons/react";
import { CancelCircleIcon, CheckmarkCircle01Icon, FloppyDiskIcon, SentIcon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getKybItems, getKybTimeline, type KybItemStatus } from "@/features/deal-review/kyb-status/data";
import type { KybStatus } from "@/features/deal-queue/data";

const itemTone: Record<KybItemStatus, "good" | "critical" | "warning" | "info"> = {
  Verified: "good",
  Rejected: "critical",
  "Pending Review": "warning",
  Submitted: "info",
};

/** KYB Status tab: verification checklist + admin approve/reject actions, plus the review timeline. */
export function KybStatusTab({
  appId,
  kyb,
  submittedDate,
}: {
  appId: string;
  kyb: KybStatus;
  submittedDate: string;
}) {
  const items = getKybItems(appId, kyb);
  const timeline = getKybTimeline(appId, submittedDate);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="gap-0 p-5 lg:col-span-2">
          <p className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            KYB Verification Items
          </p>
          {items.map((item, i) => (
            <div
              key={item.label}
              className={`flex items-center justify-between py-3 text-sm ${i < items.length - 1 ? "border-b border-border" : ""}`}
            >
              <span className="text-foreground">{item.label}</span>
              <Badge variant={itemTone[item.status]}>{item.status}</Badge>
            </div>
          ))}
        </Card>

        <Card className="gap-3 p-5">
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Admin Actions</p>
          {/* No KYB workflow wired yet — these become Server Actions once one exists. */}
          <Button className="bg-status-good text-white hover:bg-status-good/90">
            <HugeiconsIcon icon={CheckmarkCircle01Icon} size={15} data-icon="inline-start" />
            Approve KYB
          </Button>
          <Button className="bg-status-critical text-white hover:bg-status-critical/90">
            <HugeiconsIcon icon={CancelCircleIcon} size={15} data-icon="inline-start" />
            Reject KYB
          </Button>
          <Button variant="outline">
            <HugeiconsIcon icon={SentIcon} size={15} data-icon="inline-start" />
            Request More Info
          </Button>
          <Textarea placeholder="Add review note..." className="min-h-20" />
          <Button variant="outline">
            <HugeiconsIcon icon={FloppyDiskIcon} size={15} data-icon="inline-start" />
            Save Note
          </Button>
        </Card>
      </div>

      <Card className="gap-0 p-5">
        <p className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">KYB Timeline</p>
        <ul>
          {timeline.map((step) => (
            <li key={step.title} className="flex gap-3 pb-6 last:pb-0">
              <span
                className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${step.completed ? "bg-blue-600" : "bg-muted-foreground/30"}`}
              />
              <div>
                <p className={`text-sm font-medium ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                  {step.title}
                </p>
                {step.timestamp && <p className="text-xs text-muted-foreground">{step.timestamp}</p>}
                <p className="mt-0.5 text-sm text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
