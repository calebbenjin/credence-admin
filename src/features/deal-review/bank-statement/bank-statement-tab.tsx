import { HugeiconsIcon } from "@hugeicons/react";
import { FloppyDiskIcon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import {
  getBsaSummary,
  redFlagChecklist,
  statementAnalysisFields,
} from "@/features/deal-review/bank-statement/data";

const summaryTone = {
  Acceptable: { text: "text-status-good", bg: "bg-status-good/10" },
  "Under Review": { text: "text-amber-700", bg: "bg-status-warning/15" },
  "Concerns Identified": { text: "text-status-critical", bg: "bg-status-critical/10" },
  "Not Yet Reviewed": { text: "text-muted-foreground", bg: "bg-muted" },
} as const;

const impactTone = { Low: "good", Medium: "warning", High: "critical", "—": "secondary" } as const;

/** Bank Statement Review tab: an (unfilled) analysis form + red-flag checklist, with the BSA summary in the sidebar. */
export function BankStatementTab({ appId }: { appId: string }) {
  const summary = getBsaSummary(appId);
  const tone = summaryTone[summary.status];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Card className="gap-1 p-5">
          <p className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Statement Analysis Fields
          </p>
          {/* No BSA persistence yet — wired once a Server Action exists. */}
          {statementAnalysisFields.map((field) => (
            <div key={field.label} className="flex items-center justify-between gap-6 border-b border-border py-3 last:border-0">
              <span className="w-56 shrink-0 text-sm text-muted-foreground">{field.label}</span>
              <Input placeholder={field.placeholder} className="text-right" />
            </div>
          ))}
        </Card>

        <Card className="gap-3 p-5">
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Red Flag Checklist</p>
          {redFlagChecklist.map((flag, i) => (
            <label
              key={flag}
              className={cn(
                "flex items-center gap-3 py-2 text-sm text-foreground",
                i < redFlagChecklist.length - 1 && "border-b border-border"
              )}
            >
              <Checkbox />
              {flag}
            </label>
          ))}
        </Card>
      </div>

      <Card className="gap-4 p-5">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">BSA Summary</p>
        <div className={cn("rounded-lg p-4 text-center", tone.bg)}>
          <p className={cn("text-lg font-bold", tone.text)}>{summary.status}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">BSA Status</p>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Red Flags Identified</span>
          <span className="flex items-center gap-1 font-medium text-foreground">
            {summary.redFlagsIdentified}
            {summary.redFlagsIdentified === 0 && <HugeiconsIcon icon={Tick02Icon} size={13} className="text-status-good" />}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Risk Impact</span>
          <Badge variant={impactTone[summary.riskImpact]}>{summary.riskImpact}</Badge>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-medium tracking-wider text-muted-foreground uppercase">Reviewer Note</p>
          <Textarea placeholder="Summarise bank statement findings..." className="min-h-24" />
        </div>
        <Button variant="outline">
          <HugeiconsIcon icon={FloppyDiskIcon} size={15} data-icon="inline-start" />
          Save BSA Review
        </Button>
      </Card>
    </div>
  );
}
