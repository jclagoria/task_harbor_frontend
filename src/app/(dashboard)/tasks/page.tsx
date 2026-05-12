"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Calendar,
  Paperclip,
  MessageSquare,
  GripVertical,
} from "lucide-react";

type TaskStatus = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: "HIGH" | "MEDIUM" | "LOW";
  assignee?: { name: string; avatar: string };
  dueDate?: string;
  progress: number;
  comments: number;
  attachments: number;
}

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Design homepage mockups",
    description: "Create high-fidelity mockups for the new homepage design",
    status: "TODO",
    priority: "HIGH",
    assignee: { name: "Sarah Chen", avatar: "SC" },
    dueDate: "May 5",
    progress: 0,
    comments: 3,
    attachments: 2,
  },
  {
    id: "2",
    title: "Implement responsive navigation",
    description: "Build responsive navbar with mobile menu",
    status: "TODO",
    priority: "MEDIUM",
    assignee: { name: "Mike Kim", avatar: "MK" },
    dueDate: "May 8",
    progress: 0,
    comments: 1,
    attachments: 0,
  },
  {
    id: "3",
    title: "Setup CI/CD pipeline",
    description: "Configure GitHub Actions for automated deployment",
    status: "IN_PROGRESS",
    priority: "HIGH",
    assignee: { name: "Alex Lee", avatar: "AL" },
    dueDate: "May 10",
    progress: 60,
    comments: 5,
    attachments: 1,
  },
  {
    id: "4",
    title: "API authentication",
    description: "Implement JWT authentication for API endpoints",
    status: "IN_PROGRESS",
    priority: "HIGH",
    assignee: { name: "Mike Kim", avatar: "MK" },
    dueDate: "May 12",
    progress: 45,
    comments: 8,
    attachments: 0,
  },
  {
    id: "5",
    title: "Database schema design",
    description: "Design and implement PostgreSQL schema",
    status: "IN_REVIEW",
    priority: "HIGH",
    assignee: { name: "Alex Lee", avatar: "AL" },
    dueDate: "May 6",
    progress: 90,
    comments: 12,
    attachments: 3,
  },
  {
    id: "6",
    title: "User research",
    description: "Conduct user interviews and create personas",
    status: "DONE",
    priority: "MEDIUM",
    assignee: { name: "Sarah Chen", avatar: "SC" },
    dueDate: "Apr 28",
    progress: 100,
    comments: 6,
    attachments: 4,
  },
];

const columns: { id: TaskStatus; title: string; color: string }[] = [
  { id: "TODO", title: "To Do", color: "bg-gray-500" },
  { id: "IN_PROGRESS", title: "In Progress", color: "bg-blue-500" },
  { id: "IN_REVIEW", title: "In Review", color: "bg-yellow-500" },
  { id: "DONE", title: "Done", color: "bg-green-500" },
];

const priorityColors: Record<string, string> = {
  HIGH: "bg-red-100 text-red-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  LOW: "bg-gray-100 text-gray-800",
};

function TaskCard({ task }: { task: Task }) {
  return (
    <Card className="cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow">
      <CardContent className="p-3 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-gray-400" />
            <Badge className={priorityColors[task.priority]} variant="secondary">
              {task.priority}
            </Badge>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuItem>Move to...</DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div>
          <h4 className="font-medium text-sm">{task.title}</h4>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
        </div>

        {task.progress > 0 && task.progress < 100 && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Progress</span>
              <span className="font-medium">{task.progress}%</span>
            </div>
            <Progress value={task.progress} className="h-1" />
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-3">
            {task.assignee ? (
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-xs">{task.assignee.avatar}</AvatarFallback>
              </Avatar>
            ) : (
              <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-xs text-gray-500">?</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              {task.dueDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {task.dueDate}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            {task.comments > 0 && (
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3 h-3" />
                {task.comments}
              </span>
            )}
            {task.attachments > 0 && (
              <span className="flex items-center gap-1">
                <Paperclip className="w-3 h-3" />
                {task.attachments}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function KanbanPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [showNewTaskDialog, setShowNewTaskDialog] = useState(false);

  const getTasksByStatus = (status: TaskStatus) => tasks.filter((task) => task.status === status);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kanban Board</h1>
          <p className="text-gray-500 mt-1">Manage tasks with drag-and-drop</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search tasks..." className="pl-10 w-64" />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Dialog open={showNewTaskDialog} onOpenChange={setShowNewTaskDialog}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input placeholder="Task title" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Task description" rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <select className="w-full border rounded px-3 py-2">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Assignee</Label>
                    <select className="w-full border rounded px-3 py-2">
                      <option>Unassigned</option>
                      <option>Sarah Chen</option>
                      <option>Mike Kim</option>
                      <option>Alex Lee</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input type="date" />
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setShowNewTaskDialog(false)}>
                    Cancel
                  </Button>
                  <Button>Create Task</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {columns.map((column) => {
          const columnTasks = getTasksByStatus(column.id);
          return (
            <div key={column.id} className="space-y-3">
              <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${column.color}`} />
                  <span className="font-medium text-sm">{column.title}</span>
                  <Badge variant="secondary" className="text-xs">
                    {columnTasks.length}
                  </Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-3 min-h-[200px] p-2 bg-gray-50 rounded-lg">
                {columnTasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
                {columnTasks.length === 0 && (
                  <div className="text-center py-8 text-gray-400 text-sm">No tasks</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
