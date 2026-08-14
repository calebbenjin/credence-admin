import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { priorityTone, statusTone, type WorkQueueTask } from "@/features/my-work-queue/data";

/** One label/value row in the Task Details section, divided by a hairline. */
function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border py-3 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{children}</span>
    </div>
  );
}

type TaskDetailDrawerProps = {
  task: WorkQueueTask | null;
  onOpenChange: (open: boolean) => void;
};

/**
 * Slide-in panel opened by the "Open" action in the task table. Controlled
 * from the parent (`TaskTable`) via `task` rather than owning its own open
 * state, so selecting a different row while the drawer is open just swaps
 * the content.
 *
 * The three action buttons (Continue Review / Mark Complete / Reassign
 * Task) are visual only for now — they'll become Server Actions once tasks
 * are backed by the real API instead of mock data.
 */
export function TaskDetailDrawer({ task, onOpenChange }: TaskDetailDrawerProps) {
  return (
    <Sheet open={task !== null} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl">
        <SheetHeader className="border-b border-border">
          <SheetTitle className="text-lg font-semibold">{task?.taskId}</SheetTitle>
          <SheetDescription>{task?.type}</SheetDescription>
        </SheetHeader>

        {task && (
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Task Details</p>
            <div className="mt-2">
              <DetailRow label="Task ID">{task.taskId}</DetailRow>
              <DetailRow label="Type">{task.type}</DetailRow>
              <DetailRow label="Related Record">{task.relatedRecord}</DetailRow>
              <DetailRow label="Priority">
                <Badge variant={priorityTone[task.priority]}>{task.priority}</Badge>
              </DetailRow>
              <DetailRow label="Status">
                <Badge variant={statusTone[task.status]}>{task.status}</Badge>
              </DetailRow>
              <DetailRow label="Due Date">{task.dueDate}</DetailRow>
              <DetailRow label="Assigned By">{task.assignedBy}</DetailRow>
            </div>

            <p className="mt-6 text-xs font-medium tracking-wider text-muted-foreground uppercase">Notes</p>
            <p className="mt-2 rounded-lg bg-muted p-3 text-sm text-foreground">{task.notes}</p>

            <p className="mt-6 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Activity History
            </p>
            <ul className="mt-3 space-y-4">
              {task.activityHistory.map((event) => (
                <li key={event.title + event.timestamp} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{event.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {event.timestamp} · {event.actor}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-border p-6">
          <Button className="bg-indigo-600 text-white hover:bg-indigo-600/90">Continue Review</Button>
          <Button variant="outline">Mark Complete</Button>
          <Button variant="outline">Reassign Task</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
