'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <img
            src="/WhatsApp_Image_2026-01-27_at_5.30.45_PM-removebg-preview.png"
            alt="NPO Logo"
            className="h-14 w-auto object-contain"
          />
        </Link>

        <div className="flex gap-8 items-center">
          <Link href="/" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">
            Home
          </Link>
          <Link href="/#about" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">
            About Us
          </Link>
          <Link href="/#mission-vision" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">
            Mission & Vision
          </Link>
          <Link href="/gallery" className="text-gray-700 hover:text-teal-600 font-medium transition-colors">
            Gallery
          </Link>
        </div>
      </nav>
    </header>
  );
}
