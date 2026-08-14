import { HugeiconsIcon } from "@hugeicons/react";
import { Alert02Icon } from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";

const toneClasses = {
  warning: "bg-status-warning/10 text-amber-800",
  critical: "bg-status-critical/10 text-status-critical",
  info: "bg-blue-500/10 text-blue-800",
} as const;

/**
 * Full-width inline callout for gate/status messages within a page (not a
 * toast) — e.g. "mandatory documents missing" or "this deal cannot be
 * approved." Shared by the Documents and Decision & Sign-off tabs.
 */
export function InlineBanner({
  tone,
  children,
}: {
  tone: keyof typeof toneClasses;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex items-start gap-2.5 rounded-lg px-4 py-3 text-sm", toneClasses[tone])}>
      <HugeiconsIcon icon={Alert02Icon} size={16} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
