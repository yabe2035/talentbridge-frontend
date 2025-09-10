// src/components/Footer.tsx

import Link from 'next/link';

// Eine kleine Komponente für die Social-Media-Icons, damit wir den Code nicht wiederholen.
// Im Moment sind es nur Platzhalter-Buchstaben. Später können wir hier echte SVGs einfügen.
function SocialIcon({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="bg-gray-700 hover:bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors">
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Spalte 1: Logo & Info */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-2">TalentBridge</h3>
            <p className="text-gray-400">Ihre Brücke zu internationalen Talenten.</p>
          </div>

          {/* Spalte 2: Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link href="/jobs"><span className="hover:text-white cursor-pointer">Jobangebote</span></Link></li>
              <li><Link href="/for-employers"><span className="hover:text-white cursor-pointer">Für Arbeitgeber</span></Link></li>
              <li><Link href="/about-us"><span className="hover:text-white cursor-pointer">Über Uns</span></Link></li>
            </ul>
          </div>

          {/* Spalte 3: Rechtliches */}
          <div>
            <h4 className="font-semibold text-white mb-4">Rechtliches</h4>
            <ul className="space-y-2">
              <li><Link href="/imprint"><span className="hover:text-white cursor-pointer">Impressum</span></Link></li>
              <li><Link href="/privacy"><span className="hover:text-white cursor-pointer">Datenschutz</span></Link></li>
              <li><Link href="/terms"><span className="hover:text-white cursor-pointer">AGB</span></Link></li>
            </ul>
          </div>

          {/* Spalte 4: Social Media */}
          <div>
            <h4 className="font-semibold text-white mb-4">Folgen Sie uns</h4>
            <div className="flex space-x-4">
              <SocialIcon href="#">X</SocialIcon>
              <SocialIcon href="#">L</SocialIcon>
              <SocialIcon href="#">F</SocialIcon>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} TalentBridge. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}