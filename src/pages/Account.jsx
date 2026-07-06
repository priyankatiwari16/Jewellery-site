import { Navigate, Link } from 'react-router-dom';
import { LogOut, Heart, ShoppingBag, MapPin, Phone } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { BUSINESS } from '../config';

export default function Account() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const wishlist = useCartStore((s) => s.wishlist);
  const cart = useCartStore((s) => s.cart);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 animate-fade-in">
      <div className="rounded-2xl bg-gradient-to-r from-maroon to-maroon-dark p-8 text-cream">
        <p className="text-sm text-cream/70">Welcome back,</p>
        <h1 className="font-serif text-3xl">{user.fullName || user.email}</h1>
        {user.role === 'ADMIN' && (
          <span className="mt-2 inline-block rounded-full bg-gold px-3 py-1 text-xs font-semibold text-maroon-dark">
            Administrator
          </span>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <InfoCard label="Email" value={user.email} />
        <InfoCard label="Mobile" value={user.phone || '—'} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link to="/wishlist" className="flex items-center justify-between rounded-xl border border-gold-light/60 bg-white p-5 shadow-sm hover:shadow-card">
          <span className="flex items-center gap-3 font-medium text-maroon"><Heart size={20} /> My Wishlist</span>
          <span className="rounded-full bg-cream px-3 py-1 text-sm">{wishlist.length}</span>
        </Link>
        <Link to="/cart" className="flex items-center justify-between rounded-xl border border-gold-light/60 bg-white p-5 shadow-sm hover:shadow-card">
          <span className="flex items-center gap-3 font-medium text-maroon"><ShoppingBag size={20} /> My Bag</span>
          <span className="rounded-full bg-cream px-3 py-1 text-sm">{cart.length}</span>
        </Link>
      </div>

      <div className="mt-6 rounded-xl border border-gold-light/60 bg-cream p-5">
        <h3 className="font-serif text-lg text-maroon">Our Store</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-gray-600"><MapPin size={16} className="text-gold-dark" /> {BUSINESS.address}, {BUSINESS.city}</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-gray-600"><Phone size={16} className="text-gold-dark" /> {BUSINESS.phoneDisplay}</p>
      </div>

      <button
        onClick={logout}
        className="mt-8 flex items-center gap-2 rounded-full border border-maroon px-5 py-2.5 text-sm font-medium text-maroon transition hover:bg-maroon hover:text-white"
      >
        <LogOut size={16} /> Logout
      </button>
    </div>
  );
}

const InfoCard = ({ label, value }) => (
  <div className="rounded-xl border border-gold-light/60 bg-white p-5">
    <p className="text-xs uppercase tracking-wide text-gray-400">{label}</p>
    <p className="mt-1 font-medium text-gray-800 break-all">{value}</p>
  </div>
);
