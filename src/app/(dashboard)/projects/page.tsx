"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Search,
  Filter,
  Grid3X3,
  List,
  Calendar,
  MoreHorizontal,
  Clock,
  Users,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: "1",
    name: "Website Redesign",
    description: "Complete redesign of the corporate website with new branding",
    status: "ACTIVE",
    progress: 80,
    startDate: "Apr 1, 2026",
    dueDate: "May 20, 2026",
    budget: { total: 150000, used: 98000 },
    team: [
      { id: "1", name: "John Doe", avatar: "JD" },
      { id: "2", name: "Sarah Chen", avatar: "SC" },
      { id: "3", name: "Mike Kim", avatar: "MK" },
    ],
    tasks: { total: 45, completed: 36 },
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "Native mobile app for iOS and Android platforms",
    status: "ACTIVE",
    progress: 50,
    startDate: "Mar 15, 2026",
    dueDate: "June 1, 2026",
    budget: { total: 200000, used: 85000 },
    team: [
      { id: "1", name: "John Doe", avatar: "JD" },
      { id: "4", name: "Alex Lee", avatar: "AL" },
    ],
    tasks: { total: 60, completed: 30 },
  },
  {
    id: "3",
    name: "API Migration",
    description: "Migrate legacy APIs to new microservices architecture",
    status: "ON_HOLD",
    progress: 30,
    startDate: "Feb 1, 2026",
    dueDate: "May 15, 2026",
    budget: { total: 80000, used: 45000 },
    team: [{ id: "3", name: "Mike Kim", avatar: "MK" }],
    tasks: { total: 25, completed: 8 },
  },
  {
    id: "4",
    name: "Data Warehouse Setup",
    description: "Implement centralized data warehouse for analytics",
    status: "PLANNING",
    progress: 10,
    startDate: "May 15, 2026",
    dueDate: "Aug 30, 2026",
    budget: { total: 300000, used: 15000 },
    team: [
      { id: "2", name: "Sarah Chen", avatar: "SC" },
      { id: "4", name: "Alex Lee", avatar: "AL" },
    ],
    tasks: { total: 35, completed: 3 },
  },
];

const statusColors: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-800",
  PLANNING: "bg-purple-100 text-purple-800",
  ON_HOLD: "bg-yellow-100 text-yellow-800",
  COMPLETED: "bg-blue-100 text-blue-800",
};

export default function ProjectsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-500 mt-1">Manage and track all your projects</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Search projects..." className="pl-10" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filters
        </Button>
        <div className="flex border rounded-lg">
          <Button variant="ghost" size="icon" className="rounded-r-none">
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-l-none">
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project) => (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <Card className="hover:shadow-lg transition-all cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <Badge className={statusColors[project.status]} variant="secondary">
                        {project.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg mt-2">{project.name}</CardTitle>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 mt-2">{project.description}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-500">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {project.dueDate}
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Users className="w-4 h-4" />
                      {project.team.length}
                    </div>
                  </div>

                  <div className="flex -space-x-2">
                    {project.team.map((member) => (
                      <Avatar key={member.id} className="w-8 h-8 border-2 border-white">
                        <AvatarFallback className="text-xs bg-gray-200 text-gray-600">
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs text-gray-500">
                      +{project.tasks.total - project.tasks.completed}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}

        <Card className="border-dashed border-2 hover:border-blue-300 hover:bg-blue-50/50 cursor-pointer transition-colors">
          <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px] p-6">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-3">
              <Plus className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-sm font-medium text-gray-900">Create New Project</p>
            <p className="text-xs text-gray-500 mt-1">Start a new project from scratch</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
