"use client"

import { Skeleton } from "@/components/ui/skeleton";
import { NewsCard } from "./news-card";

export function NewsList({ news, loading, error }) {
  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">
        <p>Error loading news: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {news.map((item) => (
        <NewsCard key={item.id} item={item} />
      ))}
    </div>
  );
} 