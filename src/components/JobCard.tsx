// src/components/JobCard.tsx

import Link from 'next/link';

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  type: string;
  slug: string; // Eine URL-freundliche Version des Titels
}

export default function JobCard({ title, company, location, type, slug }: JobCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-xl hover:border-blue-500 transition-all duration-300">
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600 mt-1">{company}</p>
      <p className="text-gray-500 mt-4 text-sm">{location}</p>
      <div className="mt-4 flex justify-between items-center">
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          {type}
        </span>
        <Link href={`/jobs/${slug}`}>
          <span className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer">
            Details ansehen &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
}