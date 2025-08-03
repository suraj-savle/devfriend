// import roadmapList from '@/data/roadmaps/index.json';
// import Link from 'next/link';
// import { FaCode, FaServer, FaMobile, FaDatabase } from 'react-icons/fa';

// const iconMap = {
//   frontend: <FaCode className="text-blue-500" />,
//   backend: <FaServer className="text-green-500" />,
//   mobile: <FaMobile className="text-purple-500" />,
//   database: <FaDatabase className="text-orange-500" />,
// };

// export default function RoadmapOverview() {
//   return (
//     <main className="p-6 max-w-6xl mx-auto">
//       <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
//         <FaCode className="text-blue-500" />
//         Developer Roadmaps
//       </h1>
      
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {roadmapList.map((roadmap) => (
//           <Link
//             key={roadmap.slug}
//             href={`/roadmaps/${roadmap.slug}`}
//             className="border rounded-xl p-5 hover:shadow-lg transition-all hover:border-blue-300"
//           >
//             <div className="flex items-center gap-4 mb-3">
//               <div className="text-3xl">
//                 {iconMap[roadmap.slug] || <FaCode />}
//               </div>
//               <h2 className="text-xl font-semibold">{roadmap.title}</h2>
//             </div>
//             <p className="text-sm text-gray-600">{roadmap.description}</p>
//             <div className="mt-4 text-sm text-blue-600 flex items-center">
//               View roadmap <FaLink className="ml-1 text-xs" />
//             </div>
//           </Link>
//         ))}
//       </div>
//     </main>
//   );
// }