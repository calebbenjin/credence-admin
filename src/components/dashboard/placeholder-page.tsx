import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import { ConstructionIcon } from "@hugeicons/core-free-icons";

import { DashboardHeader } from "@/components/layout/dashboard-header";
import { PageTransition } from "@/components/dashboard/page-transition";
import { Card } from "@/components/ui/card";

type PlaceholderPageProps = {
  title: string;
  subtitle: string;
  icon?: IconSvgElement;
};

/**
 * Stub screen for a nav route that doesn't have a real feature built yet
 * (see nav-config.ts). Renders the same header/transition chrome a real
 * page would, so swapping this out for the real feature later is a
 * drop-in replacement — nothing else about the route changes.
 */
export function PlaceholderPage({ title, subtitle, icon = ConstructionIcon }: PlaceholderPageProps) {
  return (
    <>
      <DashboardHeader title={title} subtitle={subtitle} notificationCount={4} />
      <PageTransition>
        <main className="flex flex-1 items-center justify-center p-6">
          <Card className="max-w-sm items-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
              <HugeiconsIcon icon={icon} size={22} strokeWidth={2} />
            </div>
            <p className="text-sm font-medium text-foreground">{title} is coming soon</p>
            <p className="text-sm text-muted-foreground">
              This section isn&apos;t built yet — check back once it&apos;s wired up.
            </p>
          </Card>
        </main>
      </PageTransition>
    </>
  );
}
