export type CriterionTag = "Critical" | "High" | "Medium";

export type ScoringCriterion = {
  label: string;
  tag: CriterionTag;
  description: string;
  /** Whether this criterion also shows a free-text reviewer note field. */
  hasNote: boolean;
};

/** Fixed scoring rubric — the same criteria apply to every application; only the selected scores differ. */
export const traderRiskCriteria: ScoringCriterion[] = [
  { label: "Business Age & Maturity", tag: "High", description: "Years in operation and operational stability", hasNote: true },
  { label: "KYB Completion Quality", tag: "Critical", description: "Completeness and authenticity of KYB documentation", hasNote: false },
  { label: "Trade Experience", tag: "High", description: "Proven track record in commodity trading", hasNote: true },
  { label: "Repayment History", tag: "Critical", description: "Prior financing repayment performance", hasNote: false },
  { label: "Existing Debt Exposure", tag: "Medium", description: "Outstanding obligations with other lenders", hasNote: false },
  { label: "Bank Account Activity", tag: "High", description: "Consistency and quality of account transactions", hasNote: false },
  { label: "Negative / Derogatory Flags", tag: "Critical", description: "Compliance, fraud, or adverse credit information", hasNote: false },
];

export const dealQualityCriteria: ScoringCriterion[] = [
  { label: "Buyer / Offtaker Strength", tag: "Critical", description: "Creditworthiness and reliability of the buyer", hasNote: false },
  { label: "Document Completeness", tag: "Critical", description: "All required deal documentation submitted and verified", hasNote: false },
  { label: "Trade Margin Quality", tag: "High", description: "Profitability and sustainability of declared margins", hasNote: true },
  { label: "Repayment Confidence", tag: "Critical", description: "Likelihood of full and timely repayment", hasNote: false },
  { label: "Tenor Risk", tag: "Medium", description: "Risk exposure relative to the financing duration", hasNote: false },
  { label: "Commodity / Market Risk", tag: "High", description: "Price volatility and market conditions", hasNote: false },
  { label: "Operational Control", tag: "High", description: "Credence monitoring and oversight capability", hasNote: false },
  { label: "Insurance / Security Coverage", tag: "Medium", description: "Quality and adequacy of collateral or insurance", hasNote: true },
  { label: "Historical Buyer Relationship", tag: "Medium", description: "Prior successful transactions with this buyer", hasNote: false },
  { label: "Credence Oversight Strength", tag: "High", description: "Ability to monitor and intervene during the trade lifecycle", hasNote: false },
];

export type RiskScoringProgress = {
  traderRiskScore: number;
  traderRiskCriteriaScored: number;
  dealQualityScore: number;
  dealQualityCriteriaScored: number;
  overallScore: number | null;
};

const progressByAppId: Record<string, RiskScoringProgress> = {
  "APP-2026-001": {
    traderRiskScore: 11,
    traderRiskCriteriaScored: 2,
    dealQualityScore: 10,
    dealQualityCriteriaScored: 2,
    overallScore: null,
  },
};

const notStarted: RiskScoringProgress = {
  traderRiskScore: 0,
  traderRiskCriteriaScored: 0,
  dealQualityScore: 0,
  dealQualityCriteriaScored: 0,
  overallScore: null,
};

export function getRiskScoringProgress(appId: string): RiskScoringProgress {
  return progressByAppId[appId] ?? notStarted;
}

/** Score out of 100 reads as risk level — low score means high risk here (unlike the queue's deal score, where high is good). */
export function riskLevelLabel(score: number): string {
  if (score >= 70) return "Low Risk";
  if (score >= 40) return "Medium Risk";
  return "High Risk";
}

export function riskLevelTone(score: number): "good" | "warning" | "critical" {
  if (score >= 70) return "good";
  if (score >= 40) return "warning";
  return "critical";
}
