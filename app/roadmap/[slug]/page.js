import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import InteractiveRoadmap from '@/components/InteractiveRoadmap';

export async function generateStaticParams() {
  const roadmapsDirectory = path.join(process.cwd(), 'src/data/roadmaps');
  const files = fs.readdirSync(roadmapsDirectory);
  
  return files
    .filter(file => file.endsWith('.json') && file !== 'index.json')
    .map(file => ({
      slug: file.replace('.json', ''),
    }));
}

export default function RoadmapDetail({ params }) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), 'src/data/roadmaps', `${slug}.json`);
  
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  return (
    <div className="min-h-screen bg-gray-50">
      <InteractiveRoadmap data={data} slug={slug} />
    </div>
  );
}