'use client';
import Image from 'next/image';

interface Product 
{
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function Card({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col h-full border border-line hover:border-ink transition-colors duration-300">
      <div className="relative w-full aspect-square bg-paper-dim overflow-hidden">
        <Image
          src={product.image} alt="photo" fill
          className="object-contain p-8 transition-transform duration-500 scale-100 group-hover:scale-105"/>
      </div>
      <div className="flex-1 flex flex-col p-5 border-t border-line">
        <p className="text-[11px] uppercase tracking-[0.14em] text-sage italic mb-2">
          {product.category}
        </p>
        <h3 className="text-[14px] leading-snug text-ink line-clamp-2 mb-3 min-h-10">
          {product.title}
        </h3>
        <div className="mt-auto">
          <p style={{ fontFamily: 'var(--font-display)' }} className="text-xl text-accent mb-3">
            ${product.price.toFixed(2)}
          </p>
          <button className="w-full flex items-center justify-between border border-ink text-ink text-[12px] uppercase tracking-[0.12em] py-2.5 px-4 hover:bg-ink hover:text-paper transition-colors duration-200">
            <span>Add to Cart</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}