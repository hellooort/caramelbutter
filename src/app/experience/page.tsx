'use client';

import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import { experiences } from '@/lib/data';

export default function ExperiencePage() {
  return (
    <>
      <Header />
      <ChatWidget />

      <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-6 md:px-12 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">Experience</p>
        <h1 className="font-serif text-3xl md:text-4xl mb-3">함께한 이야기</h1>
        <p className="text-sm text-warm-gray max-w-md mx-auto">
          카라멜버터와 함께 시간을 기록한 분들의 이야기입니다.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24">
        <div className="space-y-24">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center ${
                idx % 2 === 1 ? 'md:[direction:rtl]' : ''
              }`}
            >
              <div className={`aspect-[4/3] bg-beige rounded-sm overflow-hidden relative ${idx % 2 === 1 ? 'md:[direction:ltr]' : ''}`}>
                <Image
                  src={exp.image}
                  alt={exp.author}
                  fill
                  className="object-cover"
                />
              </div>
              <div className={idx % 2 === 1 ? 'md:[direction:ltr]' : ''}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-accent-light mb-4">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <blockquote className="font-serif text-lg md:text-xl leading-relaxed mb-6 text-foreground/80">
                  {exp.quote}
                </blockquote>
                <div>
                  <p className="text-sm font-medium">{exp.author}</p>
                  <p className="text-xs text-warm-gray mt-0.5">{exp.source}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-beige text-center px-6">
        <h2 className="font-serif text-2xl md:text-3xl mb-4">
          당신의 이야기도<br />기다리고 있습니다
        </h2>
        <p className="text-sm text-warm-gray max-w-sm mx-auto mb-8">
          카라멜버터와 함께한 순간을 공유해주세요.
        </p>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 text-xs tracking-widest uppercase border border-foreground/20 hover:bg-foreground hover:text-background transition-all duration-500"
        >
          Instagram 방문하기
        </a>
      </section>

      <Footer />
    </>
  );
}
