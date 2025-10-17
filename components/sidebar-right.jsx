"use client";
import { motion } from "framer-motion";
import { DatePicker } from "@/components/date-picker";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Sponsored } from "./sponsored";
import ClockTime from "./clock-time";
import Stopwatch from "./stopwatch";
import { Calendar } from "lucide-react";

export function SidebarRight({ ...props }) {
  return (
    <Sidebar
      collapsible="none"
      className="sticky top-0 hidden w-fit h-screen border-l lg:flex flex-col overflow-hidden"
      {...props}
    >
      {/* Header with centered animated element */}
      <SidebarHeader className="h-14 w-full border-b flex items-center justify-center px-4">
        <motion.div
          className="relative h-full w-full rounded-xs bg-gradient-to-r from-blue-500/90 to-purple-500/90 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Blur overlay */}
          <div className="absolute bg-white/5 backdrop-blur-sm"></div>

          {/* Digital clock */}
          <div className="relative z-10 flex items-center gap-1">
            <span className="text-white font-mono text-xl font-medium tracking-wider">
              <ClockTime />
            </span>
          </div>
        </motion.div>
      </SidebarHeader>

      {/* Content area with proper spacing */}
      <SidebarContent className="flex-1 flex flex-col gap-6 p-4 overflow-hidden">
        <div className="mt-1">
          <DatePicker />
          {/* <Calendar className="absolute top-3 right-3 size-4 text-muted-foreground" /> */}
        </div>
        <div className="mb-6">
          <Stopwatch />
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
