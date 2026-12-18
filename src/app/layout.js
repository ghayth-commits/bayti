import './globals.css';
import content from '@/content/ar.json';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileNav from '@/components/layout/MobileNav';
import ServiceWorkerRegister from '@/components/layout/ServiceWorkerRegister';

export const metadata = {
  title: content.brand.name,
  description: content.brand.tagline,
  manifest: '/manifest.json',
  themeColor: '#fafafa',
  appleWebApp: { capable: true, title: content.brand.name, statusBarStyle: 'default' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#fafafa',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col bg-bg text-text">
        <Header />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileNav />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}