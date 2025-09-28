'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Moon, Sun, Bell, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSession, signOut } from 'next-auth/react';

export default function NavbarUser() {
  const pathname = usePathname();
  const router = useRouter();
  const { t, i18n } = useTranslation('common');
  const { data: session } = useSession();
  const user = session?.user;
  const [mounted, setMounted] = useState(false);
  const [, forceUpdate] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<'en' | 'kh'>('en');

  useEffect(() => {
    setMounted(true);

    const savedDarkMode = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDarkMode = savedDarkMode ? savedDarkMode === 'true' : prefersDark;
    setIsDarkMode(initialDarkMode);
    document.documentElement.classList.toggle('dark', initialDarkMode);

    if (i18n?.language) setCurrentLang(i18n.language as 'en' | 'kh');
  }, [i18n]);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    localStorage.setItem('darkMode', newMode.toString());
  };

  const toggleLanguage = async () => {
    if (!mounted || !i18n?.changeLanguage) return;
    const newLang = currentLang === 'en' ? 'kh' : 'en';
    try {
      await i18n.changeLanguage(newLang);
      setCurrentLang(newLang);
      forceUpdate((prev) => prev + 1);
    } catch (err) {
      console.error('Failed to change language', err);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut({ callbackUrl: '/' });
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const handleProfileClick = () => {
    router.push('/profile');
  };

  const navLinks = [
    { path: '/', name: t('home', 'Home') },
    { path: '/browse', name: t('browse', 'Browse') },
    { path: '/about', name: t('about', 'About Us') },
    { path: '/contact', name: t('contact', 'Contact') },
  ];

  if (!mounted) return null;

  return (
    <nav className="fixed top-12 left-0 w-full z-40 border-b bg-background border-border py-2 shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <Link
          href="/"
          className="text-2xl font-bold text-secondary hover:text-accent"
        >
          DocuHub
        </Link>
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.path}
              className={`text-foreground hover:text-accent transition ${
                pathname === link.path
                  ? 'text-accent font-semibold'
                  : ''
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        {/* Desktop actions */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-muted transition"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-secondary" />
            ) : (
              <Moon className="h-5 w-5 text-secondary" />
            )}
          </button>
          <button className="p-2 rounded-full hover:bg-muted transition">
            <Bell className="h-5 w-5 text-secondary" />
          </button>
          <button className="p-2 rounded-full hover:bg-muted transition">
            <Heart className="h-5 w-5 text-secondary" />
          </button>
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={toggleLanguage}
          >
            <img
              src={currentLang === 'en' ? '/flag-UK.svg' : '/flag-Cam.svg'}
              alt="flag"
              className="w-[45px] h-[25px] rounded-[8px]"
            />
            <span className="text-foreground font-medium">
              {currentLang.toUpperCase()}
            </span>
          </div>
          {user ? (
            <Link
              href="/profile"
              className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden"
            >
              <img
                src={(user as any)?.imageUrl || '/avatar.png'}
                alt={(user as any)?.name || (user as any)?.username || 'User'}
                className="w-full h-full object-cover"
              />
            </Link>
          ) : null}
        </div>
        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg border border-border text-foreground"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          <span className="block w-5 h-0.5 bg-foreground mb-1" />
          <span className="block w-5 h-0.5 bg-foreground mb-1" />
          <span className="block w-5 h-0.5 bg-foreground" />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-3 flex flex-col gap-3">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.path}
                className={`transition ${
                  pathname === link.path
                    ? 'text-accent font-semibold'
                    : 'text-foreground hover:text-accent'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center justify-between">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-muted transition"
              >
                {isDarkMode ? (
                  <Sun className="h-5 w-5 text-secondary" />
                ) : (
                  <Moon className="h-5 w-5 text-secondary" />
                )}
              </button>
              <div
                className="flex items-center space-x-2 cursor-pointer"
                onClick={toggleLanguage}
              >
                <img
                  src={currentLang === 'en' ? '/flag-UK.svg' : '/flag-Cam.svg'}
                  alt="flag"
                  className="w-[32px] h-[20px] rounded-[6px]"
                />
                <span className="text-foreground font-medium">
                  {currentLang.toUpperCase()}
                </span>
              </div>
              <div className="flex gap-3">
                <button className="p-2 rounded-full hover:bg-muted transition">
                  <Bell className="h-5 w-5 text-secondary" />
                </button>
                <button className="p-2 rounded-full hover:bg-accent-hover transition">
                  <Heart className="h-5 w-5 text-secondary" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}