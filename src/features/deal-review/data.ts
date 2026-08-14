import {
  AlertCircleIcon,
  BankIcon,
  Briefcase01Icon,
  Chart01Icon,
  ClipboardIcon,
  File02Icon,
  Shield01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

import { dealApplications, type DealApplication } from "@/features/deal-queue/data";

export type ReadinessStatus = "complete" | "pending" | "missing";

export type ReadinessItem = {
  label: string;
  status: ReadinessStatus;
};

/** Everything the Deal Review Workspace needs beyond the queue-row fields in deal-queue/data.ts. */
export type DealDetail = DealApplication & {
  buyer: string;
  tradeValueNaira: number;
  quantity: string;
  deliveryLocation: string;
  expectedDelivery: string;
  paymentTerms: string;
  purposeOfFunds: string;
  profitabilityDeclaration: string;
  traderComments: string;
  documentsCount: number;
  readiness: ReadinessItem[];
};

const detailByAppId: Record<string, Omit<DealDetail, keyof DealApplication>> = {
  "APP-2026-001": {
    buyer: "FoodCo Nigeria Ltd",
    tradeValueNaira: 52_000_000,
    quantity: "450 MT",
    deliveryLocation: "Kano Warehouse, Kano State",
    expectedDelivery: "2026-07-15",
    paymentTerms: "Net 60 days",
    purposeOfFunds: "Purchase order financing for maize procurement",
    profitabilityDeclaration: "12% gross margin declared",
    traderComments: "Established buyer relationship of 3 years. Maize contracted at ₦115,000/MT.",
    documentsCount: 5,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "complete" },
      { label: "Required documents complete", status: "missing" },
      { label: "Bank statement reviewed", status: "pending" },
      { label: "Risk scoring complete", status: "pending" },
      { label: "Final decision pending", status: "pending" },
    ],
  },
  "APP-2026-002": {
    buyer: "EuroCocoa Trading GmbH",
    tradeValueNaira: 128_000_000,
    quantity: "80 MT",
    deliveryLocation: "Lagos Port, Apapa",
    expectedDelivery: "2026-06-30",
    paymentTerms: "Letter of credit at sight",
    purposeOfFunds: "Export financing for cocoa shipment to an EU buyer",
    profitabilityDeclaration: "18% gross margin declared",
    traderComments: "Repeat buyer — third shipment this year.",
    documentsCount: 6,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "complete" },
      { label: "Required documents complete", status: "complete" },
      { label: "Bank statement reviewed", status: "complete" },
      { label: "Risk scoring complete", status: "pending" },
      { label: "Final decision pending", status: "pending" },
    ],
  },
  "APP-2026-003": {
    buyer: "Al-Rashid Commodities",
    tradeValueNaira: 30_000_000,
    quantity: "150 MT",
    deliveryLocation: "Kano Warehouse, Kano State",
    expectedDelivery: "2026-06-10",
    paymentTerms: "Net 45 days",
    purposeOfFunds: "Receivable financing against a confirmed sesame export order",
    profitabilityDeclaration: "Not yet declared",
    traderComments: "Awaiting updated CAC documents before KYB can be finalized.",
    documentsCount: 2,
    readiness: [
      { label: "Trader profile complete", status: "pending" },
      { label: "KYB review complete", status: "pending" },
      { label: "Required documents complete", status: "missing" },
      { label: "Bank statement reviewed", status: "pending" },
      { label: "Risk scoring complete", status: "pending" },
      { label: "Final decision pending", status: "pending" },
    ],
  },
  "APP-2026-004": {
    buyer: "PalmCo West Africa",
    tradeValueNaira: 70_000_000,
    quantity: "300 MT",
    deliveryLocation: "Port Harcourt Terminal",
    expectedDelivery: "2026-06-05",
    paymentTerms: "Net 30 days",
    purposeOfFunds: "Purchase order financing for palm oil procurement",
    profitabilityDeclaration: "15% gross margin declared",
    traderComments: "Long-standing buyer relationship — low execution risk.",
    documentsCount: 7,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "complete" },
      { label: "Required documents complete", status: "complete" },
      { label: "Bank statement reviewed", status: "complete" },
      { label: "Risk scoring complete", status: "complete" },
      { label: "Final decision pending", status: "complete" },
    ],
  },
  "APP-2026-005": {
    buyer: "Sahel Grain Exports",
    tradeValueNaira: 85_000_000,
    quantity: "500 MT",
    deliveryLocation: "Kaduna Warehouse",
    expectedDelivery: "2026-05-30",
    paymentTerms: "Net 60 days",
    purposeOfFunds: "Export financing for sorghum shipment",
    profitabilityDeclaration: "4% gross margin declared",
    traderComments: "Buyer contract could not be independently verified.",
    documentsCount: 3,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "missing" },
      { label: "Required documents complete", status: "missing" },
      { label: "Bank statement reviewed", status: "complete" },
      { label: "Risk scoring complete", status: "complete" },
      { label: "Final decision pending", status: "complete" },
    ],
  },
  "APP-2026-006": {
    buyer: "Continental Nuts Ltd",
    tradeValueNaira: 37_000_000,
    quantity: "200 MT",
    deliveryLocation: "Lagos Warehouse",
    expectedDelivery: "2026-07-01",
    paymentTerms: "Net 30 days",
    purposeOfFunds: "Receivable financing against a groundnut export order",
    profitabilityDeclaration: "Not yet declared",
    traderComments: "New application, pending initial review.",
    documentsCount: 1,
    readiness: [
      { label: "Trader profile complete", status: "pending" },
      { label: "KYB review complete", status: "pending" },
      { label: "Required documents complete", status: "missing" },
      { label: "Bank statement reviewed", status: "pending" },
      { label: "Risk scoring complete", status: "pending" },
      { label: "Final decision pending", status: "pending" },
    ],
  },
  "APP-2026-007": {
    buyer: "Sahel Millet Processors",
    tradeValueNaira: 55_000_000,
    quantity: "260 MT",
    deliveryLocation: "Sokoto Warehouse",
    expectedDelivery: "2026-06-20",
    paymentTerms: "Net 45 days",
    purposeOfFunds: "Purchase order financing for millet procurement",
    profitabilityDeclaration: "10% gross margin declared",
    traderComments: "Standard seasonal application, consistent with prior cycles.",
    documentsCount: 4,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "complete" },
      { label: "Required documents complete", status: "missing" },
      { label: "Bank statement reviewed", status: "pending" },
      { label: "Risk scoring complete", status: "pending" },
      { label: "Final decision pending", status: "pending" },
    ],
  },
  "APP-2026-008": {
    buyer: "AfriStarch Processing",
    tradeValueNaira: 19_500_000,
    quantity: "400 MT",
    deliveryLocation: "Owerri Warehouse",
    expectedDelivery: "2026-07-10",
    paymentTerms: "Net 30 days",
    purposeOfFunds: "Export financing for cassava-derived starch shipment",
    profitabilityDeclaration: "Not yet declared",
    traderComments: "Trader onboarding recently completed.",
    documentsCount: 1,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "pending" },
      { label: "Required documents complete", status: "missing" },
      { label: "Bank statement reviewed", status: "pending" },
      { label: "Risk scoring complete", status: "pending" },
      { label: "Final decision pending", status: "pending" },
    ],
  },
  "APP-2026-009": {
    buyer: "Highland Soy Traders",
    tradeValueNaira: 43_000_000,
    quantity: "210 MT",
    deliveryLocation: "Jos Warehouse",
    expectedDelivery: "2026-06-25",
    paymentTerms: "Net 45 days",
    purposeOfFunds: "Receivable financing against a soybean export order",
    profitabilityDeclaration: "9% gross margin declared",
    traderComments: "Escalated due to elevated buyer concentration risk.",
    documentsCount: 5,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "complete" },
      { label: "Required documents complete", status: "complete" },
      { label: "Bank statement reviewed", status: "pending" },
      { label: "Risk scoring complete", status: "pending" },
      { label: "Final decision pending", status: "pending" },
    ],
  },
  "APP-2026-010": {
    buyer: "TexCo Nigeria Ltd",
    tradeValueNaira: 82_000_000,
    quantity: "350 MT",
    deliveryLocation: "Kaduna Warehouse",
    expectedDelivery: "2026-06-15",
    paymentTerms: "Net 60 days",
    purposeOfFunds: "Purchase order financing for cotton procurement",
    profitabilityDeclaration: "14% gross margin declared",
    traderComments: "Approved after full documentation review.",
    documentsCount: 6,
    readiness: [
      { label: "Trader profile complete", status: "complete" },
      { label: "KYB review complete", status: "complete" },
      { label: "Required documents complete", status: "complete" },
      { label: "Bank statement reviewed", status: "complete" },
      { label: "Risk scoring complete", status: "complete" },
      { label: "Final decision pending", status: "complete" },
    ],
  },
};

/** Looks up the full detail record for the Deal Review Workspace; undefined if the appId doesn't exist. */
export function getDealDetail(appId: string): DealDetail | undefined {
  const application = dealApplications.find((a) => a.appId === appId);
  const detail = detailByAppId[appId];
  if (!application || !detail) return undefined;
  return { ...application, ...detail };
}

export type DealTab = {
  slug: string;
  label: string;
  icon: IconSvgElement;
};

/** The 9 tabs on the Deal Review Workspace. slug "" is the Overview tab (the [appId] index route itself). */
export const dealTabs: DealTab[] = [
  { slug: "", label: "Overview", icon: Briefcase01Icon },
  { slug: "trader-profile", label: "Trader Profile", icon: UserIcon },
  { slug: "documents", label: "Documents", icon: File02Icon },
  { slug: "kyb-status", label: "KYB Status", icon: Shield01Icon },
  { slug: "risk-scoring", label: "Risk Scoring", icon: Chart01Icon },
  { slug: "bank-statement-review", label: "Bank Statement Review", icon: BankIcon },
  { slug: "early-warning-indicators", label: "Early Warning Indicators", icon: AlertCircleIcon },
  { slug: "decision-sign-off", label: "Decision & Sign-off", icon: ClipboardIcon },
  { slug: "deal-memo", label: "Deal Memo", icon: File02Icon },
];
