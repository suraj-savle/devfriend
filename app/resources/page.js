"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import resourceData from "@/data/resources";

export default function ResourcesLanding() {
  const [isLoading, setIsLoading] = useState(true);

  const categories = Object.keys(resourceData).map((name) => ({
    name,
    count: resourceData[name].length,
  }));

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      <motion.header
        className="mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Developer Resources
        </h1>
        <p className="text-muted-foreground">
          Explore curated learning materials, documentation, and tools by category.
        </p>
      </motion.header>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {isLoading
          ? [...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-28 bg-muted rounded-lg animate-pulse"
              ></div>
            ))
          : categories.map((cat) => (
              <motion.a
                key={cat.name}
                href={`/resources/${cat.name}`}
                className="group relative p-6 bg-card hover:bg-accent border rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-1 text-center"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="absolute top-3 right-3 text-xs text-muted-foreground">
                  {cat.count}+
                </div>
                <div className="flex flex-col items-center justify-center h-full">
                  <span className="text-lg font-medium capitalize group-hover:text-primary">
                    {cat.name}
                  </span>
                </div>
              </motion.a>
            ))}
      </div>
    </div>
  );
}
