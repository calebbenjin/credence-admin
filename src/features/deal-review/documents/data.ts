export type DocumentStatus = "Verified" | "Pending Review" | "Rejected" | "Missing" | "Submitted";

export type DocumentItem = {
  id: string;
  name: string;
  required: boolean;
  status: DocumentStatus;
  uploadedDate?: string;
  fileType?: string;
  fileSize?: string;
  reviewedBy?: string;
  /** e.g. a rejection reason, shown in red under the row. */
  note?: string;
};

export type DocumentGroup = {
  name: string;
  items: DocumentItem[];
};

const defaultGroups: DocumentGroup[] = [
  {
    name: "Trader KYB Pack",
    items: [
      { id: "cac-certificate", name: "CAC Certificate", required: true, status: "Missing" },
      { id: "co7-form", name: "CO7 Form", required: true, status: "Missing" },
      { id: "bank-statements", name: "Bank Statements (6 Months)", required: true, status: "Missing" },
      { id: "utility-bill", name: "Utility Bill", required: true, status: "Missing" },
      { id: "offtaker-agreement", name: "Offtaker Agreement", required: true, status: "Missing" },
    ],
  },
  {
    name: "Deal Documents",
    items: [
      { id: "purchase-order", name: "Purchase Order Document", required: true, status: "Missing" },
      { id: "commodity-spec", name: "Commodity Specification Sheet", required: true, status: "Missing" },
      { id: "buyer-contact", name: "Buyer Contact Confirmation", required: true, status: "Missing" },
      { id: "proforma-invoice", name: "Proforma Invoice", required: false, status: "Missing" },
    ],
  },
  {
    name: "Credit Analysis",
    items: [
      { id: "credit-analysis-report", name: "Credit Analysis Report", required: true, status: "Missing" },
      { id: "financial-projections", name: "Financial Projections", required: false, status: "Missing" },
    ],
  },
  {
    name: "Compliance Documents",
    items: [
      { id: "compliance-declaration", name: "Compliance Declaration", required: true, status: "Missing" },
      { id: "firs-tax-clearance", name: "FIRS Tax Clearance Certificate", required: true, status: "Missing" },
    ],
  },
  {
    name: "Legal / Security Documents",
    items: [
      { id: "legal-agreement", name: "Legal Agreement / Trade Facility", required: true, status: "Missing" },
      { id: "insurance-policy", name: "Insurance Policy Document", required: false, status: "Missing" },
    ],
  },
  {
    name: "Field Evidence / Monitoring",
    items: [
      { id: "field-inspection-report", name: "Field Inspection Report", required: false, status: "Missing" },
      { id: "geo-tagged-evidence", name: "Geo-tagged Evidence Pack", required: false, status: "Missing" },
    ],
  },
];

const groupsByAppId: Record<string, DocumentGroup[]> = {
  "APP-2026-001": [
    {
      name: "Trader KYB Pack",
      items: [
        {
          id: "cac-certificate",
          name: "CAC Certificate",
          required: true,
          status: "Verified",
          uploadedDate: "2026-05-20",
          fileType: "PDF",
          fileSize: "1.2 MB",
          reviewedBy: "Amaka Osei",
        },
        {
          id: "co7-form",
          name: "CO7 Form",
          required: true,
          status: "Verified",
          uploadedDate: "2026-05-20",
          fileType: "PDF",
          fileSize: "840 KB",
          reviewedBy: "Amaka Osei",
        },
        {
          id: "bank-statements",
          name: "Bank Statements (6 Months)",
          required: true,
          status: "Pending Review",
          uploadedDate: "2026-05-20",
          fileType: "PDF",
          fileSize: "3.5 MB",
        },
        {
          id: "utility-bill",
          name: "Utility Bill",
          required: true,
          status: "Rejected",
          uploadedDate: "2026-05-20",
          fileType: "PDF",
          fileSize: "310 KB",
          reviewedBy: "Amaka Osei",
          note: "Bill is expired. Needs replacement.",
        },
        {
          id: "offtaker-agreement",
          name: "Offtaker Agreement",
          required: true,
          status: "Pending Review",
          uploadedDate: "2026-05-20",
          fileType: "PDF",
          fileSize: "520 KB",
        },
      ],
    },
    {
      name: "Deal Documents",
      items: [
        {
          id: "purchase-order",
          name: "Purchase Order Document",
          required: true,
          status: "Submitted",
          uploadedDate: "2026-05-23",
          fileType: "PDF",
          fileSize: "780 KB",
        },
        {
          id: "commodity-spec",
          name: "Commodity Specification Sheet",
          required: true,
          status: "Verified",
          uploadedDate: "2026-05-23",
          fileType: "PDF",
          fileSize: "450 KB",
          reviewedBy: "Amaka Osei",
        },
        { id: "buyer-contact", name: "Buyer Contact Confirmation", required: true, status: "Missing" },
        { id: "proforma-invoice", name: "Proforma Invoice", required: false, status: "Missing" },
      ],
    },
    {
      name: "Credit Analysis",
      items: [
        { id: "credit-analysis-report", name: "Credit Analysis Report", required: true, status: "Missing" },
        { id: "financial-projections", name: "Financial Projections", required: false, status: "Missing" },
      ],
    },
    {
      name: "Compliance Documents",
      items: [
        {
          id: "compliance-declaration",
          name: "Compliance Declaration",
          required: true,
          status: "Submitted",
          uploadedDate: "2026-05-23",
          fileType: "PDF",
          fileSize: "420 KB",
        },
        { id: "firs-tax-clearance", name: "FIRS Tax Clearance Certificate", required: true, status: "Missing" },
      ],
    },
    {
      name: "Legal / Security Documents",
      items: [
        { id: "legal-agreement", name: "Legal Agreement / Trade Facility", required: true, status: "Missing" },
        { id: "insurance-policy", name: "Insurance Policy Document", required: false, status: "Missing" },
      ],
    },
    {
      name: "Field Evidence / Monitoring",
      items: [
        { id: "field-inspection-report", name: "Field Inspection Report", required: false, status: "Missing" },
        { id: "geo-tagged-evidence", name: "Geo-tagged Evidence Pack", required: false, status: "Missing" },
      ],
    },
  ],
};

/** Falls back to the standard checklist template (all not-yet-uploaded) for applications that haven't started document collection. */
export function getDocumentGroups(appId: string): DocumentGroup[] {
  return groupsByAppId[appId] ?? defaultGroups;
}

export type DocumentStats = {
  total: number;
  mandatory: number;
  verified: number;
  missingRequired: number;
  rejected: number;
  completionPct: number;
};

/** All derived from the document list — never hand-maintained, so they can't drift out of sync. */
export function getDocumentStats(groups: DocumentGroup[]): DocumentStats {
  const items = groups.flatMap((g) => g.items);
  const total = items.length;
  const mandatory = items.filter((i) => i.required).length;
  const verified = items.filter((i) => i.status === "Verified").length;
  const missingRequired = items.filter((i) => i.required && i.status === "Missing").length;
  const rejected = items.filter((i) => i.status === "Rejected").length;
  const completionPct = mandatory === 0 ? 0 : Math.round((verified / mandatory) * 100);
  return { total, mandatory, verified, missingRequired, rejected, completionPct };
}
