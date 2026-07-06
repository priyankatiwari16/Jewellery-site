import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES, formatINR } from '../data/catalog';
import ProductCard from '../components/ProductCard';

const SORTS = [
  ['popular', 'Popularity'],
  ['low', 'Price: Low to High'],
  ['high', 'Price: High to Low'],
  ['rating', 'Rating'],
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const q = (params.get('q') || '').toLowerCase();
  const [selectedCats, setSelectedCats] = useState([]);
  const [maxPrice, setMaxPrice] = useState(250000);
  const [sort, setSort] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesQ =
        !q || p.name.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q);
      const matchesCat = selectedCats.length === 0 || selectedCats.includes(p.category);
      const matchesPrice = p.price <= maxPrice;
      return matchesQ && matchesCat && matchesPrice;
    });
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [q, selectedCats, maxPrice, sort]);

  const toggleCat = (slug) =>
    setSelectedCats((c) => (c.includes(slug) ? c.filter((x) => x !== slug) : [...c, slug]));

  const Filters = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-serif text-lg text-maroon">Categories</h3>
        <ul className="mt-3 space-y-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={selectedCats.includes(c.slug)}
                  onChange={() => toggleCat(c.slug)}
                  className="h-4 w-4 accent-maroon"
                />
                {c.name}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-serif text-lg text-maroon">Max Price</h3>
        <input
          type="range"
          min="990"
          max="250000"
          step="1000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-maroon"
        />
        <p className="mt-1 text-sm text-gray-600">Up to {formatINR(maxPrice)}</p>
      </div>
      <button
        onClick={() => { setSelectedCats([]); setMaxPrice(250000); }}
        className="text-sm font-medium text-maroon underline"
      >
        Clear filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 animate-fade-in">
      <div className="border-b border-gold-light/50 pb-5">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Priyanka Jewellery</p>
        <h1 className="mt-1 font-serif text-3xl text-maroon sm:text-4xl">
          {q ? `Results for “${params.get('q')}”` : 'All Jewellery'}
        </h1>
      </div>

      <div className="mt-6 flex gap-8">
        <aside className="hidden w-60 shrink-0 lg:block">
          <Filters />
        </aside>

        <div className="flex-1">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-gray-500">{results.length} products</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center gap-2 rounded-full border border-maroon px-3 py-1.5 text-sm text-maroon lg:hidden"
              >
                <SlidersHorizontal size={15} /> Filters
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-gold-light bg-white px-3 py-1.5 text-sm outline-none"
              >
                {SORTS.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gold-light py-20 text-center text-gray-500">
              No products match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80%] overflow-y-auto rounded-t-2xl bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-serif text-xl text-maroon">Filters</span>
              <button onClick={() => setShowFilters(false)}><X size={22} className="text-maroon" /></button>
            </div>
            <Filters />
            <button
              onClick={() => setShowFilters(false)}
              className="mt-6 w-full rounded-full bg-maroon py-3 text-sm font-semibold text-white"
            >
              Show {results.length} products
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
