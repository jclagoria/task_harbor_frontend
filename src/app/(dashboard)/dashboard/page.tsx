"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FolderKanban,
  CheckSquare,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Clock,
  ArrowRight,
  Plus,
  MoreHorizontal,
} from "lucide-react";

const kpiCards = [
  {
    title: "Active Projects",
    value: "12",
    change: "+2",
    changeType: "positive",
    icon: FolderKanban,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Tasks Due",
    value: "28",
    change: "-5",
    changeType: "positive",
    icon: CheckSquare,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
  {
    title: "Budget Used",
    value: "67%",
    change: "+12%",
    changeType: "warning",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Critical Risks",
    value: "3",
    change: "+1",
    changeType: "negative",
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
];

const projects = [
  {
    id: 1,
    name: "Website Redesign",
    status: "ACTIVE",
    progress: 80,
    dueDate: "May 20, 2026",
    team: ["JD", "SC", "MK"],
    tasks: { total: 45, completed: 36 },
  },
  {
    id: 2,
    name: "Mobile App Development",
    status: "ACTIVE",
    progress: 50,
    dueDate: "June 1, 2026",
    team: ["JD", "AL"],
    tasks: { total: 60, completed: 30 },
  },
  {
    id: 3,
    name: "API Migration",
    status: "ON_HOLD",
    progress: 30,
    dueDate: "May 15, 2026",
    team: ["MK"],
    tasks: { total: 25, completed: 8 },
  },
];

const recentActivity = [
  {
    id: 1,
    user: "John Doe",
    action: "completed",
    target: "Design mockups",
    time: "2 minutes ago",
    avatar: "JD",
  },
  {
    id: 2,
    user: "Sarah Chen",
    action: "commented on",
    target: "API endpoints",
    time: "15 minutes ago",
    avatar: "SC",
  },
  {
    id: 3,
    user: "System",
    action: "identified risk in",
    target: "Website Redesign",
    time: "1 hour ago",
    avatar: "SY",
    isSystem: true,
  },
  {
    id: 4,
    user: "Mike Kim",
    action: "created task",
    target: "Database schema",
    time: "2 hours ago",
    avatar: "MK",
  },
];

const statusColors: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-800",
  PLANNING: "bg-purple-100 text-purple-800",
  ON_HOLD: "bg-yellow-100 text-yellow-800",
  COMPLETED: "bg-blue-100 text-blue-800",
};

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, John</h1>
          <p className="text-gray-500 mt-1">
            Here&apos;s what&apos;s happening with your projects today.
          </p>
        </div>
        <div className="text-sm text-gray-500">Monday, May 11, 2026</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                  <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                </div>
                <span
                  className={`text-xs font-medium ${
                    kpi.changeType === "positive"
                      ? "text-green-600"
                      : kpi.changeType === "negative"
                        ? "text-red-600"
                        : "text-yellow-600"
                  }`}
                >
                  {kpi.change}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                <p className="text-sm text-gray-500">{kpi.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">My Projects</CardTitle>
              <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-colors cursor-pointer"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <h3 className="font-medium text-gray-900">{project.name}</h3>
                        <Badge className={statusColors[project.status]} variant="secondary">
                          {project.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          Due {project.dueDate}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <CheckSquare className="w-4 h-4" />
                          {project.tasks.completed}/{project.tasks.total} tasks
                        </div>
                        <div className="flex -space-x-2">
                          {project.team.map((member, idx) => (
                            <Avatar key={idx} className="w-6 h-6 border-2 border-white">
                              <AvatarFallback className="text-xs bg-gray-200 text-gray-600">
                                {member}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-32 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-sm font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2 mt-1" />
                      </div>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback
                        className={`text-xs ${
                          activity.isSystem
                            ? "bg-gray-100 text-gray-600"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {activity.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                        <span className="font-medium text-gray-900">{activity.target}</span>
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Team Velocity</p>
                <p className="text-3xl font-bold mt-1">24</p>
                <p className="text-xs text-blue-200 mt-1">Tasks completed this week</p>
              </div>
              <TrendingUp className="w-10 h-10 text-blue-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">On Track</p>
                <p className="text-3xl font-bold mt-1">8</p>
                <p className="text-xs text-green-200 mt-1">Projects on schedule</p>
              </div>
              <CheckSquare className="w-10 h-10 text-green-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm">At Risk</p>
                <p className="text-3xl font-bold mt-1">3</p>
                <p className="text-xs text-yellow-200 mt-1">Need attention</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-yellow-200" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Completed</p>
                <p className="text-3xl font-bold mt-1">15</p>
                <p className="text-xs text-purple-200 mt-1">This month</p>
              </div>
              <FolderKanban className="w-10 h-10 text-purple-200" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
