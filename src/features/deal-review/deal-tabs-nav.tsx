"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";

import { cn } from "@/lib/utils";
import { dealTabs } from "@/features/deal-review/data";

/** Tab bar for the Deal Review Workspace — active tab is derived from the URL, not local state, so it's shareable/bookmarkable per tab. */
export function DealTabsNav({ appId, documentsCount }: { appId: string; documentsCount: number }) {
  const pathname = usePathname();
  const basePath = `/deal-origination/${appId}`;

  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-border px-6">
      {dealTabs.map((tab) => {
        const href = tab.slug ? `${basePath}/${tab.slug}` : basePath;
        const active = pathname === href;

        return (
          <Link
            key={tab.slug}
            href={href}
            className={cn(
              "flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-3 text-sm font-medium whitespace-nowrap",
              active
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <HugeiconsIcon icon={tab.icon} size={15} />
            {tab.label}
            {tab.slug === "documents" && documentsCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-status-critical px-1 text-[0.65rem] font-medium text-white">
                {documentsCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
