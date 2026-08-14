import { formatNaira } from "@/lib/utils";
import type { KybStatus } from "@/features/deal-queue/data";
import { getDealDetail } from "@/features/deal-review/data";
import { getTraderProfile } from "@/features/deal-review/trader-profile/data";
import { getDocumentGroups } from "@/features/deal-review/documents/data";
import { getKybItems } from "@/features/deal-review/kyb-status/data";
import { getBsaSummary } from "@/features/deal-review/bank-statement/data";
import { getDecisionSignals } from "@/features/deal-review/decision-signoff/data";

export type MemoSection = {
  heading: string;
  body: string;
};

export type FinancierField = {
  label: string;
  value: string;
  badge?: boolean;
};

export type DealMemo = {
  sections: MemoSection[];
  financierFields: FinancierField[];
};

function kybSummarySentence(appId: string, kyb: KybStatus) {
  const items = getKybItems(appId, kyb);
  const rejected = items.filter((i) => i.status === "Rejected").map((i) => i.label);
  const pending = items.filter((i) => i.status === "Pending Review").map((i) => i.label);
  const verifiedCount = items.filter((i) => i.status === "Verified").length;

  const parts = [`KYB Status: ${kyb}.`];
  if (verifiedCount > 0) parts.push(`${verifiedCount} of ${items.length} verification items confirmed.`);
  rejected.forEach((label) => parts.push(`${label} rejected.`));
  pending.forEach((label) => parts.push(`${label} pending review.`));
  return parts.join(" ");
}

function bankStatementSentence(appId: string) {
  const bsa = getBsaSummary(appId);
  if (bsa.status === "Not Yet Reviewed") {
    return "Bank statement analysis not yet started.";
  }
  const flagNote =
    bsa.redFlagsIdentified === 0
      ? "No critical red flags identified at this stage."
      : `${bsa.redFlagsIdentified} red flag(s) identified — see Bank Statement Review for detail.`;
  return `Bank statement analysis in progress. ${flagNote} Review to be completed by assigned credit officer.`;
}

/**
 * Builds the "AI-assisted" deal memo entirely from the other tabs' real
 * data (deal detail, trader profile, documents, KYB, decision signals) —
 * there's no separate hand-written memo per application, so it stays in
 * sync automatically and works for any deal, not just the one mocked in
 * detail.
 */
export function buildDealMemo(appId: string): DealMemo | null {
  const detail = getDealDetail(appId);
  if (!detail) return null;

  const profile = getTraderProfile(appId);
  const docGroups = getDocumentGroups(appId);
  const { gates, scoringComplete, docStats } = getDecisionSignals(appId, detail.kyb);

  const kybPack = docGroups.find((g) => g.name === "Trader KYB Pack");
  const dealDocs = docGroups.find((g) => g.name === "Deal Documents");
  const kybPackVerified = kybPack?.items.filter((i) => i.status === "Verified").length ?? 0;
  const dealDocsVerified = dealDocs?.items.filter((i) => i.status === "Verified").length ?? 0;
  const missingRequiredNames = docGroups
    .flatMap((g) => g.items)
    .filter((i) => i.required && i.status === "Missing")
    .map((i) => i.name)
    .slice(0, 3);

  const canApprove = gates.length === 0;
  const documentsComplete = docStats.missingRequired === 0 && docStats.rejected === 0;

  const sections: MemoSection[] = [
    {
      heading: "Executive Summary",
      body: `This memo documents the credit review for ${detail.traderName} (${detail.appId}), a ${detail.instrument} application for ${formatNaira(detail.amountNaira)} to facilitate the purchase and export of ${detail.quantity} of ${detail.commodity} to ${detail.buyer}.`,
    },
    {
      heading: "Trader Background",
      body: `${profile.businessName} is ${/^[aeiou]/i.test(profile.businessType) ? "an" : "a"} ${profile.businessType.toLowerCase()} company incorporated in ${profile.yearIncorporated} (${profile.rcNumber}), specializing in ${profile.tradeProfile.charAt(0).toLowerCase()}${profile.tradeProfile.slice(1)}.`,
    },
    {
      heading: "Deal Overview",
      body: `Financing Type: ${detail.instrument}. Commodity: ${detail.commodity}. Quantity: ${detail.quantity}. Buyer: ${detail.buyer}. Expected delivery: ${detail.expectedDelivery}. Trade value: ${formatNaira(detail.tradeValueNaira)}.`,
    },
    {
      heading: "Document Verification Summary",
      body: `Trader KYB Pack: ${kybPackVerified}/${kybPack?.items.length ?? 0} verified. Deal Documents: ${dealDocsVerified}/${dealDocs?.items.length ?? 0} verified.${
        missingRequiredNames.length > 0 ? ` Critical missing documents include: ${missingRequiredNames.join(", ")}.` : " No critical documents are missing."
      }`,
    },
    { heading: "KYB Summary", body: kybSummarySentence(appId, detail.kyb) },
    { heading: "Bank Statement Review Summary", body: bankStatementSentence(appId) },
    {
      heading: "Risk Score Summary",
      body: `Overall Score: ${scoringComplete ? "Graded" : "Pending"}. Grade: —. Risk Level: ${scoringComplete ? "Graded" : "Pending"}.`,
    },
    { heading: "Recommendation", body: canApprove ? "Approve" : "Pending" },
    { heading: "Final Decision", body: "Pending — to be completed in Decision & Sign-off tab." },
  ];

  const financierFields: FinancierField[] = [
    { label: "Risk Grade", value: "—" },
    { label: "Deal Type", value: detail.instrument },
    { label: "Commodity", value: detail.commodity },
    { label: "Requested Amount", value: formatNaira(detail.amountNaira) },
    { label: "Buyer Verification", value: "Pending", badge: true },
    { label: "Document Status", value: documentsComplete ? "Complete" : "Incomplete", badge: true },
    { label: "Credence Recommendation", value: canApprove ? "Approve" : "Pending", badge: true },
  ];

  return { sections, financierFields };
}
