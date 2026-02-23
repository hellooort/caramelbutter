'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import DetailModal from '@/components/DetailModal';
import { products, productImages } from '@/lib/data';

export default function ShopPage() {
  const [filter, setFilter] = useState<'all' | 'set' | 'single'>('all');
  const [modalOpen, setModalOpen] = useState(false);

  const sets = products.filter((p) => p.category === 'set');
  const singles = products.filter((p) => p.category === 'single');

  return (
    <>
      <Header />
      <ChatWidget />

      <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-6 md:px-12 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Shop</p>
        <h1 className="font-serif text-3xl md:text-4xl mb-3">제품 목록</h1>
        <p className="text-sm text-warm-gray">하나하나 정성을 담아 제작합니다.</p>
      </section>

      {/* Filter */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-center gap-6 mb-12">
        {[
          { key: 'all', label: '전체' },
          { key: 'set', label: '세트' },
          { key: 'single', label: '단품' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as typeof filter)}
            className={`text-xs tracking-widest uppercase pb-1 transition-all ${
              filter === f.key
                ? 'text-foreground border-b border-foreground'
                : 'text-warm-gray hover:text-foreground'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Sets Section */}
      {(filter === 'all' || filter === 'set') && sets.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
          {filter === 'all' && (
            <div className="mb-10">
              <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-2">Curated Sets</p>
              <h2 className="font-serif text-xl md:text-2xl">세트 구성</h2>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sets.map((product) => (
              <button key={product.id} onClick={() => setModalOpen(true)} className="group text-left cursor-pointer">
                <div className="aspect-[4/5] bg-beige rounded-sm overflow-hidden mb-5 relative">
                  <Image
                    src={productImages[product.id]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] tracking-widest uppercase bg-foreground text-background px-3 py-1">SET</span>
                  </div>
                </div>
                <p className="text-[10px] tracking-widest uppercase text-warm-gray mb-1">{product.nameEn}</p>
                <h3 className="text-base font-medium mb-1">{product.name}</h3>
                <p className="text-xs text-warm-gray mb-2 line-clamp-2">{product.shortDesc}</p>
                <p className="text-sm text-foreground">KRW {product.price.toLocaleString()}</p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Singles Section */}
      {(filter === 'all' || filter === 'single') && singles.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
          {filter === 'all' && (
            <div className="mb-10">
              <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-2">Individual Products</p>
              <h2 className="font-serif text-xl md:text-2xl">단품</h2>
            </div>
          )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {singles.map((product) => (
              <button key={product.id} onClick={() => setModalOpen(true)} className="group text-left cursor-pointer">
                <div className="aspect-square bg-beige rounded-sm overflow-hidden mb-4 relative">
                  <Image
                    src={productImages[product.id]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[10px] tracking-widest uppercase text-warm-gray mb-0.5">{product.nameEn}</p>
                <h3 className="text-sm font-medium mb-0.5">{product.name}</h3>
                <p className="text-xs text-warm-gray">KRW {product.price.toLocaleString()}</p>
              </button>
            ))}
          </div>
        </section>
      )}

      <DetailModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <Footer />
    </>
  );
}
