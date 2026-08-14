import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { InlineBanner } from "@/components/dashboard/inline-banner";
import { cn } from "@/lib/utils";
import {
  dealQualityCriteria,
  getRiskScoringProgress,
  riskLevelLabel,
  riskLevelTone,
  traderRiskCriteria,
  type CriterionTag,
  type ScoringCriterion,
} from "@/features/deal-review/risk-scoring/data";

const tagTone: Record<CriterionTag, "critical" | "warning" | "info"> = {
  Critical: "critical",
  High: "warning",
  Medium: "info",
};

const scoreOptions = ["0", "2", "4", "6", "8", "10"];

const scoreTextToneClass = {
  good: "text-status-good",
  warning: "text-amber-700",
  critical: "text-status-critical",
} as const;

function ScoreTile({ label, score, footnote }: { label: string; score: number | null; footnote: string }) {
  const tone = score === null ? "critical" : riskLevelTone(score);
  const barToneClass = { good: "bg-status-good", warning: "bg-status-warning", critical: "bg-status-critical" }[tone];

  return (
    <Card className="gap-2 p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold text-foreground">
        {score ?? 0}
        <span className="text-sm font-normal text-muted-foreground">/100</span>
      </p>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full", score ? barToneClass : "bg-transparent")}
          style={{ width: `${score ?? 0}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">{footnote}</p>
    </Card>
  );
}

function CriterionRow({ criterion }: { criterion: ScoringCriterion }) {
  return (
    <div className="border-b border-border px-5 py-4 last:border-0">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">{criterion.label}</span>
            <Badge variant={tagTone[criterion.tag]}>{criterion.tag}</Badge>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">{criterion.description}</p>
          {/* No scoring persistence yet — wired once a Server Action exists. */}
          {criterion.hasNote && (
            <Textarea placeholder="Add reviewer note for this criterion..." className="mt-2 min-h-9" />
          )}
        </div>
        <Select>
          <SelectTrigger className="w-36 shrink-0">
            <SelectValue placeholder="Select Score" />
          </SelectTrigger>
          <SelectContent>
            {scoreOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function ScoringSection({
  title,
  weight,
  criteria,
  score,
}: {
  title: string;
  weight: string;
  criteria: ScoringCriterion[];
  score: number;
}) {
  return (
    <Card className="gap-0 p-0">
      <details open className="group/details">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 select-none">
          <span className="text-sm font-semibold text-foreground">
            {title} <span className="ml-1 text-xs font-normal text-muted-foreground">Weight: {weight}</span>
          </span>
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            size={16}
            className="text-muted-foreground transition-transform group-open/details:rotate-180"
          />
        </summary>
        <div className="border-t border-border">
          {criteria.map((criterion) => (
            <CriterionRow key={criterion.label} criterion={criterion} />
          ))}
        </div>
        <div className="flex items-center justify-between bg-muted px-5 py-3">
          <span className="text-sm font-medium text-foreground">{title}</span>
          <span className={cn("text-sm font-semibold", scoreTextToneClass[riskLevelTone(score)])}>
            {score}/100 — {riskLevelLabel(score)}
          </span>
        </div>
      </details>
    </Card>
  );
}

/** Risk Scoring tab: two weighted criteria sections plus the 3 aggregate score tiles. */
export function RiskScoringTab({ appId }: { appId: string }) {
  const progress = getRiskScoringProgress(appId);

  return (
    <div className="flex flex-col gap-6">
      <InlineBanner tone="info">
        Complete all scoring criteria below. The deal score and recommendation will update in real time.
      </InlineBanner>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <ScoreTile
          label="Trader Risk Score"
          score={progress.traderRiskScore}
          footnote={`${progress.traderRiskCriteriaScored}/${traderRiskCriteria.length} criteria`}
        />
        <ScoreTile
          label="Deal Quality Score"
          score={progress.dealQualityScore}
          footnote={`${progress.dealQualityCriteriaScored}/${dealQualityCriteria.length} criteria`}
        />
        <ScoreTile label="Overall Score" score={progress.overallScore} footnote="Pending" />
      </div>

      <ScoringSection
        title="A. Trader Risk Screen"
        weight="40%"
        criteria={traderRiskCriteria}
        score={progress.traderRiskScore}
      />
      <ScoringSection
        title="B. Deal Quality Score"
        weight="60%"
        criteria={dealQualityCriteria}
        score={progress.dealQualityScore}
      />
    </div>
  );
}
