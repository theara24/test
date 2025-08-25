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
      className={`fixed top-12 left-0 py-2 w-full z-40 border-b shadow-md 
               bg-gray-50 dark:bg-gray-900 transition-colors duration-300`}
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
                    : 'text-gray-900 dark:text-gray-50 hover:text-[var(--accent)]'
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
                <Sun className="h-5 w-5 text-blue-500" />
              ) : (
                <Moon className="h-5 w-5 text-blue-500" />
              )}
            </button>

            {/* Language Switch */}
            <div
              onClick={toggleLanguage}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <span className="w-[50px] h-[30px]">
                <img
                  src={
                    language === 'en'
                      ? 'https://img.freepik.com/free-vector/illustration-uk-flag_53876-18166.jpg?semt=ais_hybrid&w=740&q=80'
                      : 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Flag_of_Cambodia.svg/960px-Flag_of_Cambodia.svg.png'
                  }
                  alt={language === 'en' ? 'UK Flag' : 'Cambodia Flag'}
                  className="rounded-[8px] w-full h-full"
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
