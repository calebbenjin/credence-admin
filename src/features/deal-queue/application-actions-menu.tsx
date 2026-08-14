import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp01Icon,
  Briefcase01Icon,
  Cancel01Icon,
  CheckmarkCircle01Icon,
  EyeIcon,
  MessageQuestionIcon,
  MoreHorizontalIcon,
  UserAdd01Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DealApplication } from "@/features/deal-queue/data";

const menuItems = [
  { label: "View Application details", icon: EyeIcon, href: (appId: string) => `/deal-origination/${appId}` },
  { label: "Start Risk Review", icon: Briefcase01Icon },
  { label: "Approve", icon: CheckmarkCircle01Icon },
  { label: "Decline", icon: Cancel01Icon, variant: "destructive" as const },
  { label: "Request More Info", icon: MessageQuestionIcon },
  { label: "Assign Officer", icon: UserAdd01Icon },
  { label: "Escalate", icon: ArrowUp01Icon },
];

/**
 * Per-row "..." menu on the Deal Queue table — covers the actions from the
 * functional spec (View, Assign, Approve, Decline, Request More Info) plus
 * Start Risk Review / Escalate. No mutation logic yet: these fire once
 * Server Actions exist over the real API instead of the mock array.
 */
export function ApplicationActionsMenu({ application }: { application: DealApplication }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline" size="icon-sm" aria-label={`More actions for ${application.appId}`} />}
      >
        <HugeiconsIcon icon={MoreHorizontalIcon} size={14} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={4} className="w-56">
        {menuItems.map((item) =>
          item.href ? (
            <DropdownMenuItem key={item.label} render={<Link href={item.href(application.appId)} />}>
              <HugeiconsIcon icon={item.icon} size={14} className="mr-2 text-gray-600" />
              {item.label}
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem key={item.label} variant={item.variant}>
              <HugeiconsIcon icon={item.icon} size={14} className="mr-2 text-gray-600" />
              {item.label}
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
