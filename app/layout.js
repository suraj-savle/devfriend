// app/layout.js
import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "DevFriend – Ace Your Next Developer Interview",
  description:
    "Prepare for your next developer interview with curated questions and answers on JavaScript, React, Node.js, and more. Free, categorized, and SEO-optimized for your success.",
  openGraph: {
    title: "DevFriend – Developer Interview Questions & Answers",
    description:
      "Get interview-ready with curated coding and web dev interview questions.",
    url: "https://yourdomain.com",
    siteName: "DevFriend",
    images: [
      {
        url: "https://yourdomain.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevFriend – Developer Interview Questions & Answers",
    description:
      "Curated developer interview prep questions and answers for all skill levels.",
    images: ["https://yourdomain.com/og-image.jpg"],
  },
  keywords: [
    "developer interview questions",
    "frontend interview questions",
    "javascript interview questions",
    "react interview prep",
    "fullstack interview questions",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground`}>
        <Navbar />
        <main className="min-h-screen container mx-auto px-4 py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
