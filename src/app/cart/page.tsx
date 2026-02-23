'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import { products } from '@/lib/data';
import { useStore } from '@/lib/store';

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, placeOrder, clearCart } = useStore();
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);
  const [reuploadFile, setReuploadFile] = useState<Record<number, string>>({});

  const getProduct = (id: string) => products.find((p) => p.id === id);

  const totalPrice = cart.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  const handleOrder = () => {
    if (!customerName || !customerPhone || !customerAddress) {
      alert('주문자 정보를 모두 입력해주세요.');
      return;
    }

    placeOrder({
      items: cart,
      customerName,
      customerPhone,
      customerAddress,
      totalPrice,
    });
    setOrderComplete(true);
  };

  const handleReupload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setReuploadFile((prev) => ({ ...prev, [index]: ev.target?.result as string }));
    };
    reader.readAsDataURL(file);
  };

  if (orderComplete) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent-light/50 flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
            <h1 className="font-serif text-2xl md:text-3xl mb-4">주문이 완료되었습니다</h1>
            <p className="text-sm text-warm-gray leading-relaxed mb-8">
              주문 내역은 관리자 페이지에서 확인하실 수 있습니다.<br />
              정성을 담아 제작하겠습니다.
            </p>
            <div className="flex gap-3 justify-center">
              <Link
                href="/"
                className="px-6 py-3 text-xs tracking-widest uppercase border border-border hover:border-foreground transition-colors"
              >
                홈으로
              </Link>
              <Link
                href="/admin"
                className="px-6 py-3 text-xs tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90 transition-colors"
              >
                주문 확인
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center">
            <p className="text-warm-gray mb-6">장바구니가 비어있습니다.</p>
            <Link
              href="/shop"
              className="text-xs tracking-widest uppercase border-b border-foreground pb-1"
            >
              Shop으로 돌아가기
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <ChatWidget />

      <div className="pt-28 md:pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <h1 className="font-serif text-2xl md:text-3xl mb-10 text-center">장바구니</h1>

          <div className="space-y-6 mb-12">
            {cart.map((item, index) => {
              const product = getProduct(item.productId);
              if (!product) return null;

              return (
                <div key={index} className="flex gap-6 p-6 bg-soft-white rounded-sm border border-border/50">
                  <div className="w-24 h-24 bg-beige rounded-sm flex-shrink-0 flex items-center justify-center">
                    <span className="font-serif text-accent/25 text-2xl">{product.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-medium">{product.name}</h3>
                        <p className="text-xs text-warm-gray mt-0.5">
                          {Object.values(item.selectedOptions).join(' · ')}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-warm-gray hover:text-foreground"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                      </button>
                    </div>

                    {item.engraving && (
                      <div className="mt-2 text-xs">
                        <span className="text-warm-gray">각인: </span>
                        <span style={{ fontFamily: item.engraving.font }}>{item.engraving.text}</span>
                      </div>
                    )}

                    {/* Preview Image Reupload */}
                    {item.engraving && (
                      <div className="mt-3">
                        <label className="text-[10px] text-warm-gray block mb-1">시안 이미지 업로드 (선택)</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleReupload(index, e)}
                          className="text-xs"
                        />
                        {reuploadFile[index] && (
                          <img src={reuploadFile[index]} alt="시안" className="mt-2 w-32 h-auto rounded-sm border border-border" />
                        )}
                      </div>
                    )}

                    <div className="flex justify-between items-center mt-3">
                      <span className="text-xs text-warm-gray">수량: {item.quantity}</span>
                      <span className="text-sm">KRW {(product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Total */}
          <div className="border-t border-border pt-6 mb-8">
            <div className="flex justify-between text-lg font-medium">
              <span>합계</span>
              <span>KRW {totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {!showCheckout ? (
            <button
              onClick={() => setShowCheckout(true)}
              className="w-full py-4 text-sm tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90 transition-colors"
            >
              주문하기
            </button>
          ) : (
            <div className="space-y-6 p-8 bg-soft-white rounded-sm border border-border/50">
              <h2 className="font-serif text-lg mb-4">주문자 정보</h2>
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">이름</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                  placeholder="홍길동"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">연락처</label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                  placeholder="010-0000-0000"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">배송지</label>
                <textarea
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white h-24 resize-none"
                  placeholder="서울특별시 ..."
                />
              </div>
              <button
                onClick={handleOrder}
                className="w-full py-4 text-sm tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90 transition-colors"
              >
                주문 완료
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
