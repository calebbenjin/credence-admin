import { getDocumentGroups, getDocumentStats } from "@/features/deal-review/documents/data";
import { dealQualityCriteria, getRiskScoringProgress, traderRiskCriteria } from "@/features/deal-review/risk-scoring/data";
import { getBsaSummary } from "@/features/deal-review/bank-statement/data";
import { getTriggeredEwiIds } from "@/features/deal-review/early-warning/data";
import type { KybStatus } from "@/features/deal-queue/data";

export type AuditEvent = {
  title: string;
  actor: string;
  timestamp: string;
  description?: string;
};

export type ApprovalStep = {
  label: string;
  status: "complete" | "current" | "upcoming";
};

const auditTrailByAppId: Record<string, AuditEvent[]> = {
  "APP-2026-001": [
    { title: "Application submitted", actor: "System", timestamp: "2026-05-23 14:30", description: "Auto-received via Trader Portal" },
    { title: "Assigned to credit review", actor: "Amaka Osei", timestamp: "2026-05-23 15:00" },
    { title: "Risk review started", actor: "Amaka Osei", timestamp: "2026-05-23 16:45", description: "Moved to In Review" },
    { title: "Document review updated", actor: "Amaka Osei", timestamp: "2026-05-24 10:00", description: "Utility bill rejected — replacement requested" },
  ],
};

const approvalChainByAppId: Record<string, ApprovalStep[]> = {
  "APP-2026-001": [
    { label: "Credit Officer Review", status: "complete" },
    { label: "Risk Lead Review", status: "current" },
    { label: "Final Approval", status: "upcoming" },
  ],
};

const defaultChain: ApprovalStep[] = [
  { label: "Credit Officer Review", status: "current" },
  { label: "Risk Lead Review", status: "upcoming" },
  { label: "Final Approval", status: "upcoming" },
];

export function getAuditTrail(appId: string, submittedDate: string): AuditEvent[] {
  return (
    auditTrailByAppId[appId] ?? [
      { title: "Application submitted", actor: "System", timestamp: `${submittedDate} 09:00`, description: "Auto-received via Trader Portal" },
    ]
  );
}

export function getApprovalChain(appId: string): ApprovalStep[] {
  return approvalChainByAppId[appId] ?? defaultChain;
}

/**
 * Rolls up signals from every other tab into the gates that block final
 * approval — derived, not hand-maintained, so it can't drift from what
 * those tabs actually show. Shared by the Decision & Sign-off tab and the
 * Deal Memo's generated summary.
 */
export function getDecisionSignals(appId: string, kyb: KybStatus) {
  const docStats = getDocumentStats(getDocumentGroups(appId));
  const documentGatePassed = docStats.missingRequired === 0 && docStats.rejected === 0;

  const scoring = getRiskScoringProgress(appId);
  const scoringComplete =
    scoring.traderRiskCriteriaScored === traderRiskCriteria.length &&
    scoring.dealQualityCriteriaScored === dealQualityCriteria.length;

  const bsa = getBsaSummary(appId);
  const ewiCount = getTriggeredEwiIds(appId).size;

  const gates: string[] = [];
  if (!documentGatePassed) gates.push("Mandatory document gate not passed");
  if (!scoringComplete) gates.push("Risk scoring is not complete");
  if (kyb !== "Verified") gates.push("KYB is not verified");

  return { documentGatePassed, scoringComplete, bsa, ewiCount, gates, scoring, docStats };
}
