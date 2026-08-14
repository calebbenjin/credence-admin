export type BsaSummary = {
  status: "Acceptable" | "Under Review" | "Concerns Identified" | "Not Yet Reviewed";
  redFlagsIdentified: number;
  riskImpact: "Low" | "Medium" | "High" | "—";
};

const summaryByAppId: Record<string, BsaSummary> = {
  "APP-2026-001": { status: "Acceptable", redFlagsIdentified: 0, riskImpact: "Low" },
};

const notReviewed: BsaSummary = { status: "Not Yet Reviewed", redFlagsIdentified: 0, riskImpact: "—" };

export function getBsaSummary(appId: string): BsaSummary {
  return summaryByAppId[appId] ?? notReviewed;
}

/** Static form template — identical fields for every application, only the entered values differ. */
export const statementAnalysisFields: { label: string; placeholder: string }[] = [
  { label: "Statement Period Reviewed", placeholder: "e.g. Nov 2025 – Apr 2026" },
  { label: "Average Monthly Inflow", placeholder: "e.g. ₦12,400,000" },
  { label: "Average Monthly Outflow", placeholder: "e.g. ₦10,200,000" },
  { label: "Closing Balance Trend", placeholder: "e.g. Stable / Declining / Growing" },
  { label: "Existing Loan Deductions", placeholder: "e.g. None / ₦500,000/month" },
  { label: "Returned / Bounced Transactions", placeholder: "e.g. 0 incidents in period" },
  { label: "Large Unexplained Inflows", placeholder: "e.g. None / 2 incidents" },
  { label: "Other Debt Obligations", placeholder: "e.g. None" },
  { label: "Cashflow Consistency", placeholder: "e.g. Regular / Irregular" },
  { label: "Account Activity Quality", placeholder: "e.g. Good / Moderate / Weak" },
];

/** Static checklist — same red-flag triggers checked per application, not a per-app list. */
export const redFlagChecklist: string[] = [
  "Frequent overdrafts in review period",
  "Low average balance relative to declared volume",
  "Loan stacking or multiple simultaneous deductions",
  "Irregular or erratic inflow patterns",
  "Gambling or betting transaction activity",
  "Circular fund transfers detected",
  "Mismatch: declared volume vs. actual account inflows",
  "Sudden spike in inflows before application date",
  "Heavy unexplained cash withdrawals",
  "Negative balance events recorded",
];
