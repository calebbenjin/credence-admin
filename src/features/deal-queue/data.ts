// Mock data typed against the functional spec (see project memory) — swap
// for a real read from src/server/api once the external API contract is
// known.

export type Instrument = "PO Financing" | "Export Financing" | "Receivable Financing";
export type KybStatus = "Verified" | "Pending" | "Rejected";
export type AppStatus = "New" | "Under Review" | "More Info Required" | "Approved" | "Declined" | "Escalated";
export type RiskReviewStatus = "Not Started" | "In Review" | "Completed" | "Pending";
export type Recommendation = "Approve" | "Conditional Approval" | "Decline" | "Pending";
export type RiskFlagLevel = "None" | "Low" | "Medium" | "High";

export type DealApplication = {
  appId: string;
  traderName: string;
  instrument: Instrument;
  commodity: string;
  amountNaira: number;
  submittedDate: string;
  kyb: KybStatus;
  appStatus: AppStatus;
  riskReview: RiskReviewStatus;
  /** null = not yet scored ("Pending" in the UI). */
  dealScore: number | null;
  recommendation: Recommendation;
  missingDocsCount: number;
  riskFlag: RiskFlagLevel;
  /** Hours since submission — drives the SLA dot color, not stored pre-colored. */
  slaHours: number;
  /** Officer this application is assigned to; null if unassigned (e.g. brand new). */
  assignedOfficer: string | null;
};

export const kybTone: Record<KybStatus, "good" | "warning" | "critical"> = {
  Verified: "good",
  Pending: "warning",
  Rejected: "critical",
};

export const appStatusTone: Record<AppStatus, "info" | "warning" | "good" | "critical"> = {
  New: "info",
  "Under Review": "warning",
  "More Info Required": "warning",
  Approved: "good",
  Declined: "critical",
  Escalated: "critical",
};

export const recommendationTone: Record<Recommendation, "good" | "warning" | "critical" | "secondary"> = {
  Approve: "good",
  "Conditional Approval": "warning",
  Decline: "critical",
  Pending: "secondary",
};

export const riskFlagTone: Record<RiskFlagLevel, "secondary" | "good" | "warning" | "critical"> = {
  None: "secondary",
  Low: "good",
  Medium: "warning",
  High: "critical",
};

/** SLA Indicator: green < 24h, amber 24-48h, red > 48h (see functional spec 6.1). */
export function slaTone(hours: number): "good" | "warning" | "critical" {
  if (hours < 24) return "good";
  if (hours <= 48) return "warning";
  return "critical";
}

/** Deal score reads as a plain colored number, not a badge — high is good, low is a warning sign. */
export function dealScoreTone(score: number): "good" | "warning" | "critical" {
  if (score >= 70) return "good";
  if (score >= 40) return "warning";
  return "critical";
}

export const dealApplications: DealApplication[] = [
  {
    appId: "APP-2026-001",
    traderName: "Agro Ventures Ltd",
    instrument: "PO Financing",
    commodity: "Maize",
    amountNaira: 45_000_000,
    submittedDate: "2026-05-23",
    kyb: "Verified",
    appStatus: "Under Review",
    riskReview: "In Review",
    dealScore: 74,
    recommendation: "Conditional Approval",
    missingDocsCount: 1,
    riskFlag: "Low",
    slaHours: 12,
    assignedOfficer: "Amaka Osei",
  },
  {
    appId: "APP-2026-002",
    traderName: "GreenHarvest Co.",
    instrument: "Export Financing",
    commodity: "Cocoa",
    amountNaira: 120_000_000,
    submittedDate: "2026-05-22",
    kyb: "Verified",
    appStatus: "Under Review",
    riskReview: "In Review",
    dealScore: 81,
    recommendation: "Approve",
    missingDocsCount: 0,
    riskFlag: "None",
    slaHours: 36,
    assignedOfficer: "Amaka Nweze",
  },
  {
    appId: "APP-2026-003",
    traderName: "Kano Grains Ltd",
    instrument: "Receivable Financing",
    commodity: "Sesame",
    amountNaira: 28_500_000,
    submittedDate: "2026-05-21",
    kyb: "Pending",
    appStatus: "More Info Required",
    riskReview: "Not Started",
    dealScore: null,
    recommendation: "Pending",
    missingDocsCount: 4,
    riskFlag: "High",
    slaHours: 76,
    assignedOfficer: null,
  },
  {
    appId: "APP-2026-004",
    traderName: "Delta Produce Ltd",
    instrument: "PO Financing",
    commodity: "Palm Oil",
    amountNaira: 65_000_000,
    submittedDate: "2026-05-23",
    kyb: "Verified",
    appStatus: "Approved",
    riskReview: "Completed",
    dealScore: 88,
    recommendation: "Approve",
    missingDocsCount: 0,
    riskFlag: "None",
    slaHours: 8,
    assignedOfficer: "Chidi Okonkwo",
  },
  {
    appId: "APP-2026-005",
    traderName: "NorthWest Farms",
    instrument: "Export Financing",
    commodity: "Sorghum",
    amountNaira: 90_000_000,
    submittedDate: "2026-05-20",
    kyb: "Rejected",
    appStatus: "Declined",
    riskReview: "Completed",
    dealScore: 31,
    recommendation: "Decline",
    missingDocsCount: 6,
    riskFlag: "High",
    slaHours: 98,
    assignedOfficer: "Taiwo Adeyemi",
  },
  {
    appId: "APP-2026-006",
    traderName: "Lagos Traders Co.",
    instrument: "Receivable Financing",
    commodity: "Groundnuts",
    amountNaira: 35_000_000,
    submittedDate: "2026-05-24",
    kyb: "Verified",
    appStatus: "New",
    riskReview: "Not Started",
    dealScore: null,
    recommendation: "Pending",
    missingDocsCount: 2,
    riskFlag: "Medium",
    slaHours: 3,
    assignedOfficer: null,
  },
  {
    appId: "APP-2026-007",
    traderName: "Sokoto Grains Ltd",
    instrument: "PO Financing",
    commodity: "Millet",
    amountNaira: 52_000_000,
    submittedDate: "2026-05-22",
    kyb: "Verified",
    appStatus: "Under Review",
    riskReview: "In Review",
    dealScore: 67,
    recommendation: "Conditional Approval",
    missingDocsCount: 1,
    riskFlag: "Medium",
    slaHours: 30,
    assignedOfficer: "Amaka Nweze",
  },
  {
    appId: "APP-2026-008",
    traderName: "Imo Agro Ltd",
    instrument: "Export Financing",
    commodity: "Cassava",
    amountNaira: 18_000_000,
    submittedDate: "2026-05-21",
    kyb: "Pending",
    appStatus: "New",
    riskReview: "Not Started",
    dealScore: null,
    recommendation: "Pending",
    missingDocsCount: 3,
    riskFlag: "Medium",
    slaHours: 57,
    assignedOfficer: null,
  },
  {
    appId: "APP-2026-009",
    traderName: "Plateau Farm Exports",
    instrument: "Receivable Financing",
    commodity: "Soybeans",
    amountNaira: 41_000_000,
    submittedDate: "2026-05-23",
    kyb: "Verified",
    appStatus: "Escalated",
    riskReview: "Pending",
    dealScore: 55,
    recommendation: "Pending",
    missingDocsCount: 0,
    riskFlag: "High",
    slaHours: 18,
    assignedOfficer: "Taiwo Adeyemi",
  },
  {
    appId: "APP-2026-010",
    traderName: "Kaduna Agri Co.",
    instrument: "PO Financing",
    commodity: "Cotton",
    amountNaira: 78_500_000,
    submittedDate: "2026-05-22",
    kyb: "Verified",
    appStatus: "Approved",
    riskReview: "Completed",
    dealScore: 83,
    recommendation: "Approve",
    missingDocsCount: 0,
    riskFlag: "Low",
    slaHours: 22,
    assignedOfficer: "Chidi Okonkwo",
  },
];
