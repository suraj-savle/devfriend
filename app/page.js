import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 p-5">
      {/* Navigation */}
      <nav className="container py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <CodeIcon className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">InterviewPrep</span>
        </div>
        <div className="flex gap-6">
          <Link href="/interview" className="text-sm font-medium hover:text-primary transition-colors">
            Practice
          </Link>
          <Link href="/news" className="text-sm font-medium hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
            Contact
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container py-20 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 max-w-2xl">
          Ace Your Technical Interviews
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-xl">
          Practice with hundreds of real interview questions from top tech companies.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="/interview"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Start Practicing
          </Link>
          <Link
            href="/about"
            className="px-6 py-3 border border-input rounded-lg font-medium hover:bg-accent transition-colors"
          >
            Learn More
          </Link>
        </div>
      </main>

      {/* Features Grid */}
      <section className="container py-16 grid md:grid-cols-3 gap-8">
        <FeatureCard
          icon={<CodeIcon className="h-6 w-6" />}
          title="Real Questions"
          description="Curated from actual interviews at FAANG companies and startups"
        />
        <FeatureCard
          icon={<LightbulbIcon className="h-6 w-6" />}
          title="Detailed Solutions"
          description="Comprehensive answers with code examples and explanations"
        />
        <FeatureCard
          icon={<FilterIcon className="h-6 w-6" />}
          title="Custom Practice"
          description="Filter by difficulty, topic, or company"
        />
      </section>

      {/* Footer */}
      <footer className="container py-8 border-t">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <CodeIcon className="h-5 w-5 text-primary" />
            <span className="font-medium">InterviewPrep</span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
              Terms
            </Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Component for feature cards
function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-background border rounded-lg p-6 hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-primary/10 rounded-full">{icon}</div>
        <h3 className="font-medium text-lg">{title}</h3>
      </div>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

// Simple icon components (replace with actual imports from your icon library)
function CodeIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function LightbulbIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
}

function FilterIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}