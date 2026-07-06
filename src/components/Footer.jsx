import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../config';
import { CATEGORIES } from '../data/catalog';

export default function Footer() {
  return (
    <footer className="mt-16 bg-maroon-dark text-cream/90">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
          {[
            ['💯', 'BIS Hallmarked', '100% certified gold'],
            ['🔄', 'Lifetime Exchange', 'Easy buyback policy'],
            ['🛡️', 'Trust of Raipur', 'Trusted since years'],
            ['🚚', 'Home Delivery', 'Safe & insured'],
          ].map(([i, t, s]) => (
            <div key={t}>
              <div className="text-2xl">{i}</div>
              <p className="mt-1 font-serif text-lg text-gold-light">{t}</p>
              <p className="text-xs text-cream/60">{s}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-gold-light">
              <span className="font-serif text-2xl">P</span>
            </div>
            <div>
              <p className="font-serif text-xl text-gold-light">Priyanka Jewellery</p>
              <p className="-mt-1 text-[10px] uppercase tracking-[0.2em] text-cream/60">
                {BUSINESS.tagline}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-cream/70">
            Exquisite gold, diamond &amp; silver jewellery for every celebration — crafted with
            trust and tradition.
          </p>
          <div className="mt-4 flex gap-3">
            <Social href="#" label="Instagram"><Instagram size={17} /></Social>
            <Social href="#" label="Facebook"><Facebook size={17} /></Social>
            <Social href={`https://wa.me/${BUSINESS.whatsapp}`} label="WhatsApp"><MessageCircle size={17} /></Social>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold-light">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.slice(0, 7).map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="text-cream/70 hover:text-gold-light">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold-light">Company</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/shop" className="text-cream/70 hover:text-gold-light">All Jewellery</Link></li>
            <li><Link to="/contact" className="text-cream/70 hover:text-gold-light">Contact / Book Appointment</Link></li>
            <li><Link to="/login" className="text-cream/70 hover:text-gold-light">Login / Register</Link></li>
            <li><Link to="/account" className="text-cream/70 hover:text-gold-light">My Account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg text-gold-light">Visit Our Store</h4>
          <ul className="mt-3 space-y-3 text-sm text-cream/75">
            <li className="flex gap-2.5">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold" />
              <span>{BUSINESS.address}<br />{BUSINESS.city}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-gold" />
              <a href={`tel:${BUSINESS.phone}`} className="hover:text-gold-light">{BUSINESS.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-gold" />
              <span>{BUSINESS.email}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={16} className="shrink-0 text-gold" />
              <span>{BUSINESS.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Priyanka Jewellery. All rights reserved.</p>
          <p>Designed with ❤️ · Prices are indicative and subject to daily gold rate.</p>
        </div>
      </div>
    </footer>
  );
}

const Social = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-cream hover:bg-gold hover:text-maroon-dark"
  >
    {children}
  </a>
);
