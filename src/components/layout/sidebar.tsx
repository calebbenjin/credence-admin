"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon } from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { navSections } from "@/components/layout/nav-config";

// No auth yet — stands in for the session user until real auth lands.
const currentUser = {
  initials: "AO",
  name: "Admin Officer",
  role: "Trade Desk",
};

// "/" only matches the exact root (Command Centre); every other route also
// highlights on its own sub-paths (e.g. /deal-origination/123).
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Always-dark app sidebar shared by every route under `(dashboard)`.
 * Data-driven from `navSections` (nav-config.ts) — client component because
 * it needs `usePathname` for active-link highlighting and local state for
 * the collapse toggle.
 *
 * When collapsed, nav items render icon-only and swap their visible label
 * for a `Tooltip` (via Base UI's `render` prop, not Radix's `asChild`).
 */
export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-white/5 bg-[#0C1A2E] transition-[width] duration-200",
        collapsed ? "w-19" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 px-4 pt-5 pb-6",
          collapsed && "justify-center px-0",
        )}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M12 2 L21 7 L21 17 L12 22 L3 17 L3 7 Z"
              fill="white"
              fillOpacity={0.9}
            />
            <path d="M12 2 L21 7 L12 12 L3 7 Z" fill="#f97316" />
          </svg>
        </div>
        {!collapsed && (
          <>
            <span className="truncate text-base font-semibold text-white">
              Credence
            </span>
            <Badge
              variant="outline"
              className="ml-auto border-blue-400/40 bg-blue-500/10 text-blue-300"
            >
              Admin
            </Badge>
          </>
        )}
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {navSections.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <p className="px-2 pb-1.5 text-[0.65rem] font-medium tracking-wider text-slate-500 uppercase">
                {section.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(pathname, item.href);
                const link = (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                      collapsed && "justify-center px-0 py-3.5",
                      active
                        ? "bg-[#1E3A8A] text-white py-3.5 border-l-2 border-[#849EE5]"
                        : "text-slate-400 hover:bg-white/5 hover:text-slate-200",
                    )}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={18}
                      strokeWidth={2}
                      className="shrink-0"
                    />
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </Link>
                );

                if (!collapsed) {
                  return <li key={item.href}>{link}</li>;
                }

                return (
                  <li key={item.href}>
                    <Tooltip>
                      <TooltipTrigger render={link} />
                      <TooltipContent side="right">{item.label}</TooltipContent>
                    </Tooltip>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/5 px-3 py-3">
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className={cn(
            "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-slate-400 hover:bg-white/5 hover:text-slate-200",
            collapsed && "justify-center px-0",
          )}
        >
          <HugeiconsIcon
            icon={ChevronLeftIcon}
            size={16}
            strokeWidth={2}
            className={cn("transition-transform", collapsed && "rotate-180")}
          />
          {!collapsed && "Collapse"}
        </button>

        <div
          className={cn(
            "mt-2 flex items-center gap-2.5 px-2.5 py-1.5",
            collapsed && "justify-center px-0",
          )}
        >
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarFallback className="bg-indigo-600 text-xs text-white">
              {currentUser.initials}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {currentUser.name}
              </p>
              <p className="truncate text-xs text-slate-500">
                {currentUser.role}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
