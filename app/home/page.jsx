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
import { Clock, ExternalLink } from "lucide-react";
import { useEffect, useState } from 'react';
import { Skeleton } from "@/components/ui/skeleton";

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('/api/news');
        if (!response.ok) {
          throw new Error('Failed to fetch news');
        }
        const data = await response.json();
        setNews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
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
                  <BreadcrumbPage className="line-clamp-1">
                    News & Updates
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        
        <div className="flex-1 p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              📰 Latest News
            </h1>
            <p className="text-muted-foreground">
              Stay updated with the latest announcements and developments
            </p>
          </div>

          {loading ? (
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-40 w-full rounded-lg" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">
              <p>Error loading news: {error}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {news.map((item) => (
                <article 
                  key={item.id}
                  className={`rounded-lg border overflow-hidden ${item.isSponsored ? 'bg-muted/30' : 'bg-background'}`}
                >
                  {item.isSponsored && (
                    <div className="px-4 pt-3 pb-1 text-xs font-medium text-muted-foreground">
                      SPONSORED
                    </div>
                  )}
                  
                  <div className="p-4">
                    <h2 className="text-xl font-semibold mb-2">
                      {item.title}
                    </h2>
                    
                    <p className="text-muted-foreground mb-4">
                      {item.content}
                    </p>
                    
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="rounded-lg mb-4 w-full h-auto max-h-64 object-cover"
                      />
                    )}
                    
                    {item.video && (
                      <div className="aspect-video mb-4 rounded-lg overflow-hidden">
                        <iframe
                          src={item.video}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {new Date(item.publishedAt).toLocaleDateString()}
                      </div>
                      
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                      >
                        Read more <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  );
}