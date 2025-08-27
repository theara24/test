import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { Providers } from './providers';
import NavbarComponent from '@/components/header/NavbarComponent';
import ContactFooter from '@/components/footer/ContactFooter';
import AOSProvider from '@/components/AOSProvider';

export const metadata: Metadata = {
  title: 'Home | IPUB',
  description: 'IPUB AcademicHub',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <NavbarComponent/>
        <Providers>
          <AOSProvider>
            {children}
          </AOSProvider>
        </Providers>
        <ContactFooter/>
      </body>
    </html>
  );
}