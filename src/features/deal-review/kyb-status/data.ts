import type { KybStatus } from "@/features/deal-queue/data";

export type KybItemStatus = "Verified" | "Rejected" | "Pending Review" | "Submitted";

export type KybVerificationItem = {
  label: string;
  status: KybItemStatus;
};

export type KybTimelineStep = {
  title: string;
  /** null = not reached yet. */
  timestamp: string | null;
  description: string;
  completed: boolean;
};

const itemsByAppId: Record<string, KybVerificationItem[]> = {
  "APP-2026-001": [
    { label: "Company Name Match", status: "Verified" },
    { label: "CAC Registration", status: "Verified" },
    { label: "TIN Verification", status: "Verified" },
    { label: "Director BVN/NIN", status: "Verified" },
    { label: "Utility Bill", status: "Rejected" },
    { label: "Offtaker Agreement", status: "Pending Review" },
    { label: "Bank Statement Availability", status: "Submitted" },
    { label: "Compliance Declaration", status: "Submitted" },
  ],
};

const timelineByAppId: Record<string, KybTimelineStep[]> = {
  "APP-2026-001": [
    {
      title: "KYB Submitted",
      timestamp: "2026-05-20 09:00",
      description: "All initial documents uploaded via Trader Portal",
      completed: true,
    },
    {
      title: "Under Review",
      timestamp: "2026-05-21 10:00",
      description: "Assigned to Amaka Osei for review",
      completed: true,
    },
    {
      title: "Additional Info Requested",
      timestamp: "2026-05-22 14:00",
      description: "Utility bill rejected — replacement requested",
      completed: true,
    },
    {
      title: "Resubmission",
      timestamp: null,
      description: "Awaiting valid utility bill from trader",
      completed: false,
    },
    { title: "Final Approval / Rejection", timestamp: null, description: "Pending", completed: false },
  ],
};

const defaultTimeline = (submittedDate: string): KybTimelineStep[] => [
  { title: "KYB Submitted", timestamp: `${submittedDate} 09:00`, description: "Initial documents uploaded via Trader Portal", completed: true },
  { title: "Under Review", timestamp: null, description: "Awaiting assignment to a compliance officer", completed: false },
  { title: "Final Approval / Rejection", timestamp: null, description: "Pending", completed: false },
];

const itemStatusByKyb: Record<KybStatus, KybItemStatus> = {
  Verified: "Verified",
  Pending: "Pending Review",
  Rejected: "Rejected",
};

export function getKybItems(appId: string, fallbackKyb: KybStatus): KybVerificationItem[] {
  return (
    itemsByAppId[appId] ?? [
      { label: "Company Name Match", status: itemStatusByKyb[fallbackKyb] },
      { label: "CAC Registration", status: itemStatusByKyb[fallbackKyb] },
      { label: "TIN Verification", status: itemStatusByKyb[fallbackKyb] },
      { label: "Director BVN/NIN", status: itemStatusByKyb[fallbackKyb] },
      { label: "Utility Bill", status: itemStatusByKyb[fallbackKyb] },
      { label: "Offtaker Agreement", status: itemStatusByKyb[fallbackKyb] },
      { label: "Bank Statement Availability", status: "Submitted" },
      { label: "Compliance Declaration", status: "Submitted" },
    ]
  );
}

export function getKybTimeline(appId: string, submittedDate: string): KybTimelineStep[] {
  return timelineByAppId[appId] ?? defaultTimeline(submittedDate);
}
