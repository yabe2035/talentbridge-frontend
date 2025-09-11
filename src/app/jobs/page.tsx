// src/app/jobs/page.tsx

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JobCard from "@/components/JobCard";

// Später kommen diese Daten aus unserer Datenbank!
const mockJobs = [
  { id: 1, title: "Softwareentwickler (m/w/d) - React", company: "Tech Solutions GmbH", location: "Berlin, Deutschland", type: "Vollzeit", slug: "softwareentwickler-react-berlin" },
  { id: 2, title: "UX/UI Designer", company: "Creative Minds AG", location: "München, Deutschland", type: "Vollzeit", slug: "ux-ui-designer-muenchen" },
  { id: 3, title: "DevOps Engineer", company: "Cloud Masters", location: "Hamburg, Deutschland", type: "Teilzeit", slug: "devops-engineer-hamburg" },
  { id: 4, title: "Data Scientist", company: "Innovate AI", location: "Frankfurt, Deutschland", type: "Vollzeit", slug: "data-scientist-frankfurt" },
  { id: 5, title: "Frontend Entwickler - Next.js", company: "Web-Wizards Inc.", location: "Köln, Deutschland", type: "Vollzeit", slug: "frontend-entwickler-nextjs-koeln" },
];

export default function JobsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">Offene Stellen</h1>
        <p className="text-center text-gray-600 mb-10">Finden Sie Ihre nächste Herausforderung in Deutschland.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Hier mappen wir über unsere Fake-Daten und erstellen für jeden Job eine JobCard */}
          {mockJobs.map((job) => (
            <JobCard 
              key={job.id} // Wichtig für React, um die Elemente zu unterscheiden
              title={job.title}
              company={job.company}
              location={job.location}
              type={job.type}
              slug={job.slug}
            />
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}