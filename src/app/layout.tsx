import './globals.css';
import { Providers } from './providers';
import NavbarComponent from '../components/header/NavbarComponent';
import Footer from '../components/footer/Footer';
import AOSProvider from '../components/AOSProvider';

export const metadata = {
  title: 'DocuHub',
  description: 'Docs & Knowledge Hub',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-white text-gray-900 dark:bg-[#0F172A] dark:text-[#FFFFFF]">
        <NavbarComponent />
        <Providers>
          <AOSProvider>
            {children}
          </AOSProvider>
        </Providers>
        <Footer/>
      </body>
    </html>
  );
}
