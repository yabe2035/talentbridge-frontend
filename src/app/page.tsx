// src/app/page.tsx

import Header from "@/components/Header";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer"; // 1. NEUER IMPORT
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="bg-white text-gray-800">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="text-white text-center px-4 py-20 md:py-32 bg-gradient-to-r from-blue-700 to-blue-900">
          {/* ... Inhalt der Hero Section ... unverändert ... */}
          <div className="container mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4">
              Ihre Brücke zu internationalen Talenten
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Wir verbinden qualifizierte Fachkräfte mit führenden deutschen Unternehmen.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/for-employers/register">
                <span className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
                  Talente finden
                </span>
              </Link>
              <Link href="/candidate/register">
                <span className="bg-white text-blue-800 hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
                  Job finden
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <div className="bg-gray-100">
          <HowItWorks />
        </div>
      </main>

      <Footer /> {/* 2. NEUE KOMPONENTE EINGEFÜGT */}
      
    </div>
  );
}