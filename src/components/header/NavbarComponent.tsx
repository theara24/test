'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Moon, Sun, Menu, X } from 'lucide-react';

export default function NavbarComponent() {
  const pathname = usePathname();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<'en' | 'kh'>('en'); // default EN
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDarkMode(savedDarkMode);
    applyTheme(savedDarkMode);
  }, []);

  // Apply theme to document
  const applyTheme = (dark: boolean) => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Toggle theme
  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    applyTheme(newDarkMode);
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
    <>
      {/* Middle Dark Blue-Grey Band - Contact Info & Social Media */}
      <div className="sticky top-0 left-0 bg-gray-700 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            {/* Left Side - Contact Information */}
            <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-6">
              {/* Email */}
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <span className="text-foreground font-medium text-xs">docuhub@gmail.com</span>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <span className="text-foreground font-medium text-xs">+855-123-12123</span>
              </div>
            </div>

            {/* Right Side - Social Media */}
            <div className="flex items-center space-x-2">
              <span className="text-foreground font-medium text-xs mr-2">Follow Us:</span>
              
              {/* Twitter */}
              <div className="w-6 h-6 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors">
                <a href="#" className="text-white hover:text-gray-100">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
              </div>

              {/* Facebook */}
              <div className="w-6 h-6 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors">
                <a href="#" className="text-white hover:text-gray-100">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>

              {/* Instagram */}
              <div className="w-6 h-6 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors">
                <a href="#" className="text-white hover:text-gray-100">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>

              {/* GitHub */}
              <div className="w-6 h-6 bg-gray-600 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors">
                <a href="#" className="text-white hover:text-gray-100">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 4.624-5.479 4.862.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White Band - Main Navigation Bar */}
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

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-foreground hover:bg-muted transition"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border">
                {navLinks.map((item, index) => (
                  <Link
                    key={index}
                    href={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition ${
                      pathname === item.path
                        ? 'text-accent font-semibold'
                        : 'text-foreground hover:text-accent'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Dark Mode Toggle */}
                <button
                  onClick={toggleDarkMode}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-accent transition"
                >
                  {language === 'en' ? (isDarkMode ? '🌞 Light Mode' : '🌙 Dark Mode') : ''}
                </button>

                {/* Mobile Language Switch */}
                <div
                  onClick={toggleLanguage}
                  className="flex items-center space-x-2 cursor-pointer px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-accent transition"
                >
                  <span className="w-[30px] h-[20px]">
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
                  <span>{language === 'en' ? 'EN' : 'KH'}</span>
                </div>

                {/* Mobile Sign Up Button */}
                <div className="px-3 py-2">
                  <Button className="w-full bg-accent text-white hover:bg-accent/90 transition-all font-semibold">
                    <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                      {language === 'en' ? 'Sign Up' : 'ចុះឈ្មោះ'}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
