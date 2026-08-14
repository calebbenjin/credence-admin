import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { quickAccessItems } from "@/features/command-center/data";

/** Grid of shortcut cards linking into each operational module's route. */
export function QuickAccess() {
  return (
    <section>
      <h2 className="mb-3 text-base font-semibold text-foreground">
        Quick Access
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {quickAccessItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="h-full gap-4 p-4 transition-shadow hover:shadow-md shadow-sm  ring-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600">
                <HugeiconsIcon icon={item.icon} size={18} strokeWidth={2} />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3">
                <p className="text-sm font-medium text-foreground">
                  {item.title}
                </p>
                <div className="flex items-center justify-between">
                  {item.count ? (
                    <span className="text-xs font-medium text-blue-600">
                      {item.count}
                    </span>
                  ) : (
                    <span />
                  )}
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={14}
                    className="text-muted-foreground"
                  />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
