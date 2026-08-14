"use client";

import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert02Icon, Search01Icon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn, formatNaira } from "@/lib/utils";
import { ApplicationActionsMenu } from "@/features/deal-queue/application-actions-menu";
import {
  appStatusTone,
  dealApplications,
  dealScoreTone,
  kybTone,
  recommendationTone,
  riskFlagTone,
  slaTone,
  type AppStatus,
  type Instrument,
  type RiskFlagLevel,
} from "@/features/deal-queue/data";

const ALL = "all";
const PAGE_SIZE = 10;

const statusOptions = Object.keys(appStatusTone) as AppStatus[];
const instrumentOptions: Instrument[] = ["PO Financing", "Export Financing", "Receivable Financing"];
const riskFlagOptions = Object.keys(riskFlagTone) as RiskFlagLevel[];
const officerOptions = Array.from(
  new Set(dealApplications.map((a) => a.assignedOfficer).filter((officer): officer is string => officer !== null))
);

const toneTextClass = {
  good: "text-status-good",
  warning: "text-amber-700",
  critical: "text-status-critical",
} as const;

const toneDotClass = {
  good: "bg-status-good",
  warning: "bg-status-warning",
  critical: "bg-status-critical",
} as const;

/**
 * Search + 4 filter selects, checkbox selection with a bulk-assign bar, and
 * the 13-column applications table with the row actions menu. A client
 * component because every filter/selection runs against the in-memory mock
 * list — see task-table.tsx (My Work Queue) for the same pattern; once
 * applications come from the real API, swap these `useState` filters for
 * query params so filtering happens server-side.
 */
export function ApplicationTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(ALL);
  const [instrument, setInstrument] = useState(ALL);
  const [officer, setOfficer] = useState(ALL);
  const [riskFlag, setRiskFlag] = useState(ALL);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkAssignee, setBulkAssignee] = useState<string>("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return dealApplications.filter((app) => {
      const matchesSearch =
        !term ||
        app.appId.toLowerCase().includes(term) ||
        app.traderName.toLowerCase().includes(term) ||
        app.commodity.toLowerCase().includes(term);
      return (
        matchesSearch &&
        (status === ALL || app.appStatus === status) &&
        (instrument === ALL || app.instrument === instrument) &&
        (officer === ALL || app.assignedOfficer === officer) &&
        (riskFlag === ALL || app.riskFlag === riskFlag)
      );
    });
  }, [search, status, instrument, officer, riskFlag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageResults = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const allOnPageSelected = pageResults.length > 0 && pageResults.every((a) => selectedIds.has(a.appId));

  function toggleAllOnPage() {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        pageResults.forEach((a) => next.delete(a.appId));
      } else {
        pageResults.forEach((a) => next.add(a.appId));
      }
      return next;
    });
  }

  function toggleOne(appId: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(appId)) next.delete(appId);
      else next.add(appId);
      return next;
    });
  }

  return (
    <Card className="gap-0 p-0">
      <div className="flex flex-wrap items-center gap-3 p-5 pb-4">
        <div className="relative">
          <HugeiconsIcon
            icon={Search01Icon}
            size={14}
            className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search ID, trader, commodity"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-64 pl-8"
          />
        </div>

        <Select
          value={status}
          onValueChange={(value) => setStatus(value ?? ALL)}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All statuses</SelectItem>
            {statusOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={instrument}
          onValueChange={(value) => setInstrument(value ?? ALL)}
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Financing Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Financing Type</SelectItem>
            {instrumentOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={officer}
          onValueChange={(value) => setOfficer(value ?? ALL)}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Officers" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All Officers</SelectItem>
            {officerOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={riskFlag}
          onValueChange={(value) => setRiskFlag(value ?? ALL)}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Risk Flags" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All Risk Flags</SelectItem>
            {riskFlagOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedIds.size > 0 && (
        <div className="flex items-center justify-between border-y border-border bg-blue-500/5 px-5 py-2.5">
          <p className="text-sm font-medium text-foreground">
            {selectedIds.size} selected
          </p>
          <div className="flex items-center gap-2">
            <Select
              value={bulkAssignee}
              onValueChange={(value) => setBulkAssignee(value ?? "")}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Assign to officer..." />
              </SelectTrigger>
              <SelectContent>
                {officerOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {/* No bulk-assign Server Action yet — wire this up once one exists. */}
            <Button size="sm" disabled={!bulkAssignee}>
              Assign
            </Button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-9">
                <Checkbox
                  checked={allOnPageSelected}
                  onCheckedChange={toggleAllOnPage}
                />
              </TableHead>
              <TableHead>App ID</TableHead>
              <TableHead>Trader Name</TableHead>
              <TableHead>Instrument</TableHead>
              <TableHead>Commodity</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>KYB</TableHead>
              <TableHead>App Status</TableHead>
              <TableHead>Risk Review</TableHead>
              <TableHead>Deal Score</TableHead>
              <TableHead>Recommendation</TableHead>
              <TableHead>Missing Docs</TableHead>
              <TableHead>Risk Flags</TableHead>
              <TableHead>SLA</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageResults.map((app) => (
              <TableRow key={app.appId}>
                <TableCell className="py-6">
                  <Checkbox
                    checked={selectedIds.has(app.appId)}
                    onCheckedChange={() => toggleOne(app.appId)}
                  />
                </TableCell>
                <TableCell className="font-medium text-blue-600">
                  {app.appId}
                </TableCell>
                <TableCell className="text-foreground">
                  {app.traderName}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {app.instrument}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {app.commodity}
                </TableCell>
                <TableCell className="tabular-nums">
                  {formatNaira(app.amountNaira)}
                </TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {app.submittedDate}
                </TableCell>
                <TableCell>
                  <Badge variant={kybTone[app.kyb]}>{app.kyb}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={appStatusTone[app.appStatus]}>
                    {app.appStatus}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {app.riskReview}
                </TableCell>
                <TableCell>
                  {app.dealScore === null ? (
                    <span className="text-muted-foreground">Pending</span>
                  ) : (
                    <span
                      className={cn(
                        "font-medium tabular-nums",
                        toneTextClass[dealScoreTone(app.dealScore)],
                      )}
                    >
                      {app.dealScore}/100
                    </span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant={recommendationTone[app.recommendation]}>
                    {app.recommendation}
                  </Badge>
                </TableCell>
                <TableCell>
                  {app.missingDocsCount > 0 ? (
                    <span className="flex items-center gap-1 text-sm text-status-critical">
                      <HugeiconsIcon icon={Alert02Icon} size={12} />
                      {app.missingDocsCount}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant={riskFlagTone[app.riskFlag]}>
                    {app.riskFlag}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        toneDotClass[slaTone(app.slaHours)],
                      )}
                    />
                    {app.slaHours}h
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {/* No risk-review workflow route yet — wire this up once one exists. */}
                    <Button
                      size="lg"
                      className="bg-[#DBEAFE] hover:bg-[#DBEAFE]/90 text-blue-600"
                    >
                      Start Review
                    </Button>
                    <ApplicationActionsMenu application={app} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {pageResults.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={16}
                  className="py-8 text-center text-muted-foreground"
                >
                  No applications match the selected filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between px-5 py-4">
        <p className="text-sm text-muted-foreground">
          Showing {filtered.length} of {dealApplications.length} applications
        </p>
        {totalPages > 1 && (
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNumber) => (
                <Button
                  key={pageNumber}
                  size="sm"
                  variant={pageNumber === currentPage ? "default" : "outline"}
                  onClick={() => setPage(pageNumber)}
                >
                  {pageNumber}
                </Button>
              ),
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
