"use client"

import { Clock, ExternalLink } from "lucide-react"

export function NewsCard({ item }) {
  return (
    <div className={`relative rounded-lg border overflow-hidden ${
      item.isSponsored ? 'bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20' : 'bg-background'
    }`}>
      {/* Sponsored badge */}
      {item.isSponsored && (
        <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
          Sponsored
        </div>
      )}
      
      {/* Video player (if exists) */}
      {item.video && (
        <div className="aspect-video w-full">
          <iframe
            src={item.video}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">
          {item.title}
        </h2>
        
        <p className="text-muted-foreground mb-4">
          {item.content}
        </p>
        
        {item.image && !item.video && (
          <img
            src={item.image}
            alt={item.title}
            className="rounded-lg mb-4 w-full h-auto max-h-64 object-cover"
          />
        )}
        
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            {new Date(item.publishedAt).toLocaleDateString()}
          </span>
          
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-primary hover:underline"
          >
            Read more <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}