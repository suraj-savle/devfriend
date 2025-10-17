"use client";

import * as React from "react";
import {
  Home,
  User,
  Briefcase,
  FileText,
  Settings,
  HelpCircle,
} from "lucide-react";

import { NavFavorites } from "@/components/nav-favorites";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavWorkspaces } from "@/components/nav-workspaces";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

const data = {
  navMain: [
    { title: "Home", url: "/", icon: Home, isActive: true },
    { title: "Interview", url: "/interview", icon: User, badge: "5" },
    { title: "News", url: "/news", icon: Briefcase },
    { title: "Projects", url: "/projects", icon: FileText },
  ],
  navSecondary: [
    { title: "Settings", url: "#", icon: Settings },
    { title: "Help", url: "#", icon: HelpCircle },
  ],
  favorites: [
    { name: "Javascript Interview", url: "/javascript", },
    { name: "Frontend Interview", url: "/frontend",},
    { name: "Backend Interview", url: "/backend", },
  ],
  workspaces: [
    {
      name: "Interview Question",
      url: "/interview",
      emoji: "📊",
      pages: [
        { name: "Javascript", url: "/interview/javascript", },
        { name: "Frontend Developer", url: "/interview/frontend", },
        { name: "Backend Developer", url: "/interview/backend", },
        { name: "Data Science", url: "/interview/data-science", },
        { name: "React Js", url: "/react", },
      ],
    },
    {
      name: "Projects",
      url: "/projects",
      emoji: "📁",
      pages: [
        { name: "Todo App", url: "/projects/todo",},
        { name: "Weather App", url: "/projects/weather",},
        { name: "E-Commerce", url: "/projects/ecommerce" },
      ],
    },
  ],
};

export function SidebarLeft({ ...props }) {
  return (
    <Sidebar
      className="border-r bg-gradient-to-b from-zinc-900/95 to-zinc-950/95 backdrop-blur-xl text-zinc-200 shadow-lg"
      {...props}
    >
      {/* Header with branding */}
      <SidebarHeader className="p-4 border-b border-zinc-800">
        <div className="flex items-center gap-2 justify-center">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
            I
          </div>
          <h1 className="text-lg font-semibold tracking-tight">InterviewPro</h1>
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="p-2 space-y-4">
        <NavMain items={data.navMain} />
        <NavFavorites favorites={data.favorites} />
        <NavWorkspaces workspaces={data.workspaces} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
