"use client";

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
import { ChevronRight, Code, Cpu, Database, Globe, Smartphone, Terminal } from "lucide-react";
import { useEffect, useState } from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import Image from 'next/image';

// Import your technology icons
import htmlIcon from '@/public/images/html-icon.png';
import cssIcon from '@/public/images/css-icon.png';
import jsIcon from '@/public/images/js-icon.png';
// import pythonIcon from '@/public/images/python-icon.png';
// import javaIcon from '@/public/images/java-icon.png';
// import reactIcon from '@/public/images/react-icon.png';
// import nextjsIcon from '@/public/images/nextjs-icon.png';

const languages = [
  { name: 'html css projects', count: 120, icon: [htmlIcon, cssIcon] },
  { name: 'javascript', count: 210, icon: jsIcon },
//   { name: 'python projects', count: 180, icon: pythonIcon },
//   { name: 'java projects', count: 150, icon: javaIcon },
//   { name: 'react js projects', count: 175, icon: reactIcon },
//   { name: 'next js projects', count: 130, icon: nextjsIcon }
];

const categories = [
  { name: 'basic projects', count: 180, icon: <Code className="w-6 h-6" /> },
  { name: 'frontend projects', count: 250, icon: <Globe className="w-6 h-6" /> },
  { name: 'backend projects', count: 220, icon: <Database className="w-6 h-6" /> },
  { name: 'fullstack projects', count: 300, icon: <Terminal className="w-6 h-6" /> },
  { name: 'mobile projects', count: 150, icon: <Smartphone className="w-6 h-6" /> },
  { name: 'ai/ml projects', count: 120, icon: <Cpu className="w-6 h-6" /> }
];

export default function ProjectsLanding() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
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
            <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1 font-medium">
                    Projects 
                  </BreadcrumbPage>
                </BreadcrumbItem>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1 text-muted-foreground">
                    Practice Projects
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
                Practice Projects
              </h1>
              <p className="text-muted-foreground">
                Select a language or category to start practicing your skills with real-world projects.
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
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-2">
                    <Code className="w-5 h-5" /> Languages
                  </h2>
                  <Badge variant="outline" className="text-muted-foreground">
                    {languages.reduce((acc, lang) => acc + lang.count, 0)}+ Projects
                  </Badge>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {isLoading ? (
                    [...Array(6)].map((_, i) => (
                      <Skeleton key={i} className="h-36 rounded-lg" />
                    ))
                  ) : (
                    languages.map((lang) => (
                      <motion.a
                        key={lang.name}
                        href={`/projects/${lang.name.replace(/\s+/g, '-')}`}
                        className="group relative p-5 bg-card hover:bg-accent border rounded-lg shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1 flex flex-col items-center"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="absolute top-3 right-3 text-xs text-muted-foreground">
                          {lang.count}+
                        </div>
                        <div className="flex flex-col items-center justify-center h-full gap-3">
                          {Array.isArray(lang.icon) ? (
                            <div className="flex gap-2">
                              {lang.icon.map((icon, i) => (
                                <Image
                                  key={i}
                                  src={icon}
                                  alt=""
                                  width={32}
                                  height={32}
                                  className="object-contain"
                                />
                              ))}
                            </div>
                          ) : (
                            <Image
                              src={lang.icon}
                              alt=""
                              width={40}
                              height={40}
                              className="object-contain"
                            />
                          )}
                          <span className="text-lg font-medium text-foreground group-hover:text-primary text-center">
                            {lang.name.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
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
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground flex items-center gap-2">
                    <Terminal className="w-5 h-5" /> Project Categories
                  </h2>
                  <Badge variant="outline" className="text-muted-foreground">
                    {categories.reduce((acc, cat) => acc + cat.count, 0)}+ Projects
                  </Badge>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {isLoading ? (
                    [...Array(6)].map((_, i) => (
                      <Skeleton key={i} className="h-36 rounded-lg" />
                    ))
                  ) : (
                    categories.map((category) => (
                      <motion.a
                        key={category.name}
                        href={`/projects/category/${category.name.replace(/\s+/g, '-')}`}
                        className="group relative p-5 bg-card hover:bg-accent border rounded-lg shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1 flex flex-col items-center"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="absolute top-3 right-3 text-xs text-muted-foreground">
                          {category.count}+
                        </div>
                        <div className="flex flex-col items-center justify-center h-full gap-3">
                          <div className="p-2 bg-primary/10 rounded-full">
                            {category.icon}
                          </div>
                          <span className="text-lg font-medium text-foreground group-hover:text-primary text-center">
                            {category.name.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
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