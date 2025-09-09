'use client';

import { SidebarLeft } from "@/components/sidebar-left";
import { SidebarRight } from "@/components/sidebar-right";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { 
  Code, Cpu, Database, GitBranch, Globe, LayoutTemplate, Monitor, Server, 
  ShieldCheck, Smartphone, Speech, TrendingUp, Users, Zap, Cloud, Cogs, 
  Paintbrush, Rocket, Terminal, Sparkles, BrainCircuit, GitMerge, TestTube2,
  ChevronRight
} from "lucide-react";

export default function RoadmapPage() {
  const roadmapSections = [
    {
      title: "1. Core Web Technologies",
      icon: <Code className="w-5 h-5 text-primary" />,
      items: [
        { 
          text: "HTML5: Semantic HTML, Web Components, Accessibility (WAI-ARIA)", 
          tips: "Use <dialog> for modals, <picture> for responsive images",
          resources: ["MDN HTML", "web.dev/html"]
        },
        { 
          text: "CSS3: Grid, Flexbox, Container Queries, Cascade Layers", 
          tips: "Use :has() selector for parent selection, prefers-reduced-motion for accessibility",
          resources: ["CSS Tricks", "Modern CSS Solutions"]
        },
        { 
          text: "JavaScript ES2023: Top-level await, Array findLast(), Hashbang", 
          tips: "Use private class fields (#) for better encapsulation",
          resources: ["ES6 Features", "JavaScript.info"]
        }
      ]
    },
    {
      title: "2. Modern Frontend Frameworks",
      icon: <LayoutTemplate className="w-5 h-5 text-primary" />,
      items: [
        { 
          text: "React 18+: Server Components, Suspense, Transitions", 
          tips: "Use useTransition() for smoother state updates",
          resources: ["React Docs", "Next.js Docs"]
        },
        { 
          text: "Vue 3: Composition API, Pinia, Volar", 
          tips: "Try <script setup> syntax for cleaner code",
          resources: ["Vue Mastery", "Vue School"]
        },
        { 
          text: "Svelte/SvelteKit: No virtual DOM, Stores, Actions", 
          tips: "Use runes in Svelte 5 (coming soon)",
          resources: ["Svelte Society", "SvelteKit Docs"]
        }
      ]
    },
    {
      title: "3. AI-Powered Development",
      icon: <BrainCircuit className="w-5 h-5 text-primary" />,
      items: [
        { 
          text: "AI Coding Assistants: GitHub Copilot X, Amazon CodeWhisperer", 
          tips: "Use specific comments to guide AI suggestions",
          resources: ["Copilot Labs", "AI Pair Programming"]
        },
        { 
          text: "AI API Integration: OpenAI, Gemini, Claude", 
          tips: "Stream responses for better UX with loading states",
          resources: ["OpenAI Cookbook", "AI.js"]
        },
        { 
          text: "AI Testing: TestGPT, AI-powered Cypress", 
          tips: "Generate test cases from user stories with AI",
          resources: ["AI Testing Tools", "Cypress AI"]
        }
      ]
    },
    {
      title: "4. Performance Optimization",
      icon: <Zap className="w-5 h-5 text-primary" />,
      items: [
        { 
          text: "Core Web Vitals: LCP, FID, CLS", 
          tips: "Use Next.js font optimization for better LCP",
          resources: ["Web Vitals Guide", "Chrome UX Report"]
        },
        { 
          text: "Bundle Optimization: Code splitting, Tree shaking", 
          tips: "Use dynamic imports for heavy components",
          resources: ["BundlePhobia", "Webpack Analyzer"]
        },
        { 
          text: "Edge Computing: Vercel Edge, Cloudflare Workers", 
          tips: "Move API routes to edge when possible",
          resources: ["Edge Runtime Docs", "Edge Case Studies"]
        }
      ]
    },
    {
      title: "5. Testing & Quality",
      icon: <TestTube2 className="w-5 h-5 text-primary" />,
      items: [
        { 
          text: "Unit Testing: Jest, Vitest, Testing Library", 
          tips: "Test behaviors, not implementations",
          resources: ["Testing Library", "Jest Docs"]
        },
        { 
          text: "E2E Testing: Cypress, Playwright", 
          tips: "Run tests against production-like environments",
          resources: ["Cypress Best Practices", "Playwright Docs"]
        },
        { 
          text: "Visual Regression: Storybook, Chromatic", 
          tips: "Set up CI checks for visual changes",
          resources: ["Storybook Tutorials", "Chromatic"]
        }
      ]
    }
  ];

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
                    Roadmaps
                  </BreadcrumbPage>
                </BreadcrumbItem>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1 text-muted-foreground">
                    Frontend Developer 2024
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6 md:p-10">
            <motion.header
              className="mb-10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Frontend Developer Roadmap 2024
              </h1>
              <p className="text-muted-foreground">
                Stay ahead with the latest technologies, AI integration, and performance optimization techniques.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["#webdev", "#javascript", "#react", "#ai", "#performance"].map((tag) => (
                  <span key={tag} className="text-sm text-primary bg-muted px-2 py-0.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.header>

            <motion.div
              className="prose prose-neutral dark:prose-invert max-w-none space-y-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {roadmapSections.map((section, index) => (
                <section key={index} className="group">
                  <div className="flex items-center gap-3 mb-4">
                    {section.icon}
                    <h2 className="m-0">{section.title}</h2>
                  </div>
                  <ul className="space-y-4">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex flex-col gap-1 p-3 bg-muted/20 rounded-lg">
                        <div className="flex gap-2 items-baseline">
                          <strong className="text-foreground">{item.text.split(':')[0]}:</strong> 
                          <span>{item.text.split(':')[1]}</span>
                        </div>
                        {item.tips && (
                          <div className="text-sm text-primary/80 flex gap-2">
                            <span className="font-medium">Pro Tip:</span> {item.tips}
                          </div>
                        )}
                        {item.resources && (
                          <div className="mt-1 text-sm text-muted-foreground flex gap-2">
                            <span className="font-medium">Resources:</span> 
                            <span className="flex gap-2 flex-wrap">
                              {item.resources.map((res, i) => (
                                <span key={i} className="px-2 py-0.5 bg-muted rounded-md">{res}</span>
                              ))}
                            </span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <section className="bg-muted/50 p-6 rounded-lg border">
                <h2 className="flex items-center gap-2 text-2xl font-bold mb-6">
                  <Sparkles className="w-6 h-6 text-primary" />
                  Emerging Trends to Watch
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <TrendCard 
                    icon={<Cpu className="w-6 h-6" />}
                    title="AI-Native Development"
                    description="Building apps with AI as a core feature, not just an add-on"
                  />
                  <TrendCard 
                    icon={<Cloud className="w-6 h-6" />}
                    title="Edge-First Architectures"
                    description="Moving logic closer to users with edge functions"
                  />
                  <TrendCard 
                    icon={<GitMerge className="w-6 h-6" />}
                    title="Monorepos & Microfrontends"
                    description="Scalable architectures for large teams"
                  />
                  <TrendCard 
                    icon={<Paintbrush className="w-6 h-6" />}
                    title="Design to Code Tools"
                    description="Figma plugins that generate production-ready components"
                  />
                </div>
              </section>
            </motion.div>
          </div>
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  );
}

function TrendCard({ icon, title, description }) {
  return (
    <motion.div 
      className="border rounded-lg p-4 hover:border-primary transition-colors bg-background"
      whileHover={{ y: -2 }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-full bg-primary/10">
          {icon}
        </div>
        <h3 className="font-bold m-0 text-lg">{title}</h3>
      </div>
      <p className="text-muted-foreground m-0">{description}</p>
    </motion.div>
  );
}