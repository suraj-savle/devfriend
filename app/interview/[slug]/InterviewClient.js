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
import { NewsList } from "@/components/news/news-list";
import { useMemo, useState } from 'react';

import { Search, Filter, ChevronDown, ChevronUp, Code, AlertTriangle, Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function InterviewClient({ questions: allQuestions, slug }) {
  const [displayCount, setDisplayCount] = useState(10);
  const [filter, setFilter] = useState({
    difficulty: 'all',
    search: ''
  });
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter(q => {
      const matchesDifficulty = filter.difficulty === 'all' || q.difficulty === filter.difficulty;
      const matchesSearch = !filter.search ||
        q.question.toLowerCase().includes(filter.search.toLowerCase()) ||
        q.answer.toLowerCase().includes(filter.search.toLowerCase()) ||
        (q.tags && q.tags.some(tag => tag.toLowerCase().includes(filter.search.toLowerCase())));
      return matchesDifficulty && matchesSearch;
    });
  }, [allQuestions, filter]);

  const questionsToShow = filteredQuestions.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 10);
  };

  const toggleExpand = (id) => {
    setExpandedQuestion(expandedQuestion === id ? null : id);
  };

  if (!allQuestions.length) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="text-muted-foreground mb-4">
          <Code className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-xl font-medium mb-2">No questions found</h3>
        <p className="text-muted-foreground">
          We couldn t find any questions for this topic. Check back later!
        </p>
      </div>
    );
  }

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
                  <BreadcrumbPage className="line-clamp-1">
                    Interview Preparation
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
              {slug.replace(/-/g, ' ')} Interview Questions
            </h1>
            <p className="text-muted-foreground">
              {allQuestions.length}+ curated questions to help you prepare
            </p>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search questions, answers, or tags..."
                value={filter.search}
                onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                className="pl-9"
              />
            </div>

            <div className="w-full sm:w-[200px]">
              <Select
                value={filter.difficulty}
                onValueChange={(value) => setFilter({ ...filter, difficulty: value })}
              >
                <SelectTrigger className="w-full">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Difficulty" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Info */}
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-medium">{questionsToShow.length}</span> of{' '}
              <span className="font-medium">{filteredQuestions.length}</span> questions
              {filter.difficulty !== 'all' && (
                <span> • Filtered by <span className="capitalize font-medium">{filter.difficulty}</span></span>
              )}
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {questionsToShow.map((q) => (
              <div
                key={q.id}
                className="p-6 rounded-lg border bg-card hover:border-primary/30 transition-colors"
              >
                <div
                  className="flex items-start justify-between cursor-pointer"
                  onClick={() => toggleExpand(q.id)}
                >
                  <h3 className="font-medium text-lg pr-4">
                    {q.question}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(q.id);
                    }}
                  >
                    {expandedQuestion === q.id ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {expandedQuestion === q.id && (
                  <div className="mt-4 space-y-4">
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <p className="whitespace-pre-line">{q.answer}</p>
                    </div>

                    {q.code && (
                      <div className="mt-4">
                        <pre className="p-4 bg-muted/50 rounded-md overflow-x-auto text-sm">
                          <code>{q.code}</code>
                        </pre>
                      </div>
                    )}

                    {/* Additional Info */}
                    <div className="space-y-3">
                      {q.proTip && (
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                            <span className="text-sm font-medium text-blue-600 dark:text-blue-300">Pro Tip</span>
                          </div>
                          <p className="text-sm">{q.proTip}</p>
                        </div>
                      )}

                      {q.gotcha && (
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                            <span className="text-sm font-medium text-amber-600 dark:text-amber-300">Watch Out</span>
                          </div>
                          <p className="text-sm">{q.gotcha}</p>
                        </div>
                      )}
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <Badge
                        variant={
                          q.difficulty === 'easy' ? 'success' :
                            q.difficulty === 'medium' ? 'warning' : 'destructive'
                        }
                        className="capitalize"
                      >
                        {q.difficulty}
                      </Badge>

                      {q.tags?.map(tag => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Load More / End */}
          <div className="mt-8 text-center">
            {displayCount < filteredQuestions.length ? (
              <Button
                onClick={handleLoadMore}
                variant="outline"
                className="gap-2"
              >
                Load More Questions
              </Button>
            ) : filteredQuestions.length > 0 && (
              <div className="text-muted-foreground text-sm">
                Youve reached the end of the questions
              </div>
            )}
          </div>
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  );
}