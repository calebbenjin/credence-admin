// Mock data typed against the functional spec (see project memory) — swap
// for a real read from src/server/api once the external API contract is
// known. Assignee is hardcoded to the mock session user for now (no auth).

export type TaskPriority = "Critical" | "High" | "Medium" | "Low";
export type TaskStatus = "Overdue" | "In Progress" | "New" | "Waiting for Information" | "Completed";

/** One entry in a task's activity timeline, newest first. */
export type TaskActivityEvent = {
  title: string;
  timestamp: string;
  actor: string;
};

export type WorkQueueTask = {
  taskId: string;
  type: string;
  relatedRecord: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  assignedBy: string;
  lastUpdated: string;
  /** Free-text case note shown in the task detail drawer. */
  notes: string;
  /** Newest-first audit trail shown in the task detail drawer. */
  activityHistory: TaskActivityEvent[];
};

/** Badge tone per priority — Critical/High read as escalating severity, Medium/Low as neutral. */
export const priorityTone: Record<TaskPriority, "critical" | "warning" | "info" | "secondary"> = {
  Critical: "critical",
  High: "warning",
  Medium: "info",
  Low: "secondary",
};

/** Badge tone per status — independent from priority; a task can be high-priority but not yet overdue. */
export const statusTone: Record<TaskStatus, "critical" | "good" | "info" | "warning" | "secondary"> = {
  Overdue: "critical",
  "In Progress": "good",
  New: "info",
  "Waiting for Information": "warning",
  Completed: "secondary",
};

export const myWorkQueueTasks: WorkQueueTask[] = [
  {
    taskId: "TSK-001",
    type: "Financing Application Review",
    relatedRecord: "APP-0042 — Agro Ventures Ltd",
    priority: "Critical",
    status: "Overdue",
    dueDate: "2026-05-22",
    assignedBy: "Supervisor Okafor",
    lastUpdated: "2026-05-24",
    notes: "Application has exceeded SLA. Awaiting credit memo sign-off.",
    activityHistory: [
      { title: "SLA breach flagged", timestamp: "2026-05-24 09:12", actor: "System" },
      { title: "Task assigned", timestamp: "2026-05-22 16:00", actor: "Supervisor Okafor" },
    ],
  },
  {
    taskId: "TSK-002",
    type: "KYB Review",
    relatedRecord: "KYB-003 — Kano Grains Ltd",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-05-25",
    assignedBy: "Compliance Lead",
    lastUpdated: "2026-05-24",
    notes: "Cross-referencing CAC number against the registry before sign-off.",
    activityHistory: [
      { title: "CAC registry check started", timestamp: "2026-05-24 10:05", actor: "Amaka Nweze" },
      { title: "Task assigned", timestamp: "2026-05-23 09:00", actor: "Compliance Lead" },
    ],
  },
  {
    taskId: "TSK-003",
    type: "Risk Case Review",
    relatedRecord: "RSK-0018 — TRD-0018",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-05-26",
    assignedBy: "Risk Desk Head",
    lastUpdated: "2026-05-24",
    notes: "Reviewing logistics delay flag raised against trade TRD-0018.",
    activityHistory: [
      { title: "Logistics delay flag reviewed", timestamp: "2026-05-24 11:30", actor: "Taiwo Adeyemi" },
      { title: "Task assigned", timestamp: "2026-05-23 08:15", actor: "Risk Desk Head" },
    ],
  },
  {
    taskId: "TSK-004",
    type: "Document Review",
    relatedRecord: "DOC-0091 — Export Invoice TRD-0011",
    priority: "Medium",
    status: "New",
    dueDate: "2026-05-27",
    assignedBy: "Legal Officer",
    lastUpdated: "2026-05-24",
    notes: "Export invoice pending legal review before disbursement can proceed.",
    activityHistory: [
      { title: "Task assigned", timestamp: "2026-05-24 08:00", actor: "Legal Officer" },
    ],
  },
  {
    taskId: "TSK-005",
    type: "User Account Review",
    relatedRecord: "USR-0104 — Delta Produce Ltd",
    priority: "Medium",
    status: "Waiting for Information",
    dueDate: "2026-05-28",
    assignedBy: "Compliance Lead",
    lastUpdated: "2026-05-23",
    notes: "Awaiting updated ownership documents from Delta Produce Ltd.",
    activityHistory: [
      { title: "More information requested", timestamp: "2026-05-23 14:20", actor: "Compliance Lead" },
      { title: "Task assigned", timestamp: "2026-05-22 09:00", actor: "Compliance Lead" },
    ],
  },
  {
    taskId: "TSK-006",
    type: "Financing Application Review",
    relatedRecord: "APP-0039 — GreenHarvest Co.",
    priority: "Low",
    status: "Completed",
    dueDate: "2026-05-23",
    assignedBy: "Supervisor Okafor",
    lastUpdated: "2026-05-23",
    notes: "Approved and disbursed.",
    activityHistory: [
      { title: "Task completed", timestamp: "2026-05-23 17:40", actor: "Supervisor Okafor" },
      { title: "Task assigned", timestamp: "2026-05-21 09:00", actor: "Supervisor Okafor" },
    ],
  },
];
