import type { IconSvgElement } from "@hugeicons/react";
import {
  Activity01Icon,
  Activity03Icon,
  Alert02Icon,
  BankIcon,
  BellIcon,
  Copy01Icon,
  DashboardSquare01Icon,
  Download01Icon,
  Grid2X2Icon,
  InboxIcon,
  PieChartIcon,
  SentIcon,
  Settings01Icon,
  Shield01Icon,
  Task01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

export type NavItem = {
  label: string;
  href: string;
  icon: IconSvgElement;
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

/**
 * Single source of truth for the sidebar's structure. `Sidebar`
 * (src/components/layout/sidebar.tsx) renders this data-driven — add a new
 * section/module here and it shows up in the nav automatically.
 *
 * Every `href` must have a matching `page.tsx` under `src/app/(dashboard)/`
 * (see src/components/dashboard/placeholder-page.tsx for the stub pattern
 * used until a route's real feature is built), otherwise the link 404s.
 */
export const navSections: NavSection[] = [
  {
    label: "Overview",
    items: [{ label: "Command Centre", href: "/", icon: DashboardSquare01Icon }],
  },
  {
    label: "My Work",
    items: [{ label: "My Work Queue", href: "/my-work-queue", icon: Task01Icon }],
  },
  {
    label: "Operations",
    items: [
      { label: "Deal Queue", href: "/deal-origination", icon: InboxIcon },
      { label: "KYB Review Console", href: "/kyb-review", icon: Shield01Icon },
      { label: "Trade Monitoring Board", href: "/trade-monitoring", icon: Activity03Icon },
    ],
  },
  {
    label: "Risk & Compliance",
    items: [{ label: "Risk & Escalation Centre", href: "/risk-escalation", icon: Alert02Icon }],
  },
  {
    label: "Management",
    items: [
      { label: "Financier Management", href: "/financier-management", icon: BankIcon },
      { label: "Document Management", href: "/document-management", icon: Copy01Icon },
      { label: "User Management", href: "/user-management", icon: UserGroupIcon },
      { label: "Roles & Permissions", href: "/roles-permissions", icon: Grid2X2Icon },
    ],
  },
  {
    label: "Insights",
    items: [
      { label: "Reporting & Analytics", href: "/reporting-analytics", icon: PieChartIcon },
      { label: "Notifications Engine", href: "/notifications-engine", icon: SentIcon },
    ],
  },
  {
    label: "Admin",
    items: [
      { label: "Notification Centre", href: "/notification-centre", icon: BellIcon },
      { label: "Integration Status", href: "/integration-status", icon: Activity01Icon },
      { label: "Export Governance", href: "/export-governance", icon: Download01Icon },
      { label: "Admin Settings", href: "/admin-settings", icon: Settings01Icon },
    ],
  },
];
