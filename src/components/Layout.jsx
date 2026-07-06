import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import { BUSINESS } from '../config';

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20Priyanka%20Jewellery%2C%20I%20have%20an%20enquiry`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
      >
        <MessageCircle size={22} />
      </a>
    </div>
  );
}
