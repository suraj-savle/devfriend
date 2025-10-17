import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "DevFriend – Developer Interview Preparation Platform",
  description:
    "Ace your developer interviews with curated coding, web dev, and system design questions. Inspired by DevInterview.io & FullStack.Cafe.",
};

export default function HomePage() {
  const topics = [
    { name: "JavaScript", count: 120, slug: "javascript" },
    { name: "React", count: 80, slug: "react" },
    { name: "Node.js", count: 60, slug: "nodejs" },
    { name: "HTML & CSS", count: 70, slug: "html-css" },
    { name: "Database", count: 50, slug: "database" },
  ];

  return (
    <section className="space-y-24">
      {/* Hero Section */}
      <div className="text-center py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Master Developer Interviews with{" "}
          <span className="text-primary">DevFriend</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
          Get access to 1000+ curated interview questions with clean answers,
          difficulty filters, and real-world examples. Learn smarter, faster.
        </p>
        <Button asChild size="lg">
          <Link href="/topics" className="flex items-center gap-2">
            Explore Topics <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>

      {/* Topics Section */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-6">Popular Interview Topics</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/interview/${topic.slug}`}
              className="border rounded-lg p-4 hover:border-primary transition"
            >
              <h3 className="font-medium text-lg">{topic.name}</h3>
              <p className="text-sm text-muted-foreground">
                {topic.count}+ Questions
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Why DevFriend?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">Clean & Focused</h3>
            <p className="text-muted-foreground text-sm">
              Distraction-free interface with only what matters — questions and
              answers.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">SEO Optimized</h3>
            <p className="text-muted-foreground text-sm">
              Every page is structured for maximum search visibility and reach.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2">Updated Regularly</h3>
            <p className="text-muted-foreground text-sm">
              Get fresh questions weekly, sourced from real interview patterns.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
