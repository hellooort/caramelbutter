'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import DetailModal from '@/components/DetailModal';
import { products, experiences, productImages } from '@/lib/data';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const sets = products.filter((p) => p.category === 'set');
  const singles = products.filter((p) => p.category === 'single');

  return (
    <>
      <Header />
      <ChatWidget />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/hero/hero-bg.png"
          alt="카라멜버터"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-white/70 mb-6 animate-fade-in">
            Caramel Butter
          </p>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-tight md:leading-tight tracking-tight text-white mb-8 animate-fade-in-up">
            아이와의 시간을<br />담습니다
          </h1>
          <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-md mx-auto mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            지나간 시간이 다시 손에 닿도록.<br />
            작고 소중한 순간들을 오래도록 간직할 수 있게.
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3.5 text-sm tracking-widest uppercase border border-white/40 text-white hover:bg-white hover:text-foreground transition-all duration-500 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Brand Intro */}
      <section className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/5] bg-accent-light/30 rounded-sm overflow-hidden relative">
            <Image
              src="/about/about-1.png"
              alt="카라멜버터 브랜드"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">About</p>
            <h2 className="font-serif text-2xl md:text-3xl leading-relaxed mb-6">
              단순한 물건이 아닌,<br />시간을 담는 일
            </h2>
            <p className="text-sm text-warm-gray leading-loose mb-8">
              카라멜버터는 아이와 함께하는 순간들을 물성으로 남기는 브랜드입니다.
              탯줄, 첫 돌반지, 작은 발자국 — 빠르게 지나가는 시간 속에서
              손에 닿을 수 있는 기억을 만듭니다.
            </p>
            <Link
              href="/about"
              className="text-xs tracking-widest uppercase text-foreground border-b border-foreground/30 pb-1 hover:border-foreground transition-colors"
            >
              브랜드 스토리 보기
            </Link>
          </div>
        </div>
      </section>

      {/* Sets Featured */}
      <section className="py-24 md:py-36 bg-soft-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Curated Sets</p>
            <h2 className="font-serif text-2xl md:text-3xl">특별한 순간을 위한 세트</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sets.map((product) => (
              <button
                key={product.id}
                onClick={() => setModalOpen(true)}
                className="group text-left cursor-pointer"
              >
                <div className="aspect-square bg-beige rounded-sm overflow-hidden mb-5 relative">
                  <Image
                    src={productImages[product.id]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-xs tracking-widest uppercase text-warm-gray mb-1">{product.nameEn}</p>
                <h3 className="text-base font-medium mb-1">{product.name}</h3>
                <p className="text-sm text-warm-gray">KRW {product.price.toLocaleString()}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Single Products */}
      <section className="py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Products</p>
            <h2 className="font-serif text-2xl md:text-3xl">하나하나, 정성을 담아</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {singles.map((product) => (
              <button
                key={product.id}
                onClick={() => setModalOpen(true)}
                className="group text-left cursor-pointer"
              >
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
        </div>
      </section>

      {/* Experience Preview */}
      <section className="py-24 md:py-36 bg-beige">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Experience</p>
            <h2 className="font-serif text-2xl md:text-3xl">함께한 이야기</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {experiences.slice(0, 2).map((exp) => (
              <div key={exp.id} className="group">
                <div className="aspect-[4/3] bg-accent-light/20 rounded-sm overflow-hidden mb-6 relative">
                  <Image
                    src={exp.image}
                    alt={exp.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <blockquote className="font-serif text-base md:text-lg leading-relaxed mb-3 text-foreground/80">
                  &ldquo;{exp.quote}&rdquo;
                </blockquote>
                <p className="text-xs text-warm-gray">
                  {exp.author} · {exp.source}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/experience"
              className="text-xs tracking-widest uppercase text-foreground border-b border-foreground/30 pb-1 hover:border-foreground transition-colors"
            >
              더 많은 이야기 보기
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-36 text-center px-6">
        <p className="font-serif text-2xl md:text-4xl leading-relaxed mb-8">
          이 선택은<br />틀리지 않았구나.
        </p>
        <p className="text-sm text-warm-gray max-w-md mx-auto mb-10">
          아이와의 시간을 기록하는 일은,<br />
          지금 이 순간에만 할 수 있습니다.
        </p>
        <Link
          href="/shop"
          className="inline-block px-8 py-3.5 text-sm tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90 transition-colors"
        >
          제품 보러가기
        </Link>
      </section>

      <DetailModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <Footer />
    </>
  );
}
