// src/components/HowItWorks.tsx

// HIER IST DER "AUSWEIS" FÜR UNSERE VARIABLEN
interface StepCardProps {
  number: string;
  title: string;
  description: string;
}

// Hier sagen wir der Funktion: "Jeder Gast muss den Ausweis 'StepCardProps' vorzeigen"
function StepCard({ number, title, description }: StepCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center text-gray-800">
      <div className="mb-4 text-3xl font-bold text-blue-600 bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center">
        {number}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

// Dies ist die Haupt-Komponente für den gesamten Abschnitt.
export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          So einfach funktioniert's
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StepCard 
            number="1"
            title="Profil anlegen"
            description="Arbeitgeber erstellen ihr Firmenprofil, Bewerber laden ihre Unterlagen hoch – einfach und sicher."
          />
          <StepCard 
            number="2"
            title="Passende Jobs finden"
            description="Unsere Plattform matcht automatisch die passenden Kandidaten mit den ausgeschriebenen Stellen."
          />
          <StepCard 
            number="3"
            title="Vermittlung & Start"
            description="Wir unterstützen bei den Formalitäten. Arbeitgeber zahlen erst bei erfolgreicher Vermittlung."
          />
        </div>
      </div>
    </section>
  );
}