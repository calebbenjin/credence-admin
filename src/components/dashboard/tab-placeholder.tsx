import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

import { Card } from "@/components/ui/card";

/**
 * Stub content for a tab within a detail workspace (e.g. Deal Review
 * Workspace) that isn't built yet. Lighter than `PlaceholderPage` — no
 * header of its own, since the surrounding layout already renders one.
 */
export function TabPlaceholder({ label, icon }: { label: string; icon: IconSvgElement }) {
  return (
    <Card className="items-center gap-3 p-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
        <HugeiconsIcon icon={icon} size={22} strokeWidth={2} />
      </div>
      <p className="text-sm font-medium text-foreground">{label} is coming soon</p>
      <p className="text-sm text-muted-foreground">This tab isn&apos;t built yet — check back once it&apos;s wired up.</p>
    </Card>
  );
}
