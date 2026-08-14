import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle01Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InlineBanner } from "@/components/dashboard/inline-banner";
import { DetailField } from "@/components/dashboard/detail-field";
import { cn } from "@/lib/utils";
import { kybTone, type KybStatus } from "@/features/deal-queue/data";
import { getApprovalChain, getAuditTrail, getDecisionSignals } from "@/features/deal-review/decision-signoff/data";

const stepToneClass = {
  complete: "bg-status-good text-white",
  current: "bg-blue-600 text-white",
  upcoming: "bg-muted text-muted-foreground",
} as const;

/** Decision & Sign-off tab: rolled-up signals, the final-decision actions, the approval chain, and the audit trail. */
export function DecisionSignoffTab({ appId, kyb, submittedDate }: { appId: string; kyb: KybStatus; submittedDate: string }) {
  const { bsa, ewiCount, gates, scoring, scoringComplete } = getDecisionSignals(appId, kyb);
  const chain = getApprovalChain(appId);
  const auditTrail = getAuditTrail(appId, submittedDate);
  const canApprove = gates.length === 0;

  return (
    <div className="flex flex-col gap-6">
      {gates.length > 0 && (
        <InlineBanner tone="critical">
          <p className="font-medium">This deal cannot be approved — the following gates are not passed:</p>
          <ul className="mt-1 list-disc pl-4">
            {gates.map((gate) => (
              <li key={gate}>{gate}</li>
            ))}
          </ul>
        </InlineBanner>
      )}

      <Card className="gap-1 p-5">
        <p className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">Review Signals Summary</p>
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
          <DetailField label="Trader Risk Score" value={`${scoring.traderRiskScore}/100`} />
          <DetailField label="Deal Quality Score" value={`${scoring.dealQualityScore}/100`} />
          <div className="flex items-center justify-between border-b border-border py-3 text-sm">
            <span className="text-muted-foreground">Overall Score / Grade</span>
            <Badge variant="secondary">{scoringComplete ? "Graded" : "Incomplete"}</Badge>
          </div>
          <div className="flex items-center justify-between border-b border-border py-3 text-sm">
            <span className="text-muted-foreground">System Recommendation</span>
            <Badge variant={canApprove ? "good" : "critical"}>{canApprove ? "Ready" : "Pending"}</Badge>
          </div>
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="text-muted-foreground">KYB Status</span>
            <Badge variant={kybTone[kyb]}>{kyb}</Badge>
          </div>
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="text-muted-foreground">Document Gate</span>
            <Badge variant={gates.includes("Mandatory document gate not passed") ? "critical" : "good"}>
              {gates.includes("Mandatory document gate not passed") ? "Not Passed" : "Passed"}
            </Badge>
          </div>
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="text-muted-foreground">Bank Statement</span>
            <Badge variant={bsa.status === "Acceptable" ? "good" : "secondary"}>{bsa.status}</Badge>
          </div>
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="text-muted-foreground">EWI Status</span>
            <Badge variant={ewiCount === 0 ? "good" : "critical"}>{ewiCount === 0 ? "Clear" : `${ewiCount} triggered`}</Badge>
          </div>
        </div>
      </Card>

      <Card className="gap-3 p-5">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Admin Final Decision</p>
        {/* No decision workflow wired yet — these become Server Actions once one exists. */}
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled={!canApprove}>
            Approve
          </Button>
          <Button variant="outline" className="border-status-warning text-amber-700">
            Conditional Approval
          </Button>
          <Button variant="outline" className="border-status-critical text-status-critical">
            Decline
          </Button>
          <Button variant="outline" className="border-blue-500 text-blue-600">
            Request More Info
          </Button>
          <Button variant="outline" className="border-violet-500 text-violet-600">
            Escalate
          </Button>
        </div>
      </Card>

      <Card className="gap-4 p-5">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Approval Chain</p>
        <div className="flex items-center">
          {chain.map((step, i) => (
            <div key={step.label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium", stepToneClass[step.status])}>
                  {step.status === "complete" ? <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} /> : i + 1}
                </div>
                <span className="max-w-24 text-center text-xs text-muted-foreground">{step.label}</span>
              </div>
              {i < chain.length - 1 && <div className="mx-2 h-px flex-1 bg-border" />}
            </div>
          ))}
        </div>
      </Card>

      <Card className="gap-0 p-5">
        <p className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">Audit Trail</p>
        <ul>
          {auditTrail.map((event) => (
            <li key={event.title + event.timestamp} className="flex gap-3 pb-6 last:pb-0">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600" />
              <div>
                <p className="text-sm font-medium text-foreground">{event.title}</p>
                <p className="text-xs text-muted-foreground">
                  {event.actor} · {event.timestamp}
                </p>
                {event.description && <p className="mt-0.5 text-sm text-muted-foreground">{event.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
