'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import { products } from '@/lib/data';
import { useStore, CartItem } from '@/lib/store';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const product = products.find((p) => p.id === params.id);
  const addToCart = useStore((s) => s.addToCart);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [engravingText, setEngravingText] = useState('');
  const [engravingFont, setEngravingFont] = useState('Noto Serif KR');
  const [step, setStep] = useState<'options' | 'engraving' | 'preview'>('options');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-warm-gray mb-4">제품을 찾을 수 없습니다.</p>
            <Link href="/shop" className="text-sm underline">Shop으로 돌아가기</Link>
          </div>
        </div>
      </>
    );
  }

  const allOptionsSelected = product.options
    ? product.options.every((opt) => selectedOptions[opt.id])
    : true;

  const handleAddToCart = () => {
    const item: CartItem = {
      productId: product.id,
      quantity,
      selectedOptions,
      engraving: engravingText
        ? { text: engravingText, font: engravingFont, posX: 50, posY: 50 }
        : undefined,
    };
    addToCart(item);
    router.push('/cart');
  };

  const handleGoToPreview = () => {
    if (!engravingText.trim()) {
      alert('각인 문구를 입력해주세요.');
      return;
    }
    router.push(
      `/preview?productId=${product.id}&text=${encodeURIComponent(engravingText)}&font=${encodeURIComponent(engravingFont)}`
    );
  };

  return (
    <>
      <Header />
      <ChatWidget />

      <div className="pt-24 md:pt-32 pb-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
          <nav className="text-xs text-warm-gray space-x-2">
            <Link href="/shop" className="hover:text-foreground">Shop</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-beige rounded-sm overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-accent-light/40 to-beige flex items-center justify-center">
                <span className="font-serif text-accent/20 text-8xl">{product.name[0]}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-beige/70 rounded-sm overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-accent-light/20 to-beige flex items-center justify-center">
                    <span className="font-serif text-accent/15 text-2xl">{i}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {product.category === 'set' && (
              <span className="inline-block text-[10px] tracking-widest uppercase bg-foreground text-background px-3 py-1 mb-4">SET</span>
            )}
            <p className="text-xs tracking-widest uppercase text-warm-gray mb-2">{product.nameEn}</p>
            <h1 className="font-serif text-2xl md:text-3xl mb-3">{product.name}</h1>
            <p className="text-lg mb-6">KRW {product.price.toLocaleString()}</p>

            <p className="text-sm text-warm-gray leading-loose mb-8">
              {product.description}
            </p>

            {/* Step Indicator */}
            <div className="flex items-center gap-2 mb-8 text-xs text-warm-gray">
              <button
                onClick={() => setStep('options')}
                className={`px-3 py-1.5 rounded-full transition-colors ${step === 'options' ? 'bg-foreground text-background' : 'bg-beige hover:bg-accent-light'}`}
              >
                1. 옵션 선택
              </button>
              <span className="text-border">→</span>
              <button
                onClick={() => allOptionsSelected && setStep('engraving')}
                className={`px-3 py-1.5 rounded-full transition-colors ${step === 'engraving' ? 'bg-foreground text-background' : 'bg-beige hover:bg-accent-light'} ${!allOptionsSelected ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                2. 각인 입력
              </button>
              <span className="text-border">→</span>
              <button
                onClick={() => engravingText && setStep('preview')}
                className={`px-3 py-1.5 rounded-full transition-colors ${step === 'preview' ? 'bg-foreground text-background' : 'bg-beige hover:bg-accent-light'} ${!engravingText ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                3. 시안 확인
              </button>
            </div>

            {/* Step: Options */}
            {step === 'options' && (
              <div className="space-y-6">
                {product.options?.map((opt) => (
                  <div key={opt.id}>
                    <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">
                      {opt.label}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {opt.values.map((val) => (
                        <button
                          key={val}
                          onClick={() => setSelectedOptions((prev) => ({ ...prev, [opt.id]: val }))}
                          className={`px-4 py-2 text-sm border rounded-sm transition-all ${
                            selectedOptions[opt.id] === val
                              ? 'border-foreground bg-foreground text-background'
                              : 'border-border hover:border-foreground/50'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Quantity */}
                <div>
                  <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">수량</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 border border-border rounded-sm flex items-center justify-center hover:border-foreground"
                    >
                      −
                    </button>
                    <span className="text-sm w-8 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 border border-border rounded-sm flex items-center justify-center hover:border-foreground"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => allOptionsSelected && setStep('engraving')}
                  disabled={!allOptionsSelected}
                  className={`w-full py-3.5 text-sm tracking-widest uppercase transition-all ${
                    allOptionsSelected
                      ? 'bg-foreground text-background hover:bg-foreground/90'
                      : 'bg-beige text-warm-gray cursor-not-allowed'
                  }`}
                >
                  다음: 각인 입력
                </button>
              </div>
            )}

            {/* Step: Engraving */}
            {step === 'engraving' && product.engravingConfig && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">
                    각인 문구 (최대 {product.engravingConfig.maxChars}자)
                  </label>
                  <input
                    type="text"
                    value={engravingText}
                    onChange={(e) => {
                      if (e.target.value.length <= product.engravingConfig!.maxChars) {
                        setEngravingText(e.target.value);
                      }
                    }}
                    placeholder="예: 2024.03.15 서윤"
                    className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                  />
                  <p className="text-[10px] text-warm-gray mt-1">
                    {engravingText.length} / {product.engravingConfig.maxChars}
                  </p>
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">
                    폰트 선택
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {product.engravingConfig.fonts.map((font) => (
                      <button
                        key={font}
                        onClick={() => setEngravingFont(font)}
                        className={`px-4 py-3 border rounded-sm text-sm transition-all ${
                          engravingFont === font
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border hover:border-foreground/50'
                        }`}
                        style={{ fontFamily: font }}
                      >
                        {engravingText || '카라멜버터'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Engraving Preview */}
                {engravingText && (
                  <div className="p-6 bg-beige rounded-sm text-center">
                    <p className="text-xs text-warm-gray mb-3">각인 미리보기</p>
                    <p
                      className="text-xl md:text-2xl text-foreground/80"
                      style={{ fontFamily: engravingFont }}
                    >
                      {engravingText}
                    </p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('options')}
                    className="flex-1 py-3.5 text-sm tracking-widest uppercase border border-border hover:border-foreground transition-colors"
                  >
                    이전
                  </button>
                  <button
                    onClick={() => engravingText && setStep('preview')}
                    disabled={!engravingText}
                    className={`flex-1 py-3.5 text-sm tracking-widest uppercase transition-all ${
                      engravingText
                        ? 'bg-foreground text-background hover:bg-foreground/90'
                        : 'bg-beige text-warm-gray cursor-not-allowed'
                    }`}
                  >
                    시안 미리보기
                  </button>
                </div>
              </div>
            )}

            {/* Step: Preview & Confirm */}
            {step === 'preview' && (
              <div className="space-y-6">
                <div className="p-6 bg-beige rounded-sm">
                  <p className="text-xs text-warm-gray mb-3">주문 요약</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-warm-gray">제품</span>
                      <span>{product.name}</span>
                    </div>
                    {Object.entries(selectedOptions).map(([key, val]) => (
                      <div key={key} className="flex justify-between">
                        <span className="text-warm-gray">{product.options?.find(o => o.id === key)?.label}</span>
                        <span>{val}</span>
                      </div>
                    ))}
                    <div className="flex justify-between">
                      <span className="text-warm-gray">각인</span>
                      <span style={{ fontFamily: engravingFont }}>{engravingText}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-warm-gray">수량</span>
                      <span>{quantity}개</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-border mt-3 font-medium">
                      <span>합계</span>
                      <span>KRW {(product.price * quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleGoToPreview}
                  className="w-full py-3.5 text-sm tracking-widest uppercase border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
                >
                  시안 직접 만들기 (선택)
                </button>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('engraving')}
                    className="flex-1 py-3.5 text-sm tracking-widest uppercase border border-border hover:border-foreground transition-colors"
                  >
                    이전
                  </button>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 text-sm tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90 transition-colors"
                  >
                    장바구니 담기
                  </button>
                </div>
              </div>
            )}

            {/* Product Details */}
            <div className="mt-12 pt-8 border-t border-border space-y-4">
              <h3 className="text-xs tracking-widest uppercase text-warm-gray">제품 정보</h3>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="w-24 text-warm-gray flex-shrink-0">사이즈</span>
                  <span>{product.details.size}</span>
                </div>
                <div className="flex">
                  <span className="w-24 text-warm-gray flex-shrink-0">소재</span>
                  <span>{product.details.material}</span>
                </div>
                <div className="flex">
                  <span className="w-24 text-warm-gray flex-shrink-0">배송</span>
                  <span>{product.details.shipping}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
