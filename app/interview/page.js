"use client"

import { SidebarLeft } from "@/components/sidebar-left";
import { SidebarRight } from "@/components/sidebar-right";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Clock, ExternalLink, ChevronRight } from "lucide-react";
import { useEffect, useState } from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const languages = [
  { name: 'html', questions: 120 },
  { name: 'css', questions: 95 },
  { name: 'javascript', questions: 210 },
  { name: 'python', questions: 180 },
  { name: 'java', questions: 150 },
  { name: 'react', questions: 175 },
  { name: 'nodejs', questions: 130 }
];

const roles = [
  { name: 'frontend', questions: 250 },
  { name: 'backend', questions: 220 },
  { name: 'fullstack', questions: 300 },
  { name: 'devops', questions: 180 }
];

export default function InterviewLanding() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SidebarProvider>
      <SidebarLeft />
      <SidebarInset>
        <header className="bg-background sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b">
          <div className="flex flex-1 items-center gap-2 px-4">
            <SidebarTrigger />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1 font-medium">
                    Interview Preparation
                  </BreadcrumbPage>
                </BreadcrumbItem>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1 text-muted-foreground">
                    Practice Questions
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto p-6 md:p-8">
            <motion.header 
              className="mb-10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">
                Technical Interview Practice
              </h1>
              <p className="text-muted-foreground">
                Select a language or role to begin practicing common interview questions
              </p>
            </motion.header>

            <main className="space-y-12">
              <motion.section 
                className="mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground">Languages</h2>
                  <Badge variant="outline" className="text-muted-foreground">
                    {languages.reduce((acc, lang) => acc + lang.questions, 0)}+ Questions
                  </Badge>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {isLoading ? (
                    [...Array(7)].map((_, i) => (
                      <Skeleton key={i} className="h-28 rounded-lg" />
                    ))
                  ) : (
                    languages.map((lang) => (
                      <motion.a
                        key={lang.name}
                        href={`/interview/${lang.name}`}
                        className="group relative p-5 bg-card hover:bg-accent border rounded-lg shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1 text-center"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        aria-label={`${lang.name} interview questions`}
                      >
                        <div className="absolute top-3 right-3 text-xs text-muted-foreground">
                          {lang.questions}+
                        </div>
                        <div className="flex flex-col items-center justify-center h-full">
                          <span className="text-lg font-medium text-foreground group-hover:text-primary">
                            {lang.name.charAt(0).toUpperCase() + lang.name.slice(1)}
                          </span>
                        </div>
                      </motion.a>
                    ))
                  )}
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground">Job Roles</h2>
                  <Badge variant="outline" className="text-muted-foreground">
                    {roles.reduce((acc, role) => acc + role.questions, 0)}+ Questions
                  </Badge>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {isLoading ? (
                    [...Array(4)].map((_, i) => (
                      <Skeleton key={i} className="h-28 rounded-lg" />
                    ))
                  ) : (
                    roles.map((role) => (
                      <motion.a
                        key={role.name}
                        href={`/interview/${role.name}`}
                        className="group relative p-5 bg-card hover:bg-accent border rounded-lg shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1 text-center"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        aria-label={`${role.name} developer interview questions`}
                      >
                        <div className="absolute top-3 right-3 text-xs text-muted-foreground">
                          {role.questions}+
                        </div>
                        <div className="flex flex-col items-center justify-center h-full">
                          <span className="text-lg font-medium text-foreground group-hover:text-primary">
                            {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                          </span>
                        </div>
                      </motion.a>
                    ))
                  )}
                </div>
              </motion.section>
            </main>
          </div>
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  );
}