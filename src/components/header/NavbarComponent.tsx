'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Moon, Sun } from 'lucide-react';

export default function NavbarComponent() {
  const pathname = usePathname();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [language, setLanguage] = useState<'en' | 'kh'>('en'); // default EN

  // Detect system preference and set initial mode
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(prefersDark.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsDarkMode(e.matches);
    };

    prefersDark.addEventListener('change', handleChange);
    return () => prefersDark.removeEventListener('change', handleChange);
  }, []);

  // Toggle dark/light mode manually
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark', !isDarkMode);
  };

  // Toggle language manually
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'kh' : 'en');
  };

  const navLinks = [
    { path: '/', name: language === 'en' ? 'Home' : 'ទំព័រដើម' },
    { path: '/browse', name: language === 'en' ? 'Browse' : 'រកមើល' },
    { path: '/about', name: language === 'en' ? 'About Us' : 'អំពី​ពួក​យើង' },
    { path: '/contact', name: language === 'en' ? 'Contact Us' : 'ទំនាក់ទំនង' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 border-b shadow-md 
              bg-[var(--navbar-bg)] transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold">
            <Link
              href="/"
              className="text-blue-600 dark:text-orange-400 hover:text-orange-500 transition"
            >
              DocuHub
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map((item, index) => (
              <Link
                key={index}
                href={item.path}
                className={`transition ${
                  pathname === item.path
                    ? 'text-[var(--accent)] font-semibold' // Active page stays accent
                    : 'text-[var(--light-text)] dark:text-[var(--dark-text)] hover:text-[var(--accent)]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Dark / Light Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-yellow-300" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700" />
              )}
            </button>

            {/* Language Switch */}
            <div
              onClick={toggleLanguage}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <span className="w-5 h-5">
                <img
                  src={
                    language === 'en'
                      ? 'https://flagcdn.com/w20/gb.png'
                      : 'https://flagcdn.com/w20/kh.png'
                  }
                  alt={language === 'en' ? 'UK Flag' : 'Cambodia Flag'}
                  className="rounded-2"
                />
              </span>
              <span className="text-[var(--light-text)] dark:text-[var(--dark-text)] font-medium">
                {language === 'en' ? 'EN' : 'KH'}
              </span>
            </div>

            {/* Sign Up Button */}
            <Button className="bg-[var(--accent)] text-white hover:bg-orange-600 transition-all font-semibold">
              <Link href="/signup">
                {language === 'en' ? 'Sign Up' : 'ចុះឈ្មោះ'}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
