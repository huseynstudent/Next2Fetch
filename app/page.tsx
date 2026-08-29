'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/Card';
import Header from '@/components/Header';

interface Product 
{
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function Home() 
{
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => 
  {
    try
    {
      setLoading(true);
      const response = await fetch('https://fakestoreapi.com/products');

      if (!response.ok) 
      {
        throw new Error('API Error');
      }

      const data = await response.json();
      setProducts(data);
    } 
    catch (err) 
    {
      setError('Failed to load products');
      console.error(err);
    } 
    finally 
    {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-paper">
      <Header />
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-sage mb-4">New Arrivals</p>
        <h1 style={{ fontFamily: 'var(--font-display)' }} className="text-5xl sm:text-6xl text-ink mb-4 max-w-2xl">
          The Collection
        </h1>
        <p className="text-[15px] text-ink/60 max-w-md italic" style={{ fontFamily: 'var(--font-display)' }}>
          Considered pieces, chosen for how they wear.
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-6 border-t border-line" />
      <div className="max-w-7xl mx-auto px-6 py-10">
        {loading && (
          <div className="flex flex-col justify-center items-center h-64 gap-3">
            <div className="w-6 h-6 border-2 border-ink border-t-transparent rounded-full animate-spin" />
            <p className="text-[12px] uppercase tracking-[0.14em] text-ink/50">Loading</p>
          </div>
        )}
        {!loading && error && 
        (
          <div className="text-center border border-line py-10 max-w-md mx-auto">
            <p className="text-[13px] uppercase tracking-[0.1em] text-accent">{error}</p>
          </div>
        )}
        {!loading && !error && 
        (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => 
            (
              <Card key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}