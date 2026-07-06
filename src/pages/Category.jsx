import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCategory, getProductsByCategory, CATEGORIES } from '../data/catalog';
import ProductCard from '../components/ProductCard';

const SORTS = [
  ['popular', 'Popularity'],
  ['low', 'Price: Low to High'],
  ['high', 'Price: High to Low'],
  ['rating', 'Rating'],
];

export default function Category() {
  const { slug } = useParams();
  const cat = getCategory(slug);
  const [sort, setSort] = useState('popular');

  const products = useMemo(() => {
    let list = getProductsByCategory(slug);
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [slug, sort]);

  if (!cat) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-maroon">Category not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-maroon underline">Browse all jewellery</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Category hero */}
      <div className="bg-gradient-to-r from-maroon to-maroon-dark py-12 text-center text-cream">
        <span className="text-4xl">{cat.icon}</span>
        <h1 className="mt-2 font-serif text-4xl">{cat.name}</h1>
        <p className="mt-1 text-cream/80">{cat.blurb}</p>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Breadcrumb + chips */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-maroon">Home</Link> /
          <Link to="/shop" className="hover:text-maroon">Jewellery</Link> /
          <span className="text-maroon">{cat.name}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to={`/category/${c.slug}`}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                c.slug === slug
                  ? 'border-maroon bg-maroon text-white'
                  : 'border-gold-light text-gray-600 hover:border-maroon hover:text-maroon'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <div className="mt-6 mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-500">{products.length} products</p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-gold-light bg-white px-3 py-1.5 text-sm outline-none"
          >
            {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
