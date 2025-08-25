'use client';

import ContactFooter from '@/components/footer/Footer';
import NavbarComponent from '@/components/header/NavbarComponent';
import StickyBanner from '@/components/header/StickyBanner';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <StickyBanner />
      {/* Header/Navbar */}
      <NavbarComponent />

      {/* Main Content */}
      <main className="flex-1">
        {/* Your main page content goes here */}
        <div className="container mx-auto px-4 py-8">
          {/* Add your page content here */}
        </div>
      </main>

      {/* Footer */}
      <ContactFooter />
    </div>
  );
}
