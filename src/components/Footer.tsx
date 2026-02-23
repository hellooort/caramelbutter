import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-beige border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <Image src="/logo.png" alt="카라멜버터" width={100} height={30} className="h-7 w-auto mb-4" />
            <p className="text-sm text-warm-gray leading-relaxed">
              아이와의 시간을 담습니다.<br />
              지나간 시간이 다시 손에 닿도록.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-warm-gray mb-4">Navigation</h4>
            <nav className="flex flex-col gap-3 text-sm text-foreground/70">
              <Link href="/about" className="hover:text-foreground transition-colors">Brand</Link>
              <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
              <Link href="/experience" className="hover:text-foreground transition-colors">Experience</Link>
            </nav>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-warm-gray mb-4">Contact</h4>
            <div className="text-sm text-foreground/70 space-y-2">
              <p>caramelbutter@email.com</p>
              <p>Instagram @caramelbutter_official</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-xs text-warm-gray/60 tracking-wider">
            &copy; 2026 카라멜버터. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
