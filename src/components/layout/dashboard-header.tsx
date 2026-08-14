"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { BellIcon, Logout04Icon, Refresh01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import { GlobalSearch } from "@/components/layout/global-search";

type DashboardHeaderProps = {
  /** Page title shown top-left — each page under (dashboard) supplies its own. */
  title: string;
  /** Optional one-line description under the title. */
  subtitle?: string;
  /** Badge count on the bell icon; 0 or omitted hides the badge. */
  notificationCount?: number;
  /**
   * Replaces the default "Refresh" button — e.g. Deal Queue shows "Export"
   * here instead. Notifications and Exit Admin stay constant across every
   * page since those are genuinely global, not per-page actions.
   */
  actions?: React.ReactNode;
};

/**
 * Shared top bar for every dashboard page: title/subtitle on the left,
 * global chrome (search, notifications, a page-specific action, exit admin)
 * on the right.
 *
 * Rendered per-page (not in the shared layout) so each route can set its
 * own title/subtitle — Next.js layouts don't get per-page props without
 * parallel routes, so this component is the simpler alternative.
 */
export function DashboardHeader({ title, subtitle, notificationCount = 0, actions }: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-border bg-background px-6 py-4">
      <div>
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <GlobalSearch />

        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <HugeiconsIcon icon={BellIcon} size={17} />
          {notificationCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-status-critical px-1 text-[0.6rem] font-medium text-white">
              {notificationCount}
            </span>
          )}
        </Button>

        {actions ?? (
          <Button variant="ghost" size="sm">
            <HugeiconsIcon icon={Refresh01Icon} size={15} data-icon="inline-start" />
            Refresh
          </Button>
        )}

        <Button variant="ghost" size="sm">
          <HugeiconsIcon icon={Logout04Icon} size={15} data-icon="inline-start" />
          Exit Admin
        </Button>
      </div>
    </header>
  );
}
