import { Heart, ShoppingBag, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import ProductImage from './ProductImage';
import { formatINR } from '../data/catalog';
import { useCartStore } from '../store/cartStore';

export default function ProductCard({ product }) {
  const addToCart = useCartStore((s) => s.addToCart);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wished = useCartStore((s) => s.wishlist.some((i) => i.id === product.id));

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-gold-light/50 bg-white shadow-sm transition hover:shadow-card">
      {product.bestseller && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-maroon px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
          Bestseller
        </span>
      )}
      <button
        onClick={() => {
          toggleWishlist(product);
          toast(wished ? 'Removed from wishlist' : 'Added to wishlist', { icon: '💖' });
        }}
        aria-label="Wishlist"
        className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-maroon shadow-sm transition hover:bg-white"
      >
        <Heart size={16} fill={wished ? '#7a1330' : 'none'} />
      </button>

      <div className="aspect-square overflow-hidden bg-cream">
        <ProductImage
          category={product.category}
          theme={product.theme}
          name={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-[11px] uppercase tracking-wide text-gold-dark">{product.metal}</p>
        <h3 className="mt-1 line-clamp-2 text-[15px] font-medium leading-snug text-gray-800">
          {product.name}
        </h3>

        <div className="mt-1.5 flex items-center gap-1 text-[11px] text-amber-600">
          <Star size={12} fill="currentColor" />
          <span className="font-medium">{product.rating}</span>
        </div>

        <div className="mt-2 flex items-end gap-2">
          <span className="text-base font-semibold text-maroon">{formatINR(product.price)}</span>
          <span className="mb-0.5 text-xs text-gray-400 line-through">{formatINR(product.oldPrice)}</span>
        </div>

        <button
          onClick={() => {
            addToCart(product);
            toast.success('Added to bag');
          }}
          className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-maroon bg-maroon/5 py-2 text-sm font-medium text-maroon transition hover:bg-maroon hover:text-white"
        >
          <ShoppingBag size={15} /> Add to Bag
        </button>
      </div>
    </div>
  );
}
