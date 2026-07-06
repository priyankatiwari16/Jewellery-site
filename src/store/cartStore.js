import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Persisted cart + wishlist for the storefront.
export const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],

      addToCart: (product) =>
        set((s) => {
          const found = s.cart.find((i) => i.id === product.id);
          if (found) {
            return { cart: s.cart.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i)) };
          }
          return { cart: [...s.cart, { ...product, qty: 1 }] };
        }),

      removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),

      setQty: (id, qty) =>
        set((s) => ({
          cart: s.cart.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)),
        })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (product) =>
        set((s) => {
          const exists = s.wishlist.find((i) => i.id === product.id);
          return {
            wishlist: exists
              ? s.wishlist.filter((i) => i.id !== product.id)
              : [...s.wishlist, product],
          };
        }),

      cartCount: () => get().cart.reduce((n, i) => n + i.qty, 0),
      cartTotal: () => get().cart.reduce((n, i) => n + i.price * i.qty, 0),
    }),
    { name: 'priyanka-cart' }
  )
);
