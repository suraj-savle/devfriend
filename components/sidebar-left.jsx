"use client";

import * as React from "react";
import {
  Home,
  User,
  Briefcase,
  FileText,
  Settings,
  HelpCircle,
  Mail,
  Calendar,
  Users,
  PieChart,
  Shield,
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

// Updated data for interview project
const data = {
  navMain: [
    {
      title: "Home",
      url: "/",
      icon: Home,
      isActive: true,
    },
    {
      title: "interview",
      url: "/interview",
      icon: User,
      badge: "5",
    },
    {
      title: "news",
      url: "/news",
      icon: Briefcase,
    },
    {
      title: "projects",
      url: "/projects",
      icon: FileText,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: Settings,
    },
    {
      title: "Help",
      url: "#",
      icon: HelpCircle,
    },
  ],
  favorites: [
    {
      name: "Javascript interview questions",
      url: "/javascript",
      emoji: "⭐",
    },
    {
      name: "Frontend interview questions",
      url: "/frontend",
      emoji: "🚨",
    },
    {
      name: "backend interview questions",
      url: "/backend",
      emoji: "💻",
    },
  ],
  workspaces: [
    {
      name: "Interview Question",
      url: "/interview",
      emoji: "📊",
      pages: [
        {
          name: "Javascript",
          url: "/interview/javascript",
          emoji: "⭐",
        },
        {
          name: "Frontend Devloper",
          url: "/interview/frontend",
          emoji: "🚨",
        },
        {
          name: "backend Devloper",
          url: "/interview/backend",
          emoji: "💻",
        },
        {
          name: "Data Science",
          url: "/interview/data-science",
          emoji: "📈",
        },
        {
          name: "React Js",
          url: "/react",
          emoji: "🤖",
        },

      ],
    },
    {
      name: "projects",
      url: "/projects",
      emoji: "📁",
      pages: [
        {
          name: "todo app",
          url: "/projects/todo",
          emoji: "✅",
        },
        {
          name: "weather app",
          url: "/projects/weather",
          emoji: "🌤️",
        },
        {
          name: "e-commerce app",
          url: "/projects/ecommerce",
          emoji: "🛒",
        },
      ],
    },
  ],
};

export function SidebarLeft({ ...props }) {
  return (
    <Sidebar
      className="border-r-0 [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-scrollbar:none] "
      {...props}
    >
      <SidebarHeader>
        <div className="flex items-center justify-center p-4">
          <h1 className="text-xl font-bold">InterviewPro</h1>
        </div>
        <NavMain items={data.navMain} />
      </SidebarHeader>
      <SidebarContent>
        <NavFavorites favorites={data.favorites} />
        <NavWorkspaces workspaces={data.workspaces} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
