import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Search, RefreshCw, Users, Target } from "lucide-react";

export const metadata = {
  title: "DevFriend – Ace Your Developer Interviews with Curated Questions",
  description: "Master coding interviews with 1000+ curated questions in JavaScript, React, Node.js, and more. Clean answers, real-world examples, and structured learning.",
  keywords: "developer interview, coding questions, JavaScript interview, React interview, programming questions",
};

export default function HomePage() {
  const topics = [
    { name: "JavaScript", count: 120, slug: "javascript", color: "from-yellow-400 to-orange-500" },
    { name: "React", count: 80, slug: "react", color: "from-blue-400 to-cyan-500" },
    { name: "Node.js", count: 60, slug: "nodejs", color: "from-green-500 to-emerald-600" },
    { name: "HTML & CSS", count: 70, slug: "html-css", color: "from-orange-400 to-red-500" },
    { name: "Database", count: 50, slug: "database", color: "from-purple-400 to-pink-500" },
    { name: "System Design", count: 40, slug: "system-design", color: "from-indigo-500 to-purple-600" },
  ];

  const features = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Smart Search",
      description: "Quickly find questions by topic, difficulty, or keyword with our powerful search"
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Curated Content",
      description: "Hand-picked questions from real interviews at top tech companies"
    },
    {
      icon: <RefreshCw className="h-6 w-6" />,
      title: "Regular Updates",
      description: "Fresh questions added weekly based on current interview trends"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Community Driven",
      description: "Questions verified and improved by experienced developers"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Difficulty Levels",
      description: "Practice with easy, medium, and hard questions to match your level"
    }
  ];

  const stats = [
    { number: "1000+", label: "Curated Questions" },
    { number: "50+", label: "Interview Topics" },
    { number: "3", label: "Difficulty Levels" },
    { number: "24/7", label: "Available" }
  ];

  return (
    <div className="space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 -z-10" />
        <div className="text-center space-y-6 max-w-4xl mx-auto px-4">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Ace Your{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Developer
              </span>{" "}
              Interviews
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Master 1000+ curated interview questions with clean explanations, real-world examples, and structured learning paths
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button asChild size="lg" className="text-lg px-8 py-4 h-auto rounded-full">
              <Link href="/interview" className="flex items-center gap-3">
                Start Practicing Now
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 h-auto rounded-full">
              <Link href="/topics">
                Browse All Topics
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Popular Interview Topics</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive coverage of essential technologies and concepts asked in technical interviews
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/interview/${topic.slug}`}
              className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-primary"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
              <div className="relative space-y-3">
                <h3 className="font-semibold text-xl">{topic.name}</h3>
                <p className="text-muted-foreground">{topic.count}+ Questions</p>
                <div className="flex items-center text-sm text-primary font-medium">
                  Start practicing
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/topics" className="flex items-center gap-2">
              View All Topics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Why Choose DevFriend?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to prepare for your next technical interview in one place
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative p-6 rounded-2xl border bg-card transition-all duration-300 hover:shadow-md hover:border-primary/50"
            >
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="relative rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-8 md:p-12 text-white">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              Ready to Master Your Next Interview?
            </h2>
            <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
              Join thousands of developers who have aced their interviews with DevFriend
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8 py-4 h-auto text-lg">
              <Link href="/interview" className="flex items-center gap-2">
                Start Learning Free
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}