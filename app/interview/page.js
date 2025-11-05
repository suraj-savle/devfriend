"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import interviewData from "@/data/interviews";

const languagesList = ["html", "css", "javascript", "python", "java", "react", "nodejs","mongodb", "sql","ReactNative" ];
const rolesList = ["frontend", "backend", "fullstack", "devops", "NetworkEngineer" , ];

export default function InterviewLanding() {
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Flatten all data into one array
  const allQuestions = useMemo(() => {
    return Object.values(interviewData).flat();
  }, []);

  // ✅ Count actual number of questions per language
  const languages = useMemo(() => {
    return languagesList.map((lang) => ({
      name: lang,
      questions: interviewData[lang]?.length || 0, // direct count per file
    }));
  }, []);

  // ✅ Count role-based questions by filtering allQuestions
  const roles = useMemo(() => {
    return rolesList.map((role) => ({
      name: role,
      questions: interviewData[role]?.length || 0,
    }));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6 md:p-8">
        <motion.header
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">
            Technical Interview Practice
          </h1>
          <p className="text-muted-foreground">
            Select a language or role to begin practicing common interview questions
          </p>
        </motion.header>

        <main className="space-y-12">
          {/* 🧩 Languages Section */}
          <motion.section
            className="mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">Languages</h2>
              <div className="text-muted-foreground">
                {languages.reduce((acc, lang) => acc + lang.questions, 0)}+ Questions
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {isLoading
                ? [...Array(languages.length)].map((_, i) => (
                    <div key={i} className="h-28 rounded-lg bg-muted animate-pulse" />
                  ))
                : languages.map((lang) => (
                    <motion.a
                      key={lang.name}
                      href={`/interview/${lang.name}`}
                      className="group relative p-5 bg-card hover:bg-accent border rounded-lg shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1 text-center"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="absolute top-3 right-3 text-xs text-muted-foreground">
                        {lang.questions}
                      </div>
                      <div className="flex flex-col items-center justify-center h-full">
                        <span className="text-lg font-medium text-foreground group-hover:text-primary capitalize">
                          {lang.name}
                        </span>
                      </div>
                    </motion.a>
                  ))}
            </div>
          </motion.section>

          {/* 👨‍💻 Roles Section */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">Job Roles</h2>
              <div className="text-muted-foreground">
                {roles.reduce((acc, role) => acc + role.questions, 0)}+ Questions
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {isLoading
                ? [...Array(4)].map((_, i) => (
                    <div key={i} className="h-28 rounded-lg bg-muted animate-pulse" />
                  ))
                : roles.map((role) => (
                    <motion.a
                      key={role.name}
                      href={`/interview/${role.name}`}
                      className="group relative p-5 bg-card hover:bg-accent border rounded-lg shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-1 text-center"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="absolute top-3 right-3 text-xs text-muted-foreground">
                        {role.questions}
                      </div>
                      <div className="flex flex-col items-center justify-center h-full">
                        <span className="text-lg font-medium text-foreground group-hover:text-primary capitalize">
                          {role.name}
                        </span>
                      </div>
                    </motion.a>
                  ))}
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
}
