import {
  Alert02Icon,
  BanknoteIcon,
  Chart03Icon,
  ChartDecreaseIcon,
  Clock01Icon,
  Copy01Icon,
  FileValidationIcon,
  InboxIcon,
  Shield01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

import type { StatCardProps } from "@/components/dashboard/stat-card";

// Mock data typed against the functional spec (see project memory) — swap for
// real reads from src/server/api once the external API contract is known.

export const commandCenterStats: StatCardProps[] = [
  {
    label: "Pending Financing Applications",
    value: 12,
    icon: InboxIcon,
    iconTone: "blue",
    badge: { label: "3 SLA warnings", tone: "warning" },
  },
  {
    label: "KYB Reviews Pending",
    value: 8,
    icon: Shield01Icon,
    iconTone: "green",
    badge: { label: "2 critical", tone: "critical" },
  },
  {
    label: "Active Trades",
    value: 47,
    icon: Chart03Icon,
    iconTone: "blue",
    badge: { label: "3 at risk", tone: "serious" },
  },
  {
    label: "Active Exceptions",
    value: 6,
    icon: Alert02Icon,
    iconTone: "amber",
    badge: { label: "2 unresolved", tone: "critical" },
  },
  {
    label: "SLA Breaches",
    value: 4,
    icon: Clock01Icon,
    iconTone: "red",
    badge: { label: "Needs action", tone: "critical" },
  },
  {
    label: "Pending Document Reviews",
    value: 15,
    icon: FileValidationIcon,
    iconTone: "purple",
    badge: { label: "6 overdue", tone: "serious" },
  },
  {
    label: "Trades At Risk",
    value: 3,
    icon: ChartDecreaseIcon,
    iconTone: "red",
    badge: { label: "Escalated", tone: "critical" },
  },
  {
    label: "Repayments Overdue",
    value: 5,
    icon: BanknoteIcon,
    iconTone: "red",
    badge: { label: "₦12.4M", tone: "critical" },
  },
];

export const quickAccessItems = [
  { title: "Deal Origination Queue", href: "/deal-origination", count: "12 pending", icon: InboxIcon },
  { title: "KYB Review Console", href: "/kyb-review", count: "8 pending", icon: Shield01Icon },
  { title: "Trade Monitoring Board", href: "/trade-monitoring", count: "47 pending", icon: Chart03Icon },
  { title: "Risk & Escalation Centre", href: "/risk-escalation", count: "6 pending", icon: Alert02Icon },
  { title: "Document Management", href: "/document-management", count: "15 pending", icon: Copy01Icon },
  { title: "User Management", href: "/user-management", count: null, icon: UserGroupIcon },
];

export type ActivityResult = "Approved" | "Rejected" | "Escalated" | "Completed" | "Pending";

export const recentActivity: {
  action: string;
  officer: string;
  module: string;
  timestamp: string;
  result: ActivityResult;
}[] = [
  { action: "Application approved", officer: "Chidi Okonkwo", module: "Deal Origination", timestamp: "2026-05-24 14:32", result: "Approved" },
  { action: "KYB rejected — mismatched CAC", officer: "Amaka Nweze", module: "KYB Review", timestamp: "2026-05-24 13:51", result: "Rejected" },
  { action: "Risk case escalated", officer: "Taiwo Adeyemi", module: "Risk & Escalation", timestamp: "2026-05-24 13:20", result: "Escalated" },
  { action: "Trade disbursement confirmed", officer: "Chidi Okonkwo", module: "Trade Monitoring", timestamp: "2026-05-24 12:44", result: "Completed" },
  { action: "Document review requested", officer: "Ngozi Eze", module: "Document Mgmt", timestamp: "2026-05-24 12:10", result: "Pending" },
  { action: "Financier account activated", officer: "Taiwo Adeyemi", module: "Financier Mgmt", timestamp: "2026-05-24 11:50", result: "Completed" },
  { action: "KYB approved with conditions", officer: "Amaka Nweze", module: "KYB Review", timestamp: "2026-05-24 11:12", result: "Approved" },
];

export type AlertSeverity = "Critical" | "High" | "Medium";

export const activeAlerts: {
  title: string;
  severity: AlertSeverity;
  description: string;
  module: string;
}[] = [
  {
    title: "SLA Breach",
    severity: "Critical",
    description: "Application APP-0042 has exceeded 48h review SLA",
    module: "Deal Origination",
  },
  {
    title: "Risk Escalation",
    severity: "High",
    description: "Trade TRD-0018 flagged for elevated buyer concentration risk",
    module: "Risk & Escalation",
  },
  {
    title: "KYB Review Pending",
    severity: "Medium",
    description: "KYB-003 (Kano Grains Ltd) awaiting compliance officer sign-off",
    module: "KYB Review",
  },
  {
    title: "Document Review Required",
    severity: "Medium",
    description: "Export invoice for TRD-0011 requires legal review",
    module: "Document Mgmt",
  },
  {
    title: "Repayment Overdue",
    severity: "High",
    description: "Agro Ventures Ltd repayment of ₦4.2M is 6 days overdue",
    module: "Trade Monitoring",
  },
];
