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

  // Initialize dark mode from localStorage or system preference
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;

    const initialDarkMode =
      savedDarkMode !== null ? savedDarkMode === 'true' : prefersDark;

    setIsDarkMode(initialDarkMode);
  }, []);

  // Apply theme whenever state changes
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('darkMode', isDarkMode.toString());
  }, [isDarkMode]);

  // Toggle theme
  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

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
      className={`sticky top-0 left-0 py-2 w-full z-40 border-b shadow-md
               bg-background border-border transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold">
            <Link
              href="/"
              className="text-secondary hover:text-accent transition"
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
                    ? 'text-accent font-semibold' // Active page stays accent
                    : 'text-foreground hover:text-accent'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Dark / Light Toggle (icon stays the same) */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-muted transition"
              title={language === 'en' ? (isDarkMode ? 'Light mode' : 'Dark mode') : ''}
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-secondary" />
              ) : (
                <Moon className="h-5 w-5 text-secondary" />
              )}
            </button>

            {/* Language Switch */}
            <div
              onClick={toggleLanguage}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <span className="w-[45px] h-[25px]">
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
              <span className="text-foreground font-medium">
                {language === 'en' ? 'EN' : 'KH'}
              </span>
            </div>

            {/* Sign Up Button */}
            <Button className="bg-accent text-white hover:bg-accent/90 transition-all font-semibold">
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
