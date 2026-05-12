"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  Edit,
  Settings,
  FolderTree,
  GanttChart,
  DollarSign,
  AlertTriangle,
  AlertCircle,
  Users,
  MessageSquare,
  Calendar,
  Plus,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";
import Link from "next/link";

const project = {
  id: "1",
  name: "Website Redesign",
  description: "Complete redesign of the corporate website with new branding and modern UI/UX",
  status: "ACTIVE",
  progress: 80,
  startDate: "Apr 1, 2026",
  dueDate: "May 20, 2026",
  owner: { name: "John Doe", avatar: "JD" },
  budget: { total: 150000, planned: 145000, actual: 98000 },
  team: [
    { id: "1", name: "John Doe", role: "Project Manager", avatar: "JD" },
    { id: "2", name: "Sarah Chen", role: "Lead Designer", avatar: "SC" },
    { id: "3", name: "Mike Kim", role: "Frontend Dev", avatar: "MK" },
    { id: "4", name: "Alex Lee", role: "Backend Dev", avatar: "AL" },
  ],
};

const wbsNodes = [
  {
    id: "1",
    code: "1.0",
    name: "Planning",
    children: [
      { id: "1.1", code: "1.1", name: "Requirements", children: [] },
      { id: "1.2", code: "1.2", name: "Design", children: [] },
    ],
  },
  {
    id: "2",
    code: "2.0",
    name: "Development",
    children: [
      { id: "2.1", code: "2.1", name: "Frontend", children: [] },
      { id: "2.2", code: "2.2", name: "Backend", children: [] },
      { id: "2.3", code: "2.3", name: "Integration", children: [] },
    ],
  },
  { id: "3", code: "3.0", name: "Testing", children: [] },
  { id: "4", code: "4.0", name: "Deployment", children: [] },
];

const risks = [
  {
    id: "1",
    title: "API performance issues",
    probability: "HIGH",
    impact: "HIGH",
    status: "MITIGATING",
    owner: "Mike Kim",
  },
  {
    id: "2",
    title: "Browser compatibility",
    probability: "MEDIUM",
    impact: "HIGH",
    status: "IDENTIFIED",
    owner: "Sarah Chen",
  },
  {
    id: "3",
    title: "Third-party API changes",
    probability: "LOW",
    impact: "MEDIUM",
    status: "ACCEPTED",
    owner: "-",
  },
];

const issues = [
  {
    id: "1",
    title: "Design review pending",
    priority: "HIGH",
    status: "OPEN",
    raisedBy: "Sarah Chen",
  },
  {
    id: "2",
    title: "API documentation missing",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
    raisedBy: "Mike Kim",
  },
  {
    id: "3",
    title: "Browser test failures",
    priority: "CRITICAL",
    status: "RESOLVED",
    raisedBy: "Alex Lee",
  },
];

const budgetItems = [
  { category: "Labor", planned: 80000, actual: 65000 },
  { category: "Materials", planned: 40000, actual: 25000 },
  { category: "Equipment", planned: 20000, actual: 8000 },
  { category: "Other", planned: 5000, actual: 0 },
];

const statusColors: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-800",
  PLANNING: "bg-purple-100 text-purple-800",
  ON_HOLD: "bg-yellow-100 text-yellow-800",
  COMPLETED: "bg-blue-100 text-blue-800",
};

const riskColors: Record<string, string> = {
  IDENTIFIED: "bg-gray-100 text-gray-800",
  MITIGATING: "bg-yellow-100 text-yellow-800",
  RESOLVED: "bg-green-100 text-green-800",
  ACCEPTED: "bg-blue-100 text-blue-800",
};

const issuePriorityColors: Record<string, string> = {
  CRITICAL: "bg-red-100 text-red-800",
  HIGH: "bg-orange-100 text-orange-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  LOW: "bg-gray-100 text-gray-800",
};

const issueStatusColors: Record<string, string> = {
  OPEN: "bg-red-100 text-red-800",
  IN_PROGRESS: "bg-blue-100 text-blue-800",
  RESOLVED: "bg-green-100 text-green-800",
  CLOSED: "bg-gray-100 text-gray-800",
};

function WbsTreeView() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Work Breakdown Structure</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px]">
          <div className="space-y-1">
            {wbsNodes.map((node) => (
              <div key={node.id}>
                <div className="flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-gray-50 cursor-pointer group">
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                  <span className="font-mono text-sm text-gray-500 w-12">{node.code}</span>
                  <FolderTree className="w-4 h-4 text-blue-500" />
                  <span className="font-medium flex-1">{node.name}</span>
                  <div className="hidden group-hover:flex gap-1">
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Plus className="w-3 h-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Edit className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                {node.children.map((child) => (
                  <div
                    key={child.id}
                    className="flex items-center gap-2 py-2 px-3 ml-8 rounded-lg hover:bg-gray-50 cursor-pointer group"
                  >
                    <span className="font-mono text-sm text-gray-500 w-12">{child.code}</span>
                    <span className="w-4 h-4 text-gray-300" />
                    <span className="font-medium flex-1 text-gray-700">{child.name}</span>
                    <div className="hidden group-hover:flex gap-1">
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <Edit className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </ScrollArea>
        <Button variant="outline" className="mt-4 gap-2">
          <Plus className="w-4 h-4" />
          Add Node
        </Button>
      </CardContent>
    </Card>
  );
}

function GanttView() {
  const months = ["Apr", "May", "Jun", "Jul"];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Gantt Chart</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px]">
          <div className="min-w-[600px]">
            <div className="flex border-b">
              <div className="w-48 p-2 font-medium text-sm">Task</div>
              {months.map((month) => (
                <div
                  key={month}
                  className="flex-1 p-2 text-center text-sm font-medium text-gray-500"
                >
                  {month}
                </div>
              ))}
            </div>
            {wbsNodes.map((node) => (
              <div key={node.id} className="flex border-b border-gray-100">
                <div className="w-48 p-3 text-sm font-medium">{node.name}</div>
                <div className="flex-1 relative h-10">
                  {node.id === "1" && (
                    <div
                      className="absolute h-6 top-2 bg-blue-500 rounded"
                      style={{ left: "0%", width: "25%" }}
                    >
                      <span className="text-xs text-white px-2">100%</span>
                    </div>
                  )}
                  {node.id === "2" && (
                    <div
                      className="absolute h-6 top-2 bg-blue-500 rounded"
                      style={{ left: "25%", width: "50%" }}
                    >
                      <span className="text-xs text-white px-2">50%</span>
                    </div>
                  )}
                  {node.id === "3" && (
                    <div
                      className="absolute h-6 top-2 bg-gray-300 rounded"
                      style={{ left: "75%", width: "15%" }}
                    />
                  )}
                  {node.id === "4" && (
                    <div
                      className="absolute h-6 top-2 bg-gray-200 rounded"
                      style={{ left: "90%", width: "10%" }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function BudgetView() {
  const totalPlanned = budgetItems.reduce((sum, item) => sum + item.planned, 0);
  const totalActual = budgetItems.reduce((sum, item) => sum + item.actual, 0);
  const variance = totalPlanned - totalActual;
  const utilization = (totalActual / totalPlanned) * 100;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Total Budget</p>
            <p className="text-2xl font-bold mt-1">${project.budget.total.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Planned</p>
            <p className="text-2xl font-bold mt-1">${totalPlanned.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Actual</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">${totalActual.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Variance</p>
            <p
              className={`text-2xl font-bold mt-1 ${variance >= 0 ? "text-green-600" : "text-red-600"}`}
            >
              ${variance.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Budget Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {budgetItems.map((item) => {
              const itemVariance = item.planned - item.actual;
              const itemUtilization = (item.actual / item.planned) * 100;
              return (
                <div key={item.category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{item.category}</span>
                    <span className="text-sm text-gray-500">
                      ${item.actual.toLocaleString()} / ${item.planned.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={itemUtilization} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{itemUtilization.toFixed(0)}% used</span>
                    <span className={itemVariance >= 0 ? "text-green-600" : "text-red-600"}>
                      ${itemVariance.toLocaleString()} variance
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RisksView() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-gray-500">High Risk</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-gray-500">Medium Risk</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-gray-500">Low Risk</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Risk Register</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {risks.map((risk) => (
              <div
                key={risk.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{risk.title}</span>
                    <Badge className={riskColors[risk.status]} variant="secondary">
                      {risk.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span>Probability: {risk.probability}</span>
                    <span>Impact: {risk.impact}</span>
                    <span>Owner: {risk.owner}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function IssuesView() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Issues</CardTitle>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Issue
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-4">
          {["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].map((status) => {
            const statusIssues = issues.filter((i) => i.status === status);
            return (
              <div key={status} className="space-y-3">
                <div className="text-sm font-medium text-gray-500 px-2 py-1 bg-gray-100 rounded">
                  {status.replace("_", " ")} ({statusIssues.length})
                </div>
                {statusIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className="p-3 border rounded-lg bg-white hover:shadow-md cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <Badge className={issuePriorityColors[issue.priority]} variant="secondary">
                        {issue.priority}
                      </Badge>
                    </div>
                    <p className="font-medium text-sm mt-2">{issue.title}</p>
                    <p className="text-xs text-gray-500 mt-1">by {issue.raisedBy}</p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProjectDetailPage() {
  const budgetVariance = project.budget.planned - project.budget.actual;
  const budgetUtilization = (project.budget.actual / project.budget.planned) * 100;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/projects">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
            <Badge className={statusColors[project.status]}>
              {project.status.replace("_", " ")}
            </Badge>
          </div>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span>Started {project.startDate}</span>
            <span>•</span>
            <span>Due {project.dueDate}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Edit className="w-4 h-4" />
            Edit
          </Button>
          <Button variant="outline" size="icon">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Progress</p>
              <span className="text-2xl font-bold">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Budget Used</p>
            <p className="text-2xl font-bold mt-1">{budgetUtilization.toFixed(0)}%</p>
            <p className="text-xs text-gray-500 mt-1">
              ${project.budget.actual.toLocaleString()} of $
              {project.budget.planned.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Team</p>
            <div className="flex items-center mt-1">
              <div className="flex -space-x-2">
                {project.team.slice(0, 3).map((member) => (
                  <Avatar key={member.id} className="w-8 h-8 border-2 border-white">
                    <AvatarFallback className="text-xs">{member.avatar}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-2">+{project.team.length} members</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-500">Budget Variance</p>
            <p
              className={`text-2xl font-bold mt-1 ${budgetVariance >= 0 ? "text-green-600" : "text-red-600"}`}
            >
              ${budgetVariance.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 mt-1">under budget</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="wbs" className="space-y-4">
        <TabsList>
          <TabsTrigger value="wbs" className="gap-2">
            <FolderTree className="w-4 h-4" />
            WBS
          </TabsTrigger>
          <TabsTrigger value="gantt" className="gap-2">
            <GanttChart className="w-4 h-4" />
            Gantt
          </TabsTrigger>
          <TabsTrigger value="budget" className="gap-2">
            <DollarSign className="w-4 h-4" />
            Budget
          </TabsTrigger>
          <TabsTrigger value="risks" className="gap-2">
            <AlertTriangle className="w-4 h-4" />
            Risks
          </TabsTrigger>
          <TabsTrigger value="issues" className="gap-2">
            <AlertCircle className="w-4 h-4" />
            Issues
          </TabsTrigger>
        </TabsList>

        <TabsContent value="wbs">
          <WbsTreeView />
        </TabsContent>
        <TabsContent value="gantt">
          <GanttView />
        </TabsContent>
        <TabsContent value="budget">
          <BudgetView />
        </TabsContent>
        <TabsContent value="risks">
          <RisksView />
        </TabsContent>
        <TabsContent value="issues">
          <IssuesView />
        </TabsContent>
      </Tabs>
    </div>
  );
}
