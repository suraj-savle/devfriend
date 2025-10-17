"use client"

import {
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  BookOpen,
  Code2,
  FileQuestion,
  ClipboardList,
} from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative w-full bg-zinc-900 text-gray-300 px-6 py-12">
      <div className="w-full z-50 mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Column 1 - Company */}
          <div>
            <h2 className="text-2xl font-bold text-white">DevFriend</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
            </ul>
            <div className="flex space-x-4 mt-6 text-xl">
              <Instagram className="hover:text-white cursor-pointer" size={20} />
              <Linkedin className="hover:text-white cursor-pointer" size={20} />
              <Twitter className="hover:text-white cursor-pointer" size={20} />
              <Facebook className="hover:text-white cursor-pointer" size={20} />
            </div>
          </div>

          {/* Column 2 - Compilers & Practice */}
          <div>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Code2 size={16} /> Online Compilers
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">C Compiler</a></li>
              <li><a href="#" className="hover:text-white">C++ Compiler</a></li>
              <li><a href="#" className="hover:text-white">Java Compiler</a></li>
              <li><a href="#" className="hover:text-white">Python Compiler</a></li>
              <li><a href="#" className="hover:text-white">JavaScript Compiler</a></li>
            </ul>

            <h3 className="font-semibold text-white mt-6 mb-3 flex items-center gap-2">
              <ClipboardList size={16} /> Practice Questions
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Programming</a></li>
              <li><a href="#" className="hover:text-white">Scripting</a></li>
              <li><a href="#" className="hover:text-white">System Design</a></li>
              <li><a href="#" className="hover:text-white">Databases</a></li>
              <li><a href="#" className="hover:text-white">Puzzle</a></li>
            </ul>
          </div>

          {/* Column 3 - Interview Prep */}
          <div>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <FileQuestion size={16} /> Interview Prep
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Java Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">SQL Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">Python Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">JavaScript Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">Networking Qs</a></li>
              <li><a href="#" className="hover:text-white">System Design Qs</a></li>
              <li><a href="#" className="hover:text-primary">View All</a></li>
            </ul>

            <h3 className="font-semibold text-white mt-6 mb-3">Companies</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Amazon Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">Google Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">Facebook Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">Infosys Interview Qs</a></li>
              <li><a href="#" className="hover:text-white">Zoho Interview Qs</a></li>
              <li><a href="#" className="hover:text-primary">View All</a></li>
            </ul>
          </div>

          {/* Column 4 - Resources */}
          <div>
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <BookOpen size={16} /> Resources
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Highest Paying Jobs</a></li>
              <li><a href="#" className="hover:text-white">Exciting Project Ideas</a></li>
              <li><a href="#" className="hover:text-white">Top Java 8 Features</a></li>
              <li><a href="#" className="hover:text-white">Angular vs React</a></li>
              <li><a href="#" className="hover:text-white">Full Stack Courses</a></li>
              <li><a href="#" className="hover:text-primary">View All</a></li>
            </ul>

            <h3 className="font-semibold text-white mt-6 mb-3">Cheat Sheets</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Python</a></li>
              <li><a href="#" className="hover:text-white">C++</a></li>
              <li><a href="#" className="hover:text-white">JavaScript</a></li>
              <li><a href="#" className="hover:text-white">Git</a></li>
              <li><a href="#" className="hover:text-primary">View All</a></li>
            </ul>

            <h3 className="font-semibold text-white mt-6 mb-3">MCQs</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Java MCQ</a></li>
              <li><a href="#" className="hover:text-white">DBMS MCQ</a></li>
              <li><a href="#" className="hover:text-white">C++ MCQ</a></li>
              <li><a href="#" className="hover:text-white">Python MCQ</a></li>
              <li><a href="#" className="hover:text-primary">View All</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} DevFriend. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
