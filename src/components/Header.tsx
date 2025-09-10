// src/components/Header.tsx

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-blue-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <span className="text-2xl font-bold cursor-pointer">TalentBridge</span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/jobs">
            <span className="hover:text-blue-200 cursor-pointer">Jobs</span>
          </Link>
          <Link href="/for-employers">
            <span className="hover:text-blue-200 cursor-pointer">Für Arbeitgeber</span>
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/login">
            <span className="hover:text-blue-200 cursor-pointer">Login</span>
          </Link>
          <Link href="/register">
            <span className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md cursor-pointer">
              Registrieren
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}