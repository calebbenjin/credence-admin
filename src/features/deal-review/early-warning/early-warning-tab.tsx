import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getTriggeredEwiIds,
  postFundingEwis,
  preApprovalEwis,
  type EwiDefinition,
  type EwiSeverity,
} from "@/features/deal-review/early-warning/data";

const severityTone: Record<EwiSeverity, "critical" | "warning" | "secondary"> = {
  High: "critical",
  Medium: "warning",
  Low: "secondary",
};

function EwiGroup({
  title,
  subtitle,
  items,
  triggeredIds,
}: {
  title: string;
  subtitle: string;
  items: EwiDefinition[];
  triggeredIds: Set<string>;
}) {
  return (
    <Card className="gap-0 p-0">
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="text-xs text-muted-foreground">{subtitle}</span>
      </div>
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{item.label}</span>
                <Badge variant={severityTone[item.severity]}>{item.severity}</Badge>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
            </div>
            {/* No EWI workflow wired yet — becomes a Server Action once one exists. */}
            <Button variant="outline" size="sm" disabled={!triggeredIds.has(item.id)}>
              Clear
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** Early Warning Indicators tab: fixed trigger rubric (pre-approval + post-funding), with per-deal triggered state. */
export function EarlyWarningTab({ appId }: { appId: string }) {
  const triggeredIds = getTriggeredEwiIds(appId);
  const totalTriggered = triggeredIds.size;
  const criticalTriggered = [...preApprovalEwis, ...postFundingEwis].filter(
    (i) => triggeredIds.has(i.id) && i.severity === "High"
  ).length;
  const escalationRequired = criticalTriggered > 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="items-center gap-1 p-4 text-center">
          <span className="text-2xl font-semibold text-foreground">{totalTriggered}</span>
          <span className="text-xs text-muted-foreground">Total Triggered</span>
        </Card>
        <Card className="items-center gap-1 p-4 text-center">
          <span className="text-2xl font-semibold text-foreground">{criticalTriggered}</span>
          <span className="text-xs text-muted-foreground">Critical Triggers</span>
        </Card>
        <Card className="items-center gap-1 p-4 text-center">
          <Badge variant={escalationRequired ? "critical" : "good"}>{escalationRequired ? "Yes" : "No"}</Badge>
          <span className="text-xs text-muted-foreground">Escalation Required</span>
        </Card>
      </div>

      <EwiGroup
        title="Pre-Approval EWIs"
        subtitle={`${preApprovalEwis.filter((i) => triggeredIds.has(i.id)).length} triggered`}
        items={preApprovalEwis}
        triggeredIds={triggeredIds}
      />
      <EwiGroup title="Post-Funding EWIs" subtitle="Monitoring only" items={postFundingEwis} triggeredIds={triggeredIds} />
    </div>
  );
}
