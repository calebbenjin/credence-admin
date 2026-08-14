import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { recentActivity, type ActivityResult } from "@/features/command-center/data";

const resultTone: Record<ActivityResult, "good" | "critical" | "serious" | "warning"> = {
  Approved: "good",
  Completed: "good",
  Rejected: "critical",
  Escalated: "serious",
  Pending: "warning",
};

/**
 * Admin action log table. `resultTone` maps each mock result string to the
 * reserved status palette (good/warning/serious/critical) — swap `recentActivity`
 * in data.ts for a real API read later without touching this component.
 */
export function ActivityTable() {
  return (
    <Card className="gap-0 p-0">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="text-base font-semibold text-foreground">
          Recent Admin Activity
        </h2>
        <Button variant="outline" size="sm">
          View all
        </Button>
      </div>
      <Table className="h-0 lg:h-[calc(100vh-400px)] overflow-y-auto">
        <TableHeader className="bg-[#F8FAFC]">
          <TableRow className="">
            <TableHead>Action</TableHead>
            <TableHead>Officer</TableHead>
            <TableHead>Module</TableHead>
            <TableHead>Timestamp</TableHead>
            <TableHead>Result</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="divide-y">
          {recentActivity.map((row) => (
            <TableRow key={`${row.timestamp}-${row.action}`}>
              <TableCell className="font-medium text-foreground py-4">
                {row.action}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {row.officer}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {row.module}
              </TableCell>
              <TableCell className="text-muted-foreground tabular-nums">
                {row.timestamp}
              </TableCell>
              <TableCell>
                <Badge variant={resultTone[row.result]}>{row.result}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
