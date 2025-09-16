'use client';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useAuth } from '@/components/contexts/auth-context';
import NavbarGuest from './NavbarGuest';
import NavbarUser from './NavbarUser';
import { Skeleton } from '@/components/ui/skeleton';

function NavbarSkeleton() {
  return (
    <nav className="fixed top-14 left-0 w-full z-40 border-b bg-background border-border py-2 shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <Skeleton className="h-10 w-32" /> {/* Logo */}
        <div className="hidden md:flex space-x-6">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-16" />
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-24" />
        </div>
        <Skeleton className="md:hidden h-8 w-8" /> {/* Mobile menu */}
      </div>
    </nav>
  );
}

export default function NavbarWrapper() {
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useAuth();
  const {data: session, status} = useSession(); 
  const hiddenPaths = ['/login', '/register', '/dashboard', '/student', '/mentor'];
  const shouldHideNavbar = hiddenPaths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  if (shouldHideNavbar) return null;

  // Show skeleton while loading authentication state
  if (isLoading) {
    return <NavbarSkeleton />;
  }

  return isAuthenticated ? <NavbarUser /> : <NavbarGuest />;
}
