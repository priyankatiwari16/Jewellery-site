import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X, Phone, MapPin } from 'lucide-react';
import { BUSINESS } from '../config';
import { CATEGORIES } from '../data/catalog';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const cartCount = useCartStore((s) => s.cart.reduce((n, i) => n + i.qty, 0));
  const wishCount = useCartStore((s) => s.wishlist.length);
  const user = useAuthStore((s) => s.user);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement bar */}
      <div className="bg-maroon-dark text-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-hidden px-4 py-1.5 text-[11px] sm:text-xs">
          <span className="hidden items-center gap-1.5 sm:flex">
            <MapPin size={13} /> {BUSINESS.address}, {BUSINESS.city}
          </span>
          <span className="mx-auto font-light tracking-wide sm:mx-0">
            ✦ Flat 20% off on Making Charges · Free Gold Coin on ₹50,000+ ✦
          </span>
          <a href={`tel:${BUSINESS.phone}`} className="hidden items-center gap-1.5 hover:text-gold-light sm:flex">
            <Phone size={13} /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-gold-light/40 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menu">
            <Menu size={24} className="text-maroon" />
          </button>

          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-maroon text-gold-light">
              <span className="font-serif text-2xl leading-none">P</span>
            </div>
            <div className="leading-tight">
              <p className="font-serif text-xl font-semibold text-maroon sm:text-2xl">Priyanka</p>
              <p className="-mt-1 text-[10px] uppercase tracking-[0.25em] text-gold-dark">Jewellery</p>
            </div>
          </Link>

          <form onSubmit={submitSearch} className="ml-auto hidden max-w-md flex-1 md:flex">
            <div className="flex w-full items-center rounded-full border border-gold-light bg-cream px-4 py-2">
              <Search size={17} className="text-gold-dark" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search for Gold Jewellery, Rings, Necklaces…"
                className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
              />
            </div>
          </form>

          <nav className="ml-auto flex items-center gap-4 md:ml-4">
            <Link to={user ? '/account' : '/login'} className="flex flex-col items-center text-maroon hover:text-gold-dark">
              <User size={21} />
              <span className="hidden text-[10px] sm:block">{user ? 'Account' : 'Login'}</span>
            </Link>
            <Link to="/wishlist" className="relative flex flex-col items-center text-maroon hover:text-gold-dark">
              <Heart size={21} />
              {wishCount > 0 && <Badge n={wishCount} />}
              <span className="hidden text-[10px] sm:block">Wishlist</span>
            </Link>
            <Link to="/cart" className="relative flex flex-col items-center text-maroon hover:text-gold-dark">
              <ShoppingBag size={21} />
              {cartCount > 0 && <Badge n={cartCount} />}
              <span className="hidden text-[10px] sm:block">Bag</span>
            </Link>
          </nav>
        </div>

        {/* Category nav (desktop) */}
        <nav className="hidden border-t border-gold-light/40 lg:block">
          <ul className="mx-auto flex max-w-7xl items-center justify-center gap-1 px-4">
            <li>
              <NavLink to="/shop" className={navClass} end>
                All Jewellery
              </NavLink>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <NavLink to={`/category/${c.slug}`} className={navClass}>
                  {c.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl text-maroon">Priyanka Jewellery</span>
              <button onClick={() => setOpen(false)} aria-label="Close">
                <X size={22} className="text-maroon" />
              </button>
            </div>
            <form onSubmit={submitSearch} className="mt-4 flex items-center rounded-full border border-gold-light bg-cream px-3 py-2">
              <Search size={16} className="text-gold-dark" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search jewellery…"
                className="ml-2 w-full bg-transparent text-sm outline-none"
              />
            </form>
            <ul className="mt-5 space-y-1">
              <li>
                <Link to="/shop" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-medium text-maroon hover:bg-cream">
                  All Jewellery
                </Link>
              </li>
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/category/${c.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-gray-700 hover:bg-cream"
                  >
                    <span className="text-lg">{c.icon}</span> {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-maroon py-2.5 text-sm font-medium text-white"
            >
              <Phone size={15} /> Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

const Badge = ({ n }) => (
  <span className="absolute -right-1.5 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-bold text-maroon-dark">
    {n}
  </span>
);

const navClass = ({ isActive }) =>
  `block px-3 py-2.5 text-[13px] font-medium transition ${
    isActive ? 'text-maroon border-b-2 border-maroon' : 'text-gray-600 hover:text-maroon'
  }`;
