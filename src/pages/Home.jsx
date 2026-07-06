import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Gem } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import { BUSINESS } from '../config';

export default function Home() {
  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 8);
  const featured = PRODUCTS.slice(10, 18);

  return (
    <div className="animate-fade-in">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon via-maroon-dark to-[#3d0817]">
        <div className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #e6cd8f 0, transparent 40%), radial-gradient(circle at 85% 70%, #c6a04e 0, transparent 45%)' }} />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-20">
          <div className="text-cream">
            <p className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-gold-light">
              <Sparkles size={16} /> The Wedding Edit
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
              Timeless Gold &amp;<br />
              <span className="text-gradient-gold">Diamond Jewellery</span>
            </h1>
            <p className="mt-4 max-w-md text-cream/80">
              Discover handcrafted pieces for every celebration — from bridal sets to everyday
              elegance. Purity you can trust, designs you will love.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-maroon-dark transition hover:bg-gold-light"
              >
                Shop All Jewellery <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-gold-light/60 px-6 py-3 text-sm font-medium text-cream transition hover:bg-white/10"
              >
                Book an Appointment
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-cream/80">
              <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-gold" /> BIS Hallmarked</span>
              <span className="flex items-center gap-2"><Gem size={17} className="text-gold" /> Certified Diamonds</span>
            </div>
          </div>

          {/* Hero collage of placeholders */}
          <div className="grid grid-cols-2 gap-4">
            {['necklaces', 'rings', 'earrings', 'bangles'].map((c, i) => (
              <div
                key={c}
                className={`overflow-hidden rounded-2xl border-2 border-gold/30 shadow-xl ${i % 2 ? 'translate-y-5' : ''}`}
              >
                <ProductImage category={c} theme={i % 2 ? 'diamond' : 'gold'} className="aspect-square w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY CIRCLES */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle kicker="Find Your Sparkle" title="Shop by Category" />
        <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} className="group flex flex-col items-center gap-2 text-center">
              <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-gold-light/60 p-1 transition group-hover:border-maroon sm:h-24 sm:w-24">
                <ProductImage category={c.slug} theme="gold" className="h-full w-full rounded-full object-cover" />
              </div>
              <span className="text-xs font-medium text-gray-700 group-hover:text-maroon sm:text-sm">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* PROMO STRIP */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:grid-cols-3">
          {[
            ['Flat 20% Off', 'On Making Charges', 'necklaces'],
            ['Free Gold Coin', 'On Purchase Above ₹50,000', 'coins'],
            ['0% Deduction', 'Lifetime Gold Exchange', 'kada'],
          ].map(([t, s, c]) => (
            <div key={t} className="flex items-center gap-4 rounded-2xl border border-gold-light/60 bg-white p-4 shadow-sm">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <ProductImage category={c} theme="gold" className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="font-serif text-xl text-maroon">{t}</p>
                <p className="text-sm text-gray-500">{s}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-end justify-between">
          <SectionTitle kicker="Most Loved" title="Bestsellers" align="left" />
          <Link to="/shop" className="flex items-center gap-1 text-sm font-medium text-maroon hover:text-gold-dark">
            View all <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* BRIDAL BANNER */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-maroon-dark to-maroon px-8 py-12 text-center text-cream">
          <p className="text-sm uppercase tracking-[0.3em] text-gold-light">Rivaah by Priyanka</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">The Bridal Collection</h2>
          <p className="mx-auto mt-3 max-w-xl text-cream/80">
            Heirloom-worthy bridal sets, polki chokers and temple jewellery — crafted to make your
            big day unforgettable.
          </p>
          <Link
            to="/category/sets"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-maroon-dark hover:bg-gold-light"
          >
            Explore Bridal <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle kicker="Just In" title="New Arrivals" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* STORE VISIT */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center">
          <SectionTitle kicker="Come Say Hello" title="Visit Our Showroom" />
          <p className="mx-auto mt-4 max-w-lg text-gray-600">
            {BUSINESS.address}, {BUSINESS.city}. Our jewellery experts are ready to help you find
            the perfect piece.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white hover:bg-maroon-dark">
              Call {BUSINESS.phoneDisplay}
            </a>
            <Link to="/contact" className="rounded-full border border-maroon px-6 py-3 text-sm font-medium text-maroon hover:bg-maroon hover:text-white">
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionTitle({ kicker, title, align = 'center' }) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">{kicker}</p>
      <h2 className="mt-1 font-serif text-3xl text-maroon sm:text-4xl">{title}</h2>
      {align === 'center' && <div className="mx-auto mt-3 h-px w-16 bg-gold" />}
    </div>
  );
}
