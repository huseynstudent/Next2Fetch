'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/Card';
import Header from '@/components/Header';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        'https://fakestoreapi.com/products'
      );

      if (!response.ok) {
        throw new Error('API Error');
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const clothingProducts = products.filter(
    (product) =>
      product.category === "men's clothing" ||
      product.category === "women's clothing"
  );

  return (
    <main className="min-h-screen bg-paper">
      <Header />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">

          {/* Hero text */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-ink/50 mb-5">
              Summer
              <br />
              2024
            </p>

            <h1
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-[0.82] tracking-tight text-ink uppercase max-w-xl"
            >
              New
              <br />
              Collection
            </h1>

            <button className="mt-10 border border-ink px-5 py-2.5 text-[10px] uppercase tracking-[0.12em] flex items-center gap-8 hover:bg-ink hover:text-white transition">
              Go To Shop
              <span>→</span>
            </button>
          </div>

          {/* Hero images */}
          <div className="grid grid-cols-2 gap-3">

            {clothingProducts.slice(0, 2).map((product) => (
              <div
                key={product.id}
                className="aspect-[3/4] bg-neutral-100 overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* NEW THIS WEEK */}
      <section className="max-w-7xl mx-auto px-6 pb-16">

        <div className="flex items-end justify-between mb-7">
          <div>
            <h2
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-4xl sm:text-5xl font-bold uppercase leading-none"
            >
              New
              <br />
              This Week
              <sup className="text-[11px] text-blue-700 ml-2 align-top">
                ({products.length})
              </sup>
            </h2>
          </div>

          <button className="text-[10px] uppercase tracking-[0.12em] text-ink/60 hover:text-ink">
            See All
          </button>
        </div>

        {/* Products */}
        {loading && (
          <div className="flex flex-col justify-center items-center h-64 gap-3">
            <div className="w-6 h-6 border-2 border-ink border-t-transparent rounded-full animate-spin" />

            <p className="text-[12px] uppercase tracking-[0.14em] text-ink/50">
              Loading
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="text-center border border-line py-10 max-w-md mx-auto">
            <p className="text-[13px] uppercase tracking-[0.1em] text-accent">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {products.slice(0, 8).map((product) => (
              <Card
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </section>
    </main>
  );
}