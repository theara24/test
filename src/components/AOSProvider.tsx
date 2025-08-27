'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function AOSProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Initialize AOS
    console.log('Initializing AOS...');
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false, // Allow animations to repeat when scrolling back up
      offset: 50, // Trigger animations earlier
      delay: 0, // No delay between animations
      anchorPlacement: 'top-bottom', // Trigger animations when top of element reaches bottom of viewport
    });
    console.log('AOS initialized successfully');

    // Refresh AOS on route changes (for Next.js)
    const handleRouteChange = () => {
      AOS.refresh();
    };

    // Add event listener for route changes
    window.addEventListener('popstate', handleRouteChange);

    // Cleanup
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  return <>{children}</>;
}
