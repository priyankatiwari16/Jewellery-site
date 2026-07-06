import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCartStore } from '../store/cartStore';
import { formatINR } from '../data/catalog';
import ProductImage from '../components/ProductImage';
import { BUSINESS } from '../config';

export default function Cart() {
  const { cart, removeFromCart, setQty, cartTotal, clearCart } = useCartStore();
  const total = cartTotal();

  const enquire = () => {
    const lines = cart.map((i) => `• ${i.name} x${i.qty} — ${formatINR(i.price * i.qty)}`).join('%0A');
    const msg = `Hi Priyanka Jewellery, I'm interested in:%0A${lines}%0A%0ATotal: ${formatINR(total)}`;
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${msg}`, '_blank');
    toast.success('Opening WhatsApp to place your enquiry');
  };

  if (cart.length === 0) {
    return (
      <Empty
        icon={<ShoppingBag size={40} />}
        title="Your bag is empty"
        text="Add some sparkle to your bag and it will show up here."
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 animate-fade-in">
      <h1 className="font-serif text-3xl text-maroon">My Bag ({cart.length})</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 rounded-xl border border-gold-light/60 bg-white p-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-cream">
                <ProductImage category={item.category} theme={item.theme} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase text-gold-dark">{item.metal}</p>
                    <h3 className="font-medium text-gray-800">{item.name}</h3>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-maroon">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-gold-light">
                    <button onClick={() => setQty(item.id, item.qty - 1)} className="px-2.5 py-1.5 text-maroon"><Minus size={14} /></button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button onClick={() => setQty(item.id, item.qty + 1)} className="px-2.5 py-1.5 text-maroon"><Plus size={14} /></button>
                  </div>
                  <span className="font-semibold text-maroon">{formatINR(item.price * item.qty)}</span>
                </div>
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-gray-500 underline">Clear bag</button>
        </div>

        {/* Summary */}
        <div className="h-fit rounded-xl border border-gold-light/60 bg-cream p-6">
          <h3 className="font-serif text-xl text-maroon">Order Summary</h3>
          <div className="mt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={formatINR(total)} />
            <Row label="Making Charges" value="At store" muted />
            <Row label="GST (3%)" value="At billing" muted />
          </div>
          <div className="mt-4 flex justify-between border-t border-gold-light/60 pt-4 text-base font-semibold text-maroon">
            <span>Estimated Total</span>
            <span>{formatINR(total)}</span>
          </div>
          <button
            onClick={enquire}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-maroon py-3 text-sm font-semibold text-white hover:bg-maroon-dark"
          >
            <MessageCircle size={16} /> Enquire on WhatsApp
          </button>
          <Link to="/shop" className="mt-3 block text-center text-sm text-maroon underline">
            Continue shopping
          </Link>
          <p className="mt-4 text-center text-xs text-gray-500">
            Final price depends on the day's gold rate. Visit us at {BUSINESS.address}.
          </p>
        </div>
      </div>
    </div>
  );
}

const Row = ({ label, value, muted }) => (
  <div className="flex justify-between">
    <span className="text-gray-600">{label}</span>
    <span className={muted ? 'text-gray-400' : 'text-gray-800'}>{value}</span>
  </div>
);

function Empty({ icon, title, text }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-cream text-maroon">{icon}</div>
      <h1 className="mt-5 font-serif text-2xl text-maroon">{title}</h1>
      <p className="mt-2 text-gray-500">{text}</p>
      <Link to="/shop" className="mt-6 inline-block rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white">
        Explore Jewellery
      </Link>
    </div>
  );
}
