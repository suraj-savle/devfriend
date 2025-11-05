import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Twitter,
  BookOpen,
  Code2,
  FileQuestion,
  ClipboardList,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-zinc-900 text-gray-300 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">DevFriend</h2>
            <p className="text-sm text-gray-400 max-w-xs">
              Your trusted companion for mastering developer interviews with curated questions and comprehensive resources.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                aria-label="Twitter"
                className="hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Interview Prep Column */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <FileQuestion size={18} />
              Interview Prep
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/interview/javascript" className="hover:text-white transition-colors">
                  JavaScript
                </Link>
              </li>
              <li>
                <Link href="/interview/react" className="hover:text-white transition-colors">
                  React
                </Link>
              </li>
              <li>
                <Link href="/interview/nodejs" className="hover:text-white transition-colors">
                  Node.js
                </Link>
              </li>
              <li>
                <Link href="/interview/system-design" className="hover:text-white transition-colors">
                  System Design
                </Link>
              </li>
              <li>
                <Link href="/interview" className="text-primary hover:text-primary/80 transition-colors font-medium">
                  View All Topics
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <BookOpen size={18} />
              Resources
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/resources" className="hover:text-white transition-colors">
                  Study Guides
                </Link>
              </li>
              <li>
                <Link href="/resources/cheatsheets" className="hover:text-white transition-colors">
                  Cheat Sheets
                </Link>
              </li>
              <li>
                <Link href="/resources/projects" className="hover:text-white transition-colors">
                  Project Ideas
                </Link>
              </li>
              <li>
                <Link href="/resources/mcqs" className="hover:text-white transition-colors">
                  Practice MCQs
                </Link>
              </li>
            </ul>

            <h3 className="font-semibold text-white mt-6 mb-4 flex items-center gap-2">
              <ClipboardList size={18} />
              Practice
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/practice/javascript" className="hover:text-white transition-colors">
                  JavaScript
                </Link>
              </li>
              <li>
                <Link href="/practice/python" className="hover:text-white transition-colors">
                  Python
                </Link>
              </li>
              <li>
                <Link href="/practice/java" className="hover:text-white transition-colors">
                  Java
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>

            <h3 className="font-semibold text-white mt-6 mb-4 flex items-center gap-2">
              <Code2 size={18} />
              Tools
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/tools/compiler" className="hover:text-white transition-colors">
                  Code Compiler
                </Link>
              </li>
              <li>
                <Link href="/tools/playground" className="hover:text-white transition-colors">
                  Code Playground
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
          <p>© {currentYear} DevFriend. All rights reserved.</p>
          <p className="mt-2 text-xs">
            Built for developers, by developers
          </p>
        </div>
      </div>
    </footer>
  );
}