import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  CancelCircleIcon,
  CheckmarkCircle01Icon,
  Download01Icon,
  EyeIcon,
} from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InlineBanner } from "@/components/dashboard/inline-banner";
import { cn } from "@/lib/utils";
import {
  getDocumentGroups,
  getDocumentStats,
  type DocumentItem,
  type DocumentStatus,
} from "@/features/deal-review/documents/data";

const statusTone: Record<DocumentStatus, "good" | "warning" | "critical" | "info"> = {
  Verified: "good",
  "Pending Review": "warning",
  Rejected: "critical",
  Missing: "critical",
  Submitted: "info",
};

function MiniStat({ value, label, tone = "text-foreground" }: { value: string; label: string; tone?: string }) {
  return (
    <Card className="items-center gap-1 p-4 text-center">
      <span className={cn("text-2xl font-semibold", tone)}>{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </Card>
  );
}

function rowActions(item: DocumentItem) {
  const hasFile = item.status !== "Missing";
  return {
    view: hasFile,
    download: hasFile,
    verify: item.status === "Pending Review" || item.status === "Submitted" || item.status === "Rejected",
    reject: item.status === "Pending Review" || item.status === "Submitted" || item.status === "Verified",
  };
}

/** Documents tab: stat tiles, a mandatory-gate warning, then the checklist grouped by category. */
export function DocumentsTab({ appId }: { appId: string }) {
  const groups = getDocumentGroups(appId);
  const stats = getDocumentStats(groups);
  const gatePassed = stats.missingRequired === 0 && stats.rejected === 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <MiniStat value={String(stats.total)} label="Total Docs" tone="text-blue-600" />
        <MiniStat value={String(stats.mandatory)} label="Mandatory" />
        <MiniStat value={String(stats.verified)} label="Verified" tone="text-status-good" />
        <MiniStat value={String(stats.missingRequired)} label="Missing (Req.)" tone="text-status-critical" />
        <MiniStat value={String(stats.rejected)} label="Rejected" tone="text-status-critical" />
        <MiniStat value={`${stats.completionPct}%`} label="Completion" tone="text-blue-600" />
      </div>

      {!gatePassed && (
        <InlineBanner tone="warning">
          Mandatory document gate not passed. This deal cannot be approved until all required documents are verified
          or formally waived.
        </InlineBanner>
      )}

      {groups.map((group) => {
        const verifiedCount = group.items.filter((i) => i.status === "Verified").length;
        return (
          <Card key={group.name} className="gap-0 p-0">
            <details open className="group/details">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 select-none">
                <span className="text-sm font-semibold text-foreground">
                  {group.name}{" "}
                  <span className="ml-1 text-xs font-normal text-muted-foreground">
                    {verifiedCount}/{group.items.length} verified
                  </span>
                </span>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={16}
                  className="text-muted-foreground transition-transform group-open/details:rotate-180"
                />
              </summary>

              <ul className="divide-y divide-border border-t border-border">
                {group.items.map((item) => {
                  const actions = rowActions(item);
                  return (
                    <li key={item.id} className="flex items-center justify-between gap-4 px-5 py-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{item.name}</span>
                          <Badge variant={item.required ? "critical" : "secondary"}>
                            {item.required ? "Required" : "Optional"}
                          </Badge>
                          <Badge variant={statusTone[item.status]}>{item.status}</Badge>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.uploadedDate
                            ? `Uploaded ${item.uploadedDate} · ${item.fileType} · ${item.fileSize}${
                                item.reviewedBy ? ` · Reviewed by ${item.reviewedBy}` : ""
                              }`
                            : "Not uploaded"}
                        </p>
                        {item.note && <p className="mt-1 text-xs text-status-critical">{item.note}</p>}
                      </div>

                      {/* No document workflow wired yet — these become Server Actions once one exists. */}
                      <div className="flex shrink-0 items-center gap-1.5">
                        {actions.view && (
                          <Button variant="ghost" size="icon-sm" aria-label={`View ${item.name}`}>
                            <HugeiconsIcon icon={EyeIcon} size={14} className="text-blue-600" />
                          </Button>
                        )}
                        {actions.download && (
                          <Button variant="ghost" size="icon-sm" aria-label={`Download ${item.name}`}>
                            <HugeiconsIcon icon={Download01Icon} size={14} className="text-blue-600" />
                          </Button>
                        )}
                        {actions.verify && (
                          <Button variant="ghost" size="icon-sm" aria-label={`Verify ${item.name}`}>
                            <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-status-good" />
                          </Button>
                        )}
                        {actions.reject && (
                          <Button variant="ghost" size="icon-sm" aria-label={`Reject ${item.name}`}>
                            <HugeiconsIcon icon={CancelCircleIcon} size={14} className="text-status-critical" />
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          Waive
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </details>
          </Card>
        );
      })}
    </div>
  );
}
