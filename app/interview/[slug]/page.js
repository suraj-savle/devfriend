// app/interview/[slug]/page.js
import interviewData from '@/data/interviews';
import InterviewClient from './InterviewClient';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return Object.keys(interviewData).map((key) => ({
    slug: key
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  const title = `${slug.replace(/-/g, ' ')} Interview Questions`;
  const description = `Practice ${title} with our curated collection of interview questions and answers`;
  
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://yourdomain.com/interview/${slug}`,
      siteName: 'InterviewPrep',
      type: 'website',
      images: [{
        url: `https://yourdomain.com/api/og?title=${encodeURIComponent(title)}`,
        width: 1200,
        height: 630,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`https://yourdomain.com/api/og?title=${encodeURIComponent(title)}`],
    },
  };
}

export default function InterviewPage({ params }) {
  const { slug } = params;
  
  if (!interviewData[slug]) {
    notFound();
  }

  const questions = interviewData[slug] || [];
  
  return (
    <div className="container" suppressHydrationWarning>
      <InterviewClient questions={questions} slug={slug} />
    </div>
  );
}