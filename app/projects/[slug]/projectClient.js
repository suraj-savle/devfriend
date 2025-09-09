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
import { Search, Filter, ChevronDown, ChevronUp, Code, Clock, Star, Zap, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMemo, useState } from 'react';

export default function ProjectsClient({ projects: allProjects, slug }) {
  const [displayCount, setDisplayCount] = useState(6);
  const [filter, setFilter] = useState({
    difficulty: 'all',
    category: 'all',
    search: ''
  });
  const [expandedProject, setExpandedProject] = useState(true);

  const filteredProjects = useMemo(() => {
    return allProjects.filter(project => {
      const matchesDifficulty = filter.difficulty === 'all' || project.difficulty === filter.difficulty;
      const matchesCategory = filter.category === 'all' || project.category.toLowerCase() === filter.category.toLowerCase();
      const matchesSearch = !filter.search ||
        project.title.toLowerCase().includes(filter.search.toLowerCase()) ||
        project.description.toLowerCase().includes(filter.search.toLowerCase()) ||
        project.language.toLowerCase().includes(filter.search.toLowerCase());
      return matchesDifficulty && matchesCategory && matchesSearch;
    });
  }, [allProjects, filter]);

  const projectsToShow = filteredProjects.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6);
  };

  const toggleExpand = (id) => {
    setExpandedProject(expandedProject === id ? null : id);
  };

  if (!allProjects.length) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="text-muted-foreground mb-4">
          <Code className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-xl font-medium mb-2">No projects found</h3>
        <p className="text-muted-foreground">
          We couldn t find any projects for this category. Check back later!
        </p>
      </div>
    );
  }

  // Get unique categories for filter
  const categories = [...new Set(allProjects.map(project => project.category))];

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
                  <BreadcrumbPage className="line-clamp-1">
                    Practice Projects
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="container mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight capitalize mb-2">
              {slug.replace(/-/g, ' ')} Projects
            </h1>
            <p className="text-muted-foreground">
              {allProjects.length}+ curated projects to enhance your skills
            </p>
          </div>

          {/* Filters */}
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative sm:col-span-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={filter.search}
                onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                className="pl-9"
              />
            </div>

            <div className="w-full">
              <Select
                value={filter.difficulty}
                onValueChange={(value) => setFilter({ ...filter, difficulty: value })}
              >
                <SelectTrigger className="w-full">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Difficulty" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Difficulties</SelectItem>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="w-full">
              <Select
                value={filter.category}
                onValueChange={(value) => setFilter({ ...filter, category: value })}
              >
                <SelectTrigger className="w-full">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Category" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Info */}
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-medium">{projectsToShow.length}</span> of{' '}
              <span className="font-medium">{filteredProjects.length}</span> projects
              {(filter.difficulty !== 'all' || filter.category !== 'all') && (
                <span> • Filtered by {filter.difficulty !== 'all' && <span className="capitalize font-medium">{filter.difficulty}</span>}{filter.difficulty !== 'all' && filter.category !== 'all' && ' and '}{filter.category !== 'all' && <span className="capitalize font-medium">{filter.category}</span>}</span>
              )}
            </div>
          </div>

          {/* Projects List */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {projectsToShow.map((project) => (
              <div
                key={project.title}
                className="p-6 rounded-lg border bg-card hover:border-primary/30 transition-colors"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-medium text-lg mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => toggleExpand(project.title)}
                  >
                    {expandedProject === project.title ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {/* Project Metadata */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline" className="capitalize">
                    {project.language}
                  </Badge>
                  <Badge
                    variant={
                      project.difficulty === 'Beginner' ? 'success' :
                      project.difficulty === 'Intermediate' ? 'warning' : 'destructive'
                    }
                    className="capitalize"
                  >
                    {project.difficulty}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    {project.category}
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {project.duration}
                  </Badge>
                </div>

                {expandedProject === project.title && (
                  <div className="mt-4 space-y-4">
                    {/* Detailed Description */}
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <p className="whitespace-pre-line">{project.detailedDescription}</p>
                    </div>

                    {/* Learning Outcomes */}
                    <div className="space-y-3">
                      <h4 className="font-medium flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        What You ll Learn
                      </h4>
                      <ul className="space-y-2 pl-6 list-disc">
                        {project.whatYoullLearn.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Concepts */}
                    <div className="space-y-3">
                      <h4 className="font-medium">Key Concepts</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.keyConcepts.map((concept, index) => (
                          <Badge key={index} variant="outline">
                            {concept}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Resources */}
                    <div className="space-y-3">
                      <h4 className="font-medium">Resources</h4>
                      <Button asChild variant="outline" className="w-full">
                        <a href={project.codeResource} target="_blank" rel="noopener noreferrer">
                          View Code
                        </a>
                      </Button>

                    </div>

                    {/* Extensions */}
                    {project.extensions && (
                      <div className="space-y-3">
                        <h4 className="font-medium flex items-center gap-2">
                          <Star className="h-4 w-4" />
                          Project Extensions
                        </h4>
                        <ul className="space-y-2 pl-6 list-disc">
                          {project.extensions.map((extension, index) => (
                            <li key={index}>{extension}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Load More / End */}
          <div className="mt-8 text-center">
            {displayCount < filteredProjects.length ? (
              <Button
                onClick={handleLoadMore}
                variant="outline"
                className="gap-2"
              >
                Load More Projects
              </Button>
            ) : filteredProjects.length > 0 && (
              <div className="text-muted-foreground text-sm">
                You ve reached the end of the projects
              </div>
            )}
          </div>
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  );
}