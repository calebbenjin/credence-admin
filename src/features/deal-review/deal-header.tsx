import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Flag01Icon, SentIcon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { appStatusTone, kybTone, riskFlagTone } from "@/features/deal-queue/data";
import { formatNaira } from "@/lib/utils";
import type { DealDetail } from "@/features/deal-review/data";

/** Same badge tone the queue table uses per status, mirrored here for the risk-review chip. */
const riskReviewTone = {
  "Not Started": "secondary",
  "In Review": "info",
  Completed: "good",
  Pending: "warning",
} as const;

/**
 * Back-link + summary hero card at the top of the Deal Review Workspace —
 * the identity strip every tab shares (lives in the [appId] layout, not
 * per-tab, so it doesn't remount when switching tabs).
 */
export function DealHeader({ detail }: { detail: DealDetail }) {
  return (
    <div className="p-6 pb-0">
      <Link href="/deal-origination" className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600">
        <HugeiconsIcon icon={ArrowLeft01Icon} size={15} />
        Back to Dashboard
      </Link>

      <Card className="mt-4 flex-row flex-wrap items-start justify-between gap-4 p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-semibold text-blue-700">{detail.appId}</span>
            <span className="text-lg font-semibold text-foreground">{detail.traderName}</span>
            <Badge variant="info">{detail.instrument}</Badge>
            <Badge variant="outline" className="border-none bg-amber-100 text-amber-800">
              {detail.commodity}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatNaira(detail.amountNaira)} requested · Trade: {formatNaira(detail.tradeValueNaira)}
            <span className="mx-2">·</span>
            Buyer: {detail.buyer}
            <span className="mx-2">·</span>
            Submitted: {detail.submittedDate}
            <span className="mx-2">·</span>
            Officer: {detail.assignedOfficer ?? "Unassigned"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant={appStatusTone[detail.appStatus]}>{detail.appStatus}</Badge>
            <Badge variant={kybTone[detail.kyb]}>KYB: {detail.kyb}</Badge>
            <Badge variant={riskReviewTone[detail.riskReview]}>{detail.riskReview}</Badge>
            <Badge variant={riskFlagTone[detail.riskFlag]}>Risk: {detail.riskFlag}</Badge>
          </div>
        </div>

        <div className="flex shrink-0 gap-2">
          {/* No workflow wired yet — these become Server Actions once one exists. */}
          <Button variant="outline">
            <HugeiconsIcon icon={SentIcon} size={15} data-icon="inline-start" />
            Request Info
          </Button>
          <Button className="bg-status-critical text-white hover:bg-status-critical/90">
            <HugeiconsIcon icon={Flag01Icon} size={15} data-icon="inline-start" />
            Escalate
          </Button>
        </div>
      </Card>
    </div>
  );
}
