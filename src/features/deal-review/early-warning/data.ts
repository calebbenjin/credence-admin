export type EwiSeverity = "High" | "Medium" | "Low";

export type EwiDefinition = {
  id: string;
  label: string;
  severity: EwiSeverity;
  description: string;
};

/** Fixed trigger rubric — the same possible indicators apply to every deal; only which ones are triggered differs. */
export const preApprovalEwis: EwiDefinition[] = [
  { id: "buyer-not-verified", label: "Buyer / offtaker not independently verified", severity: "High", description: "Verify buyer identity and creditworthiness" },
  { id: "document-inconsistencies", label: "Document inconsistencies detected", severity: "Medium", description: "Cross-check dates, names, and amounts across all documents" },
  { id: "weak-bank-activity", label: "Weak or thin bank account activity", severity: "Medium", description: "Request extended bank statements for deeper analysis" },
  { id: "high-concentration", label: "High concentration exposure risk", severity: "High", description: "Assess portfolio exposure and concentration limits" },
  { id: "unusual-margin", label: "Unusual or unsupported margin claim", severity: "Medium", description: "Verify declared margins against current market benchmarks" },
  { id: "location-risk", label: "Commodity or location risk elevated", severity: "Low", description: "Review market conditions and logistics risk assessment" },
  { id: "kyb-outstanding", label: "Unresolved KYB outstanding items", severity: "High", description: "KYB must be fully resolved before deal can proceed" },
  { id: "adverse-repayment", label: "Adverse repayment history identified", severity: "High", description: "Escalate to credit committee for independent review" },
];

export const postFundingEwis: EwiDefinition[] = [
  { id: "delivery-delayed", label: "Delivery delayed beyond scheduled date", severity: "Medium", description: "Contact logistics partner and trader for immediate update" },
  { id: "volume-shortfall", label: "Volume shortfall reported by field agent", severity: "High", description: "Initiate investigation, notify financier and risk team" },
  { id: "quality-deviation", label: "Commodity quality deviation from specification", severity: "Medium", description: "Review inspection reports and buyer feedback" },
  { id: "buyer-payment-overdue", label: "Buyer payment overdue", severity: "High", description: "Escalate to collections team, notify financier immediately" },
  { id: "trader-unreachable", label: "Trader unreachable for 48h+", severity: "High", description: "Immediate escalation to risk management team" },
  { id: "field-report-missing", label: "Scheduled field report not submitted", severity: "Low", description: "Request updated field report from assigned agent" },
];

const triggeredByAppId: Record<string, Set<string>> = {
  "APP-2026-001": new Set(),
};

export function getTriggeredEwiIds(appId: string): Set<string> {
  return triggeredByAppId[appId] ?? new Set();
}
