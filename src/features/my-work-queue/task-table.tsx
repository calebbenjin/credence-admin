"use client";

import { useMemo, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { SquareArrowUpRightIcon } from "@hugeicons/core-free-icons";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TaskDetailDrawer } from "@/features/my-work-queue/task-detail-drawer";
import {
  myWorkQueueTasks,
  priorityTone,
  statusTone,
  type TaskPriority,
  type TaskStatus,
  type WorkQueueTask,
} from "@/features/my-work-queue/data";

const ALL = "all";
const statusOptions = Object.keys(statusTone) as TaskStatus[];
const priorityOptions = Object.keys(priorityTone) as TaskPriority[];
const taskTypeOptions = Array.from(new Set(myWorkQueueTasks.map((t) => t.type)));

/**
 * Filter bar + assigned-tasks table. A client component because the three
 * filters run entirely against the in-memory mock list — once tasks come
 * from the real API, swap the `useState` filters for query params so the
 * filtering happens server-side instead.
 */
export function TaskTable() {
  const [status, setStatus] = useState<string>(ALL);
  const [priority, setPriority] = useState<string>(ALL);
  const [taskType, setTaskType] = useState<string>(ALL);
  const [selectedTask, setSelectedTask] = useState<WorkQueueTask | null>(null);

  const filteredTasks = useMemo(() => {
    return myWorkQueueTasks.filter(
      (task) =>
        (status === ALL || task.status === status) &&
        (priority === ALL || task.priority === priority) &&
        (taskType === ALL || task.type === taskType)
    );
  }, [status, priority, taskType]);

  return (
    <Card className="gap-0 p-0">
      <div className="p-5 pb-4">
        <h2 className="text-base font-semibold text-foreground">
          Assigned Tasks
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Select
            value={status}
            onValueChange={(value) => setStatus(value ?? ALL)}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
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
            value={priority}
            onValueChange={(value) => setPriority(value ?? ALL)}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All priorities</SelectItem>
              {priorityOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={taskType}
            onValueChange={(value) => setTaskType(value ?? ALL)}
          >
            <SelectTrigger className="w-52">
              <SelectValue placeholder="Task Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All task types</SelectItem>
              {taskTypeOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-[#F8FAFC]">
            <TableHead>Task ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Related Record</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Assigned By</TableHead>
            <TableHead>Last Updated</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredTasks.map((task) => (
            <TableRow key={task.taskId}>
              <TableCell className="font-medium text-blue-600 py-4">
                {task.taskId}
              </TableCell>
              <TableCell className="text-foreground">{task.type}</TableCell>
              <TableCell className="text-muted-foreground">
                {task.relatedRecord}
              </TableCell>
              <TableCell>
                <Badge variant={priorityTone[task.priority]}>
                  {task.priority}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={statusTone[task.status]}>{task.status}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground tabular-nums">
                {task.dueDate}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {task.assignedBy}
              </TableCell>
              <TableCell className="text-muted-foreground tabular-nums">
                {task.lastUpdated}
              </TableCell>
              <TableCell>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedTask(task)}
                  className="flex items-center gap-1 text-blue-600"
                >
                  <HugeiconsIcon
                    icon={SquareArrowUpRightIcon}
                    size={13}
                    data-icon="inline-start"
                  />
                  Open
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {filteredTasks.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={9}
                className="py-8 text-center text-muted-foreground"
              >
                No tasks match the selected filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <TaskDetailDrawer
        task={selectedTask}
        onOpenChange={(open) => !open && setSelectedTask(null)}
      />
    </Card>
  );
}
