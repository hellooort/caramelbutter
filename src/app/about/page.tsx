'use client';

import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';

export default function AboutPage() {
  return (
    <>
      <Header />
      <ChatWidget />

      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Brand Story</p>
        <h1 className="font-serif text-3xl md:text-5xl leading-tight mb-6">
          아이와의 시간을<br />담습니다
        </h1>
        <p className="text-sm text-warm-gray max-w-lg mx-auto leading-relaxed">
          지나간 시간이 다시 손에 닿도록.
        </p>
      </section>

      {/* Story Section 1 */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="aspect-[3/4] bg-beige rounded-sm overflow-hidden relative">
            <Image
              src="/about/about-1.png"
              alt="카라멜버터 보관함을 들고 있는 손"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-xl md:text-2xl leading-relaxed mb-6">
              시작은 하나의 질문이었습니다
            </h2>
            <div className="space-y-4 text-sm text-warm-gray leading-loose">
              <p>
                아이가 태어나고, 시간은 생각보다 빠르게 흘러갔습니다.
                매일이 새로웠고, 매 순간이 처음이었지만,
                돌아보면 기억은 흐릿해져 있었습니다.
              </p>
              <p>
                &ldquo;이 순간들을 어떻게 하면 오래 간직할 수 있을까?&rdquo;
              </p>
              <p>
                그 질문에서 카라멜버터가 시작되었습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section 2 */}
      <section className="py-20 md:py-28 bg-soft-white">
        <div className="max-w-5xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-serif text-xl md:text-2xl leading-relaxed mb-6">
              물건이 아닌,<br />시간을 만듭니다
            </h2>
            <div className="space-y-4 text-sm text-warm-gray leading-loose">
              <p>
                카라멜버터의 제품은 단순한 보관함이나 액자가 아닙니다.
                아이의 탯줄, 첫 반지, 작은 발자국 —
                빠르게 지나가는 시간 속에서
                손에 닿을 수 있는 기억을 만드는 일입니다.
              </p>
              <p>
                하나하나 각인된 이름과 날짜는,
                그날의 온도와 감정까지 함께 기록합니다.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 aspect-[3/4] bg-beige rounded-sm overflow-hidden relative">
            <Image
              src="/about/about-3.png"
              alt="카라멜버터 제품이 놓인 선반"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Story Section 3 */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="aspect-[3/4] bg-beige rounded-sm overflow-hidden relative">
            <Image
              src="/about/about-2.png"
              alt="CNC 각인 제작 과정"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-xl md:text-2xl leading-relaxed mb-6">
              정성이 느껴지는<br />제작 과정
            </h2>
            <div className="space-y-4 text-sm text-warm-gray leading-loose">
              <p>
                모든 제품은 천연 원목으로 제작됩니다.
                월넛, 체리, 메이플 — 나무 고유의 결이 살아있는 소재를 사용하며,
                하나하나 수작업으로 마감합니다.
              </p>
              <p>
                각인은 레이저가 아닌, 깊이를 조절한 CNC 방식으로
                오래 사용해도 지워지지 않도록 제작합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-20 md:py-28 bg-beige">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Values</p>
          <h2 className="font-serif text-2xl md:text-3xl mb-16">카라멜버터가 지키는 것</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent-light/50 flex items-center justify-center">
                <span className="font-serif text-accent text-lg">01</span>
              </div>
              <h3 className="text-sm font-medium mb-2">정직한 소재</h3>
              <p className="text-xs text-warm-gray leading-relaxed">
                천연 원목만을 사용하며,
                마감까지 모든 과정에 정성을 담습니다.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent-light/50 flex items-center justify-center">
                <span className="font-serif text-accent text-lg">02</span>
              </div>
              <h3 className="text-sm font-medium mb-2">차분한 디자인</h3>
              <p className="text-xs text-warm-gray leading-relaxed">
                과하지 않은, 오래 보아도 질리지 않는
                디자인을 추구합니다.
              </p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent-light/50 flex items-center justify-center">
                <span className="font-serif text-accent text-lg">03</span>
              </div>
              <h3 className="text-sm font-medium mb-2">진심을 담는 경험</h3>
              <p className="text-xs text-warm-gray leading-relaxed">
                구매가 아닌 경험으로,
                기억에 남는 브랜드가 되고자 합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
