'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';

interface PreviewProduct {
  id: string;
  name: string;
  nameEn: string;
  image: string;
  maxChars: number;
}

const PREVIEW_PRODUCTS: PreviewProduct[] = [
  {
    id: 'umbilical-box',
    name: '탯줄보관함',
    nameEn: 'UMBILICAL CORD KEEPSAKE BOX',
    image: '/products/real-umbilical-box.png',
    maxChars: 20,
  },
  {
    id: 'pregnancy-test-box',
    name: '임테기보관함',
    nameEn: 'PREGNANCY TEST KEEPSAKE BOX',
    image: '/products/pregnancy-test-box.png',
    maxChars: 20,
  },
  {
    id: 'first-ring-box',
    name: '돌반지보관함',
    nameEn: 'FIRST BIRTHDAY RING BOX',
    image: '/products/real-first-ring-box.png.png',
    maxChars: 20,
  },
  {
    id: 'engraved-frame',
    name: '각인 액자',
    nameEn: 'ENGRAVED PHOTO FRAME',
    image: '/products/engraved-frame.png',
    maxChars: 30,
  },
  {
    id: 'footprint-frame',
    name: '발도장 액자',
    nameEn: 'FOOTPRINT FRAME',
    image: '/products/footprint-frame.png',
    maxChars: 20,
  },
];

const POSITIONS = [
  { id: 'tl', label: '좌상단', x: 15, y: 18 },
  { id: 'tc', label: '상단 중앙', x: 50, y: 18 },
  { id: 'tr', label: '우상단', x: 85, y: 18 },
  { id: 'cc', label: '중앙', x: 50, y: 50 },
  { id: 'bl', label: '좌하단', x: 15, y: 82 },
  { id: 'bc', label: '하단 중앙', x: 50, y: 82 },
];

const FONTS = [
  { value: "'Nanum Myeongjo', serif", label: '감성체' },
  { value: "'Nanum Pen Script', cursive", label: '필기체' },
  { value: "'Jua', sans-serif", label: '동글체' },
  { value: "'Noto Sans KR', sans-serif", label: '기본체' },
];

function getTranslateX(x: number) {
  if (x <= 20) return '0%';
  if (x >= 80) return '-100%';
  return '-50%';
}

function getTranslateY(y: number) {
  if (y <= 20) return '0%';
  if (y >= 80) return '-100%';
  return '-50%';
}

export default function PreviewPage() {
  const [product, setProduct] = useState(PREVIEW_PRODUCTS[0]);
  const [text, setText] = useState('');
  const [font, setFont] = useState(FONTS[0].value);
  const [fontLabel, setFontLabel] = useState(FONTS[0].label);
  const [fontSize, setFontSize] = useState(24);
  const [positionId, setPositionId] = useState('cc');
  const canvasRef = useRef<HTMLDivElement>(null);

  const pos = POSITIONS.find((p) => p.id === positionId) || POSITIONS[3];
  const displayText = text || '각인 문구';

  const handleDownload = async () => {
    if (!canvasRef.current) return;
    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
      });
      const link = document.createElement('a');
      link.download = `카라멜버터_시안_${product.name}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      alert('이미지 다운로드에 실패했습니다. 다시 시도해주세요.');
    }
  };

  return (
    <>
      <Header />
      <ChatWidget />

      <div className="pt-28 md:pt-36 pb-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center mb-8">
            <p className="text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">Engraving Preview</p>
            <h1 className="font-serif text-2xl md:text-4xl mb-3">각인 문구 미리보기</h1>
            <p className="text-sm text-warm-gray max-w-md mx-auto">
              원하는 문구를 입력하고 위치와 폰트를 선택하세요.
            </p>
          </div>

          {/* Notice */}
          <div className="max-w-2xl mx-auto mb-12 px-5 py-4 bg-accent-light/20 border border-accent/20 rounded-sm text-center">
            <p className="text-sm text-foreground/80">
              실제 서비스에서는 <span className="font-medium">Shop 상세페이지</span>에서 제품 주문 시 각인 미리보기를 이용하실 수 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Preview */}
            <div className="lg:col-span-3">
              {/* Product Select */}
              <div className="mb-6">
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">제품 선택</label>
                <select
                  value={product.id}
                  onChange={(e) => {
                    const p = PREVIEW_PRODUCTS.find((pr) => pr.id === e.target.value);
                    if (p) setProduct(p);
                  }}
                  className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white appearance-none cursor-pointer hover:border-foreground/50 transition-colors"
                >
                  {PREVIEW_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — {p.nameEn}</option>
                  ))}
                </select>
              </div>

              {/* Canvas — 이미지 비율 그대로 */}
              <div
                ref={canvasRef}
                className="relative w-full overflow-hidden rounded-sm bg-beige"
              >
                {/* 이미지가 비율 그대로 표시, 컨테이너가 이미지에 맞춰짐 */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto block"
                  draggable={false}
                />

                {/* 위치 선택 점 */}
                {POSITIONS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPositionId(p.id)}
                    className={`absolute w-3 h-3 rounded-full transition-all duration-300 z-10 ${
                      positionId === p.id
                        ? 'bg-accent scale-[1.8] ring-2 ring-white/60 shadow-lg'
                        : 'bg-white/50 hover:bg-white/80 hover:scale-150 shadow-md'
                    }`}
                    style={{
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    title={p.label}
                  />
                ))}

                {/* 각인 텍스트 */}
                <div
                  className="absolute pointer-events-none z-20"
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: `translate(${getTranslateX(pos.x)}, ${getTranslateY(pos.y)})`,
                    fontFamily: font,
                    fontSize: `${fontSize}px`,
                    color: '#1a1209',
                    textShadow: '0 0 1px rgba(0,0,0,0.5)',
                    mixBlendMode: 'multiply' as const,
                    whiteSpace: 'nowrap',
                    opacity: 0.85,
                  }}
                >
                  {displayText}
                </div>
              </div>

              <p className="text-[10px] text-warm-gray text-center mt-4">
                ※ 본 시안은 참고용이며 실제 제작 시 미세한 차이가 있을 수 있습니다.
              </p>
            </div>

            {/* Controls */}
            <div className="lg:col-span-2 space-y-6">
              {/* Text */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">
                  각인 문구 (최대 {product.maxChars}자)
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => {
                    if (e.target.value.length <= product.maxChars) setText(e.target.value);
                  }}
                  placeholder="예: 2024.03.15 서윤"
                  className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white"
                />
                <p className="text-[10px] text-warm-gray mt-1">{text.length} / {product.maxChars}</p>
              </div>

              {/* Position */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">위치 선택</label>
                <div className="grid grid-cols-3 gap-2">
                  {POSITIONS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPositionId(p.id)}
                      className={`px-3 py-2.5 text-xs border rounded-sm transition-all text-center ${
                        positionId === p.id
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground/50'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">폰트</label>
                <div className="grid grid-cols-2 gap-2">
                  {FONTS.map((f) => (
                    <button
                      key={f.value}
                      onClick={() => { setFont(f.value); setFontLabel(f.label); }}
                      className={`px-4 py-3 border rounded-sm transition-all text-center ${
                        font === f.value
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground/50'
                      }`}
                    >
                      <span className="block text-base" style={{ fontFamily: f.value }}>
                        {text || '카라멜버터'}
                      </span>
                      <span className="block text-[10px] mt-1 opacity-60">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">
                  글자 크기 <span className="text-accent">{fontSize}px</span>
                </label>
                <input
                  type="range"
                  min="12"
                  max="56"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full h-1.5 bg-border rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-warm-gray/60 mt-1">
                  <span>작게</span>
                  <span>크게</span>
                </div>
              </div>

              {/* Download */}
              <div className="pt-2">
                <button
                  onClick={handleDownload}
                  className="w-full py-3.5 text-sm tracking-widest uppercase border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all flex items-center justify-center gap-2"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7,10 12,15 17,10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  시안 이미지 다운로드
                </button>
              </div>

              {/* Summary */}
              <div className="p-5 bg-soft-white rounded-sm border border-border/50">
                <h3 className="text-xs tracking-widest uppercase text-warm-gray mb-4">주문 정보 요약</h3>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-warm-gray">제품</span>
                    <span className="font-medium">{product.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">각인 문구</span>
                    <span className="font-medium" style={{ fontFamily: font }}>{displayText}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">폰트</span>
                    <span>{fontLabel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">위치</span>
                    <span>{pos.label}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">크기</span>
                    <span>{fontSize}px</span>
                  </div>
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
