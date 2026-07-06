import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const wishlist = useCartStore((s) => s.wishlist);

  if (wishlist.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-cream text-maroon">
          <Heart size={40} />
        </div>
        <h1 className="mt-5 font-serif text-2xl text-maroon">Your wishlist is empty</h1>
        <p className="mt-2 text-gray-500">Tap the ♡ on any piece to save it for later.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white">
          Explore Jewellery
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 animate-fade-in">
      <h1 className="font-serif text-3xl text-maroon">My Wishlist ({wishlist.length})</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {wishlist.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
