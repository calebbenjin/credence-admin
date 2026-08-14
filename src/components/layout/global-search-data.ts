import {
  Activity03Icon,
  Alert02Icon,
  InboxIcon,
  Shield01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export type SearchResult = {
  id: string;
  title: string;
  subtitle: string;
  /** No per-record detail routes yet — every result links to its module's list page. */
  href: string;
};

export type SearchCategory = {
  label: string;
  icon: IconSvgElement;
  results: SearchResult[];
};

// Mock searchable index, deliberately reusing the same record IDs seeded in
// My Work Queue's mock data (src/features/my-work-queue/data.ts) so the app
// reads as one coherent dataset instead of disconnected screen-by-screen mocks.
export const searchCategories: SearchCategory[] = [
  {
    label: "Trades",
    icon: Activity03Icon,
    results: [
      { id: "CRD-062603-SRG-TOPGRAIN", title: "CRD-062603-SRG-TOPGRAIN", subtitle: "TopGrain Traders — Sorghum", href: "/trade-monitoring" },
      { id: "TRD-0018", title: "TRD-0018", subtitle: "Risk case RSK-0018 — elevated buyer concentration risk", href: "/trade-monitoring" },
      { id: "TRD-0011", title: "TRD-0011", subtitle: "Export invoice pending legal review", href: "/trade-monitoring" },
    ],
  },
  {
    label: "Applications",
    icon: InboxIcon,
    results: [
      { id: "APP-0042", title: "APP-0042", subtitle: "Agro Ventures Ltd — Critical, overdue review", href: "/deal-origination" },
      { id: "APP-0039", title: "APP-0039", subtitle: "GreenHarvest Co. — Completed", href: "/deal-origination" },
    ],
  },
  {
    label: "KYB Records",
    icon: Shield01Icon,
    results: [
      { id: "KYB-003", title: "KYB-003", subtitle: "Kano Grains Ltd — CAC registry check in progress", href: "/kyb-review" },
    ],
  },
  {
    label: "Users",
    icon: UserGroupIcon,
    results: [
      { id: "USR-0104", title: "Delta Produce Ltd", subtitle: "Trader — Waiting for Information", href: "/user-management" },
      { id: "USR-agro", title: "Agro Ventures Ltd", subtitle: "Trader", href: "/user-management" },
      { id: "USR-greenharvest", title: "GreenHarvest Co.", subtitle: "Trader", href: "/user-management" },
    ],
  },
  {
    label: "Risk Cases",
    icon: Alert02Icon,
    results: [
      { id: "RSK-0018", title: "RSK-0018", subtitle: "TRD-0018 — elevated buyer concentration risk", href: "/risk-escalation" },
    ],
  },
];
