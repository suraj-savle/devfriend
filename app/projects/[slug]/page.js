// app/projects/[slug]/page.js
import projectsData from '@/data/projects';
import ProjectsClient from './projectClient';
// filepath: c:\Users\Suraj\Desktop\devfriend\app\projects\[slug]\page.js
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return Object.keys(projectsData).map((key) => ({
    slug: key
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  const title = `${slug.replace(/-/g, ' ')} Projects`;
  const description = `Build your skills with our curated collection of ${title}`;
  
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://yourdomain.com/projects/${slug}`,
      siteName: 'DevProjects',
      type: 'website',
      images: [{
        url: `https://yourdomain.com/api/og?title=${encodeURIComponent(title)}&type=project`,
        width: 1200,
        height: 630,
      }],
    },
  };
}

// Make the page component async
export default async function ProjectPage({ params }) {
  // Properly await the params
  const { slug } = params;
  
  if (!projectsData[slug]) {
    notFound();
  }

  const projects = projectsData[slug] || [];
  
  return (
    <div className="container">
      <ProjectsClient projects={projects} slug={slug} />
    </div>
  );
}