// src/app/jobs/[slug]/page.tsx

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

// DIESELBEN FAKE-DATEN WIE AUF DER ÜBERSICHTSSEITE.
// Später kommt das aus einer zentralen Quelle (API/Datenbank).
const mockJobs = [
  { id: 1, title: "Softwareentwickler (m/w/d) - React", company: "Tech Solutions GmbH", location: "Berlin, Deutschland", type: "Vollzeit", slug: "softwareentwickler-react-berlin", description: "Entwickeln Sie innovative Web-Anwendungen mit React und TypeScript in einem agilen Team.", responsibilities: ["Neuentwicklung von Features", "Code Reviews", "Optimierung der Performance"], qualifications: ["Sehr gute Kenntnisse in React", "Erfahrung mit TypeScript", "Teamfähigkeit"] },
  { id: 2, title: "UX/UI Designer", company: "Creative Minds AG", location: "München, Deutschland", type: "Vollzeit", slug: "ux-ui-designer-muenchen", description: "Gestalten Sie intuitive und ansprechende Benutzeroberflächen für unsere mobilen und Web-Produkte.", responsibilities: ["Erstellung von Wireframes und Prototypen", "Durchführung von User-Tests", "Pflege des Design Systems"], qualifications: ["Erfahrung mit Figma oder Sketch", "Ein starkes Portfolio", "Kreativität"] },
  { id: 3, title: "DevOps Engineer", company: "Cloud Masters", location: "Hamburg, Deutschland", type: "Teilzeit", slug: "devops-engineer-hamburg", description: "Automatisieren und optimieren Sie unsere CI/CD-Pipelines und unsere Cloud-Infrastruktur auf AWS.", responsibilities: ["Verwaltung der AWS-Infrastruktur", "Verbesserung der CI/CD-Prozesse", "Monitoring und Alerting"], qualifications: ["Erfahrung mit AWS", "Kenntnisse in Docker und Kubernetes", "Scripting-Kenntnisse"] },
  { id: 4, title: "Data Scientist", company: "Innovate AI", location: "Frankfurt, Deutschland", type: "Vollzeit", slug: "data-scientist-frankfurt", description: "Analysieren Sie große Datenmengen und entwickeln Sie Machine-Learning-Modelle zur Verbesserung unserer Produkte.", responsibilities: ["Datenanalyse und -visualisierung", "Entwicklung von ML-Modellen", "Präsentation der Ergebnisse"], qualifications: ["Sehr gute Python-Kenntnisse", "Erfahrung mit TensorFlow oder PyTorch", "Statistisches Verständnis"] },
  { id: 5, title: "Frontend Entwickler - Next.js", company: "Web-Wizards Inc.", location: "Köln, Deutschland", type: "Vollzeit", slug: "frontend-entwickler-nextjs-koeln", description: "Bauen Sie hochperformante und SEO-freundliche Webseiten mit Next.js und Vercel.", responsibilities: ["Umsetzung von Designs in Code", "API-Anbindung", "Qualitätssicherung"], qualifications: ["Sehr gute Kenntnisse in Next.js", "Erfahrung mit TailwindCSS", "Verständnis für SEO"] },
];

// Next.js übergibt uns automatisch die "params" aus der URL.
export default function JobDetailPage({ params }: { params: { slug: string } }) {
  
  // Wir suchen den Job in unseren Fake-Daten, der zum Slug aus der URL passt.
  const job = mockJobs.find(job => job.slug === params.slug);

  // Fallback, falls ein Job nicht gefunden wird (z.B. bei alter URL)
  if (!job) {
    return (
      <div className="bg-white min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-bold">Job nicht gefunden</h1>
          <p className="mt-4">Der gesuchte Job konnte leider nicht gefunden werden.</p>
          <Link href="/jobs">
            <span className="mt-8 inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700">
              Zurück zur Job-Übersicht
            </span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Job Header */}
          <div className="bg-gray-50 p-8 rounded-lg mb-8">
            <h1 className="text-4xl font-bold text-gray-800">{job.title}</h1>
            <p className="text-xl text-gray-600 mt-2">{job.company}</p>
            <div className="mt-4 flex items-center space-x-4 text-gray-500">
              <span>{job.location}</span>
              <span>&bull;</span>
              <span>{job.type}</span>
            </div>
          </div>

          {/* Job Details */}
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold">Stellenbeschreibung</h2>
            <p>{job.description}</p>
            
            <h2 className="text-2xl font-semibold mt-8">Ihre Aufgaben</h2>
            <ul>
              {job.responsibilities.map((item, index) => <li key={index}>{item}</li>)}
            </ul>

            <h2 className="text-2xl font-semibold mt-8">Ihr Profil</h2>
            <ul>
              {job.qualifications.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>

          {/* Apply Button */}
          <div className="mt-12 text-center">
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-12 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
              Jetzt bewerben
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}