"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function About() {
  return (
    <section className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl text-center"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-600 mb-6">
          About DevFriend
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          <strong>DevFriend</strong> is a developer-focused learning platform designed to
          simplify and organize technical interview preparation. Our goal is to
          provide an easy, efficient, and distraction-free environment for
          developers to learn, practice, and grow their knowledge in different
          technologies.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          The platform offers carefully curated <strong>interview questions and answers</strong>
          across multiple programming languages and frameworks such as
          JavaScript, React, Python, Java, HTML, CSS, and more. Each question is
          structured with concise explanations, code examples, common pitfalls,
          and professional insights to help users understand both theory and
          real-world applications.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          DevFriend was built to empower students, job seekers, and professionals
          preparing for technical interviews. It’s more than just a Q&A site —
          it’s a complete knowledge companion for continuous learning,
          self-assessment, and career growth.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          <strong>Built and maintained by:</strong> Suraj Savle, a passionate
          full-stack developer focused on creating open-source, developer-friendly
          tools that make learning faster and more practical.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition duration-300"
          >
            Back to Home
          </Link>

          <Link
            href="https://github.com/your-username/devfriend"
            target="_blank"
            className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-50 transition duration-300"
          >
            View on GitHub
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
