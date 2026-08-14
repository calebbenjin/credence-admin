"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle01Icon, ClipboardIcon, Download01Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildDealMemo } from "@/features/deal-review/deal-memo/data";

const financierBadgeTone: Record<string, "good" | "warning" | "secondary"> = {
  Complete: "good",
  Approve: "good",
  Pending: "warning",
  Incomplete: "warning",
};

/**
 * Deal Memo tab — the memo is generated client-side from the other tabs'
 * real data (see deal-memo/data.ts) rather than a separate hand-written
 * copy, so "Generate" produces something consistent with what the rest of
 * the workspace shows for this deal. No AI/export backend exists yet, so
 * Export PDF / Publish to Financier Portal stay visual-only.
 */
export function DealMemoTab({ appId }: { appId: string }) {
  const [generated, setGenerated] = useState(false);
  const memo = generated ? buildDealMemo(appId) : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-foreground">Deal Memo — {appId}</h2>
          <Badge variant="info" className="bg-violet-500/10 text-violet-700">
            AI-assisted memo — Phase 2 / Beta
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setGenerated(true)}>
            <HugeiconsIcon icon={ClipboardIcon} size={14} data-icon="inline-start" />
            Generate Memo
          </Button>
          {/* No export/publish backend yet — these become Server Actions once one exists. */}
          <Button variant="outline" size="sm" disabled={!memo}>
            <HugeiconsIcon icon={Download01Icon} size={14} data-icon="inline-start" />
            Export PDF
          </Button>
          <Button size="sm" className="bg-indigo-600 text-white hover:bg-indigo-600/90" disabled={!memo}>
            <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} data-icon="inline-start" />
            Publish to Financier Portal
          </Button>
        </div>
      </div>

      {!memo ? (
        <Card className="items-center gap-3 p-16 text-center">
          <HugeiconsIcon icon={ClipboardIcon} size={32} className="text-muted-foreground/40" />
          <p className="text-sm font-semibold text-foreground">Deal memo not yet generated</p>
          <p className="max-w-md text-sm text-muted-foreground">
            Complete the review tabs and click Generate Memo to create a structured deal memo from the review data.
          </p>
          <Button className="mt-2 bg-indigo-600 text-white hover:bg-indigo-600/90" onClick={() => setGenerated(true)}>
            <HugeiconsIcon icon={ClipboardIcon} size={15} data-icon="inline-start" />
            Generate Deal Memo
          </Button>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {memo.sections.map((section) => (
            <Card key={section.heading} className="gap-1.5 p-5">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{section.heading}</p>
              <p className="text-sm text-foreground">{section.body}</p>
            </Card>
          ))}

          <Card className="gap-3 p-5">
            <div className="flex items-center gap-2">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Financier Risk Summary Preview
              </p>
              <Badge variant="info">Financier View</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              This simplified view is shared with financiers after approval. Raw scores, admin notes, and scoring
              formulas are not exposed.
            </p>
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {memo.financierFields.map((field) => (
                <div key={field.label} className="flex items-center justify-between py-2 text-sm">
                  <span className="text-muted-foreground">{field.label}</span>
                  {field.badge ? (
                    <Badge variant={financierBadgeTone[field.value] ?? "secondary"}>{field.value}</Badge>
                  ) : (
                    <span className="font-medium text-foreground">{field.value}</span>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
