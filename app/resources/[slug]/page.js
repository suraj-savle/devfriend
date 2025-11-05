"use client";

import { useParams } from "next/navigation";
import resourceData from "@/data/resources";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ResourceCategoryPage() {
  const { slug } = useParams();
  const resources = resourceData[slug];

  if (!resources) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <h2 className="text-2xl font-semibold mb-2">Category Not Found</h2>
        <p className="text-muted-foreground mb-4">
          The resource category you re looking for doesnt exist yet.
        </p>
        <Link
          href="/resources"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Back to Resources
        </Link>
      </div>
    );
  }

  // Check if this is the frontend roadmap (assuming it has weeks property)
  const isRoadmap = resources.weeks;

  if (!isRoadmap) {
    // Original layout for regular resources
    return (
      <div className="max-w-5xl mx-auto p-6 md:p-10">
        <motion.h1
          className="text-3xl font-bold mb-8 capitalize text-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {slug} Resources
        </motion.h1>

        <div className="grid sm:grid-cols-2 gap-6">
          {resources.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="p-6 bg-card border rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {item.description}
              </p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
              >
                Visit Resource →
              </a>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/resources"
            className="px-5 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition duration-300"
          >
            Back to Resources
          </Link>
        </div>
      </div>
    );
  }

  // Roadmap layout
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10">
      {/* Header */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-4 text-foreground">
          {resources.title}
        </h1>
        <p className="text-lg text-muted-foreground mb-4 max-w-3xl mx-auto">
          {resources.description}
        </p>
        <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
          Duration: {resources.duration}
        </div>
      </motion.div>

      {/* Weeks */}
      <div className="space-y-8 mb-16">
        {resources.weeks.map((week, index) => (
          <motion.div
            key={week.week}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card border rounded-xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-600 text-white rounded-full font-bold text-lg">
                {week.week}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {week.focus}
                </h2>
                <p className="text-muted-foreground">Week {week.week}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Topics */}
              <div>
                <h3 className="font-semibold text-lg mb-4 text-foreground">
                  Topics Covered
                </h3>
                <ul className="space-y-2">
                  {week.topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="font-semibold text-lg mb-4 text-foreground">
                  Learning Resources
                </h3>
                <div className="space-y-4">
                  {/* Websites */}
                  {week.resources.websites && (
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">
                        Websites
                      </h4>
                      <div className="space-y-2">
                        {week.resources.websites.map((resource, i) => (
                          <a
                            key={i}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-indigo-600 hover:text-indigo-800 text-sm hover:underline"
                          >
                            {resource.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* YouTube */}
                  {week.resources.youtube && (
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">
                        YouTube
                      </h4>
                      <div className="space-y-2">
                        {week.resources.youtube.map((video, i) => (
                          <a
                            key={i}
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-indigo-600 hover:text-indigo-800 text-sm hover:underline"
                          >
                            {video.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Goal & Project */}
            <div className="mt-6 grid md:grid-cols-2 gap-6 pt-6 border-t">
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Weekly Goal</h4>
                <p className="text-sm text-muted-foreground">{week.goal}</p>
              </div>
              {week.project && (
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">Project</h4>
                  <p className="text-sm text-muted-foreground">{week.project}</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Practice Platforms */}
      {resources.practice && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-6 text-foreground">
            Practice Platforms
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {resources.practice.map((platform, index) => (
              <a
                key={index}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-card border rounded-lg hover:shadow-md transition-all hover:-translate-y-1"
              >
                <h3 className="font-semibold text-foreground mb-2">
                  {platform.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {platform.description}
                </p>
              </a>
            ))}
          </div>
        </motion.div>
      )}

      {/* Additional Sections */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Focus Areas */}
        {resources.focusAreas2025 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-4 text-foreground">
              2025 Focus Areas
            </h2>
            <ul className="space-y-3">
              {resources.focusAreas2025.map((area, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground">{area}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Essential Tips */}
        {resources.essentialTips && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold mb-4 text-foreground">
              Essential Tips
            </h2>
            <ul className="space-y-3">
              {resources.essentialTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground" dangerouslySetInnerHTML={{ 
                    __html: tip.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                  }} />
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>

      {/* Back Button */}
      <div className="text-center">
        <Link
          href="/resources"
          className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition duration-300"
        >
          ← Back to Resources
        </Link>
      </div>
    </div>
  );
}