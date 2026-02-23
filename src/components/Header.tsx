'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cart = useStore((s) => s.cart);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="카라멜버터" width={120} height={36} className="h-7 md:h-9 w-auto" priority />
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase text-warm-gray">
          <Link href="/about" className="hover:text-foreground transition-colors duration-300">
            Brand
          </Link>
          <Link href="/shop" className="hover:text-foreground transition-colors duration-300">
            Shop
          </Link>
          <Link href="/preview" className="hover:text-foreground transition-colors duration-300">
            Preview
          </Link>
          <Link href="/experience" className="hover:text-foreground transition-colors duration-300">
            Experience
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          <Link href="/cart" className="relative text-warm-gray hover:text-foreground transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent text-white text-[10px] rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-warm-gray"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background border-t border-border/50 animate-fade-in">
          <nav className="flex flex-col px-6 py-6 gap-5 text-sm tracking-widest uppercase text-warm-gray">
            <Link href="/about" onClick={() => setMenuOpen(false)} className="hover:text-foreground">Brand</Link>
            <Link href="/shop" onClick={() => setMenuOpen(false)} className="hover:text-foreground">Shop</Link>
            <Link href="/preview" onClick={() => setMenuOpen(false)} className="hover:text-foreground">Preview</Link>
            <Link href="/experience" onClick={() => setMenuOpen(false)} className="hover:text-foreground">Experience</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
