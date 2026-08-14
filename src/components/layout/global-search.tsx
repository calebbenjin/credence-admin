"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Command as CommandPrimitive } from "cmdk";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { searchCategories } from "@/components/layout/global-search-data";

/**
 * Global "search everything" command palette — opened by clicking the
 * header search trigger or pressing ⌘K/Ctrl+K from anywhere in the app.
 *
 * Filters an in-memory mock index (global-search-data.ts) client-side.
 * Once records come from the real API this should become a debounced
 * Server Action query instead of filtering the whole index in the browser.
 */
export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  // ⌘K / Ctrl+K toggles the palette from anywhere, matching the hint shown
  // on the header trigger.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((isOpen) => !isOpen);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Reset the query each time the palette closes so it starts fresh next open.
  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const filteredCategories = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return searchCategories
      .map((category) => ({
        ...category,
        results: category.results.filter(
          (result) =>
            result.title.toLowerCase().includes(term) || result.subtitle.toLowerCase().includes(term)
        ),
      }))
      .filter((category) => category.results.length > 0);
  }, [query]);

  function goTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative hidden w-64 items-center rounded-md border border-input bg-input/20 py-1.5 pr-12 pl-8 text-left text-xs/relaxed text-muted-foreground transition-colors hover:bg-input/40 sm:flex dark:bg-input/30"
      >
        <HugeiconsIcon
          icon={Search01Icon}
          size={15}
          className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
        />
        Search admin...
        <kbd className="absolute top-1/2 right-2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 text-[0.65rem] text-muted-foreground">
          ⌘K
        </kbd>
      </button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search"
        description="Search across trades, applications, KYB records, users, risk cases, and more."
        className="top-1/4 sm:max-w-xl"
      >
        <Command shouldFilter={false} className="rounded-xl">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3.5">
            <HugeiconsIcon icon={Search01Icon} size={18} className="shrink-0 text-muted-foreground" />
            <CommandPrimitive.Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder="Search trades, applications, KYB records, users..."
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <kbd className="shrink-0 rounded-md border border-border bg-muted px-2 py-1 text-[0.7rem] font-medium text-muted-foreground">
              Esc
            </kbd>
          </div>

          <CommandList className="max-h-96 p-2">
            {query.trim() === "" ? (
              <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
                <HugeiconsIcon icon={Search01Icon} size={28} className="text-muted-foreground/50" />
                <p className="max-w-sm text-sm text-muted-foreground">
                  Search across trades, applications, KYB records, users, risk cases, and more.
                </p>
              </div>
            ) : (
              <>
                <CommandEmpty className="py-14 text-sm text-muted-foreground">
                  No results for &ldquo;{query}&rdquo;.
                </CommandEmpty>
                {filteredCategories.map((category) => (
                  <CommandGroup key={category.label} heading={category.label}>
                    {category.results.map((result) => (
                      <CommandItem
                        key={result.id}
                        value={result.id}
                        onSelect={() => goTo(result.href)}
                        className="flex-col items-start gap-0.5"
                      >
                        <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                          <HugeiconsIcon icon={category.icon} size={14} className="text-muted-foreground" />
                          {result.title}
                        </span>
                        <span className="pl-[1.375rem] text-xs text-muted-foreground">{result.subtitle}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              </>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
