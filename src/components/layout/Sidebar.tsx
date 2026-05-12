"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  BarChart3,
  Settings,
  Users,
  Calendar,
  Link2,
  Palette,
  ChevronRight,
  Home,
  FileText,
  MessageSquare,
} from "lucide-react";

const mainNavItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

const projectItems = [
  { href: "/projects/workspace", label: "Workspace", icon: Users },
  { href: "/projects/calendar", label: "Calendar", icon: Calendar },
  { href: "/projects/forum", label: "Forum", icon: MessageSquare },
];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-60 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">TH</span>
          </div>
          <span className="font-bold text-lg text-gray-900">TaskHarbor</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <div className="space-y-1">
          {mainNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive(item.href) ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <item.icon
                className={cn("w-5 h-5", isActive(item.href) ? "text-blue-600" : "text-gray-500")}
              />
              {item.label}
            </Link>
          ))}
        </div>

        {(pathname.startsWith("/projects") || pathname.startsWith("/tasks")) && (
          <div className="mt-6">
            <div className="px-3 mb-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Quick Access
              </span>
            </div>
            <div className="space-y-1">
              {projectItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-4 h-4",
                      isActive(item.href) ? "text-blue-600" : "text-gray-400"
                    )}
                  />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <div className="px-3 mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Recent Projects
            </span>
          </div>
          <div className="space-y-1">
            <Link
              href="/projects/1"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100"
            >
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="truncate">Website Redesign</span>
              <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
            </Link>
            <Link
              href="/projects/2"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100"
            >
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              <span className="truncate">Mobile App</span>
              <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
            </Link>
          </div>
        </div>
      </nav>

      <div className="p-3 border-t">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-700 font-medium text-sm">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
            <p className="text-xs text-gray-500 truncate">john@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
