import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import NavbarComponent from '@/components/header/NavbarComponent';
import StickyBanner from '@/components/header/StickyBanner';
import ContactFooter from '@/components/footer/Footer';
import ReduxProvider from '@/lib/Provider';

// English: Poppins (replace Geist with Poppins if you want)
const poppins = Geist({
  variable: '--font-english',
  subsets: ['latin'],
});

// Khmer: Kantumroy Pro (custom) - Temporarily commented out
// const kantumroyPro = localFont({
//   src: [
//     {
//       path: 'fonts/KantumroyPro-Regular.ttf',
//       weight: '400',
//       style: 'normal',
//     },
//     {
//       path: 'fonts/KantumroyPro-Bold.ttf',
//       weight: '700',
//       style: 'normal',
//     },
//   ],
//   variable: '--font-khmer',
//   display: 'swap',
// });

export const metadata: Metadata = {
  title: 'Home | IPUB',
  description: 'IPUB AcademicHub',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`} // Removed kantumroyPro.variable temporarily
      >
        <ReduxProvider>
          {/* Navbar Section */}
          <StickyBanner />
          <NavbarComponent />

          {/* Main Content */}
          <main className="mt-20">{children}</main>

          {/* Footer Section */}
          <ContactFooter />
        </ReduxProvider>
      </body>
    </html>
  );
}