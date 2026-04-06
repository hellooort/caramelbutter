'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';

interface Position {
  id: string;
  label: string;
  x: number;
  y: number;
}

interface PreviewProduct {
  id: string;
  name: string;
  nameEn: string;
  image: string;
  maxChars: number;
  positions: Position[];
}

interface TextLine {
  text: string;
  fontSize: number;
}

interface Sticker {
  id: string;
  type: 'footprint' | 'zodiac';
  label: string;
  x: number;
  y: number;
  size: number;
}

const PRODUCTS: PreviewProduct[] = [
  {
    id: 'umbilical-box',
    name: '탯줄보관함',
    nameEn: 'UMBILICAL CORD KEEPSAKE BOX',
    image: '/products/real-umbilical-box.png',
    maxChars: 20,
    positions: [
      { id: 'cc', label: '중앙 (레터링)', x: 50, y: 50 },
      { id: 'bc', label: '하단 (발도장)', x: 50, y: 82 },
    ],
  },
  {
    id: 'first-ring-box',
    name: '돌반지보관함',
    nameEn: 'FIRST BIRTHDAY RING BOX',
    image: '/products/real-first-ring-box.png.png',
    maxChars: 20,
    positions: [
      { id: 'cc', label: '중앙', x: 50, y: 50 },
      { id: 'br', label: '우측 하단', x: 82, y: 82 },
      { id: 'tl', label: '좌측 상단', x: 18, y: 18 },
    ],
  },
  {
    id: 'pregnancy-test-box',
    name: '임테기보관함',
    nameEn: 'PREGNANCY TEST KEEPSAKE BOX',
    image: '/products/pregnancy-test-box.png',
    maxChars: 20,
    positions: [
      { id: 'cc', label: '중앙', x: 50, y: 50 },
    ],
  },
  {
    id: 'engraved-frame',
    name: '각인 액자',
    nameEn: 'ENGRAVED PHOTO FRAME',
    image: '/products/engraved-frame.png',
    maxChars: 30,
    positions: [
      { id: 'cc', label: '중앙', x: 50, y: 50 },
      { id: 'br', label: '우측 하단', x: 82, y: 82 },
    ],
  },
  {
    id: 'baby-box',
    name: '배냇함',
    nameEn: 'BABY KEEPSAKE BOX',
    image: '/products/umbilical-box.png',
    maxChars: 20,
    positions: [
      { id: 'cc', label: '중앙', x: 50, y: 50 },
    ],
  },
  {
    id: 'teeth-box',
    name: '중형 유치보관함',
    nameEn: 'BABY TEETH KEEPSAKE BOX',
    image: '/products/first-ring-box.png',
    maxChars: 20,
    positions: [
      { id: 'cc', label: '중앙', x: 50, y: 50 },
      { id: 'br', label: '우측 하단', x: 82, y: 82 },
      { id: 'tl', label: '좌측 상단', x: 18, y: 18 },
    ],
  },
  {
    id: 'clock',
    name: '온습도 탁상시계',
    nameEn: 'DESK CLOCK',
    image: '/products/engraved-frame.png',
    maxChars: 20,
    positions: [
      { id: 'cc', label: '중앙', x: 50, y: 50 },
    ],
  },
];

const FONTS = [
  { value: "'Cafe24Oneprettynight', cursive", family: 'Cafe24Oneprettynight', label: '감성체' },
  { value: "'BinggraeSsamanco', sans-serif", family: 'BinggraeSsamanco', label: '귀염체' },
  { value: "'Cafe24ShiningStar', cursive", family: 'Cafe24ShiningStar', label: '필기체' },
  { value: "'Pretendard', sans-serif", family: 'Pretendard', label: '기본체' },
];

const ALIGN_OPTIONS = [
  { value: 'left' as const, label: '좌측', icon: 'M3 6h18M3 12h12M3 18h15' },
  { value: 'center' as const, label: '중앙', icon: 'M3 6h18M6 12h12M4 18h16' },
  { value: 'right' as const, label: '우측', icon: 'M3 6h18M9 12h12M6 18h18' },
];

type TextAlign = 'left' | 'center' | 'right';

const FOOTPRINT_SVG = `<svg viewBox="0 0 80 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><ellipse cx="40" cy="58" rx="22" ry="30"/><ellipse cx="22" cy="22" rx="8" ry="10" transform="rotate(-15 22 22)"/><ellipse cx="38" cy="14" rx="7" ry="9"/><ellipse cx="54" cy="16" rx="7" ry="9" transform="rotate(10 54 16)"/><ellipse cx="64" cy="28" rx="6" ry="8" transform="rotate(25 64 28)"/><ellipse cx="16" cy="34" rx="6" ry="8" transform="rotate(-25 16 34)"/></svg>`;

const ZODIAC_SVG = `<svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><polygon points="50,5 61,35 95,35 67,55 78,85 50,67 22,85 33,55 5,35 39,35"/></svg>`;

function getTransform(pos: Position, align: TextAlign) {
  let tx = '-50%';
  if (align === 'left') tx = '0%';
  else if (align === 'right') tx = '-100%';

  let ty = '-50%';
  if (pos.y <= 20) ty = '0%';
  else if (pos.y >= 80) ty = '-100%';

  return `translate(${tx}, ${ty})`;
}

export default function PreviewPage() {
  const [product, setProduct] = useState(PRODUCTS[0]);
  const [lines, setLines] = useState<TextLine[]>([{ text: '', fontSize: 28 }]);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [font, setFont] = useState(FONTS[0]);
  const [positionId, setPositionId] = useState(PRODUCTS[0].positions[0].id);
  const [textAlign, setTextAlign] = useState<TextAlign>('center');
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [textOffset, setTextOffset] = useState({ x: 0, y: 0 });
  const [isDraggingText, setIsDraggingText] = useState(false);
  const [draggingSticker, setDraggingSticker] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const textDragRef = useRef({ startX: 0, startY: 0, startOffsetX: 0, startOffsetY: 0 });
  const stickerDragRef = useRef({ startX: 0, startY: 0, origX: 0, origY: 0 });

  const pos = product.positions.find((p) => p.id === positionId) || product.positions[0];
  const activeLine = lines[activeLineIdx];

  const handleProductChange = useCallback((id: string) => {
    const p = PRODUCTS.find((pr) => pr.id === id);
    if (p) {
      setProduct(p);
      setPositionId(p.positions[0].id);
      setTextOffset({ x: 0, y: 0 });
    }
  }, []);

  const updateLine = useCallback((idx: number, updates: Partial<TextLine>) => {
    setLines((prev) => prev.map((l, i) => (i === idx ? { ...l, ...updates } : l)));
  }, []);

  const addLine = useCallback(() => {
    setLines((prev) => [...prev, { text: '', fontSize: 28 }]);
    setActiveLineIdx(lines.length);
  }, [lines.length]);

  const removeLine = useCallback((idx: number) => {
    if (lines.length <= 1) return;
    setLines((prev) => prev.filter((_, i) => i !== idx));
    setActiveLineIdx((prev) => Math.min(prev, lines.length - 2));
  }, [lines.length]);

  const addSticker = useCallback((type: 'footprint' | 'zodiac') => {
    const id = `${type}-${Date.now()}`;
    setStickers((prev) => [
      ...prev,
      { id, type, label: type === 'footprint' ? '발도장' : '별자리', x: 50, y: 50, size: 48 },
    ]);
  }, []);

  const removeSticker = useCallback((id: string) => {
    setStickers((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const handleTextMouseDown = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      textDragRef.current = {
        startX: clientX,
        startY: clientY,
        startOffsetX: textOffset.x,
        startOffsetY: textOffset.y,
      };
      setIsDraggingText(true);
    },
    [textOffset]
  );

  const handleStickerMouseDown = useCallback(
    (e: React.MouseEvent | React.TouchEvent, sticker: Sticker) => {
      e.preventDefault();
      e.stopPropagation();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      stickerDragRef.current = { startX: clientX, startY: clientY, origX: sticker.x, origY: sticker.y };
      setDraggingSticker(sticker.id);
    },
    []
  );

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (isDraggingText && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const dx = ((clientX - textDragRef.current.startX) / rect.width) * 100;
        const dy = ((clientY - textDragRef.current.startY) / rect.height) * 100;
        setTextOffset({
          x: textDragRef.current.startOffsetX + dx,
          y: textDragRef.current.startOffsetY + dy,
        });
      }

      if (draggingSticker && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const dx = ((clientX - stickerDragRef.current.startX) / rect.width) * 100;
        const dy = ((clientY - stickerDragRef.current.startY) / rect.height) * 100;
        setStickers((prev) =>
          prev.map((s) =>
            s.id === draggingSticker
              ? {
                  ...s,
                  x: Math.max(0, Math.min(100, stickerDragRef.current.origX + dx)),
                  y: Math.max(0, Math.min(100, stickerDragRef.current.origY + dy)),
                }
              : s
          )
        );
      }
    };

    const handleUp = () => {
      setIsDraggingText(false);
      setDraggingSticker(null);
    };

    if (isDraggingText || draggingSticker) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleUp);
      window.addEventListener('touchmove', handleMove, { passive: false });
      window.addEventListener('touchend', handleUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [isDraggingText, draggingSticker]);

  const displayLines = lines.map((l) => ({
    ...l,
    text: l.text || '각인 문구',
  }));

  const totalChars = lines.reduce((sum, l) => sum + l.text.length, 0);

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
            {/* Preview Canvas */}
            <div className="lg:col-span-3">
              {/* Product Select */}
              <div className="mb-6">
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">제품 선택</label>
                <select
                  value={product.id}
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-sm text-sm bg-white appearance-none cursor-pointer hover:border-foreground/50 transition-colors"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Canvas */}
              <div
                ref={canvasRef}
                className="relative w-full overflow-hidden rounded-sm bg-beige select-none"
                style={{ touchAction: 'none' }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto block"
                  draggable={false}
                />

                {/* Position dots */}
                {product.positions.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setPositionId(p.id);
                      setTextOffset({ x: 0, y: 0 });
                    }}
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

                {/* Engraving text (draggable) */}
                <div
                  className="absolute z-20 cursor-grab active:cursor-grabbing"
                  style={{
                    left: `${pos.x + textOffset.x}%`,
                    top: `${pos.y + textOffset.y}%`,
                    transform: getTransform(pos, textAlign),
                    fontFamily: font.value,
                    color: '#1a1209',
                    textShadow: '0 0 1px rgba(0,0,0,0.5)',
                    mixBlendMode: 'multiply' as const,
                    textAlign,
                    opacity: 0.85,
                    padding: '4px 8px',
                  }}
                  onMouseDown={handleTextMouseDown}
                  onTouchStart={handleTextMouseDown}
                >
                  {displayLines.map((line, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: `${line.fontSize}px`,
                        lineHeight: 1.4,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {line.text}
                    </div>
                  ))}
                </div>

                {/* Stickers */}
                {stickers.map((sticker) => (
                  <div
                    key={sticker.id}
                    className="absolute z-30 cursor-grab active:cursor-grabbing group"
                    style={{
                      left: `${sticker.x}%`,
                      top: `${sticker.y}%`,
                      transform: 'translate(-50%, -50%)',
                      width: `${sticker.size}px`,
                      height: `${sticker.size}px`,
                      color: '#1a1209',
                      opacity: 0.7,
                    }}
                    onMouseDown={(e) => handleStickerMouseDown(e, sticker)}
                    onTouchStart={(e) => handleStickerMouseDown(e, sticker)}
                  >
                    <div
                      dangerouslySetInnerHTML={{
                        __html: sticker.type === 'footprint' ? FOOTPRINT_SVG : ZODIAC_SVG,
                      }}
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSticker(sticker.id);
                      }}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-400 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-warm-gray text-center mt-4">
                ※ 본 시안은 참고용이며 실제 제작 시 미세한 차이가 있을 수 있습니다. 텍스트와 스티커를 드래그하여 위치를 조정할 수 있습니다.
              </p>
            </div>

            {/* Controls */}
            <div className="lg:col-span-2 space-y-6">
              {/* Multi-line text input */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">
                  각인 문구 (총 {totalChars} / {product.maxChars}자)
                </label>
                <div className="space-y-2">
                  {lines.map((line, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={line.text}
                          onFocus={() => setActiveLineIdx(idx)}
                          onChange={(e) => {
                            const newTotal = totalChars - line.text.length + e.target.value.length;
                            if (newTotal <= product.maxChars) {
                              updateLine(idx, { text: e.target.value });
                            }
                          }}
                          placeholder={idx === 0 ? '예: 정 시 후' : '예: 2024.01.17 2.75kg'}
                          className={`w-full px-4 py-3 border rounded-sm text-sm bg-white transition-colors ${
                            activeLineIdx === idx ? 'border-accent' : 'border-border'
                          }`}
                        />
                        {activeLineIdx === idx && (
                          <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
                        )}
                      </div>
                      {lines.length > 1 && (
                        <button
                          onClick={() => removeLine(idx)}
                          className="w-8 h-8 flex items-center justify-center text-warm-gray hover:text-red-400 transition-colors shrink-0"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={addLine}
                  className="mt-2 text-xs text-accent hover:text-foreground transition-colors flex items-center gap-1"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  줄 추가
                </button>
              </div>

              {/* Per-line font size */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">
                  {activeLineIdx + 1}번째 줄 크기 <span className="text-accent">{activeLine?.fontSize || 28}px</span>
                </label>
                <input
                  type="range"
                  min="8"
                  max="80"
                  value={activeLine?.fontSize || 28}
                  onChange={(e) => updateLine(activeLineIdx, { fontSize: Number(e.target.value) })}
                  className="w-full h-1.5 bg-border rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-warm-gray/60 mt-1">
                  <span>8px</span>
                  <span>80px</span>
                </div>
              </div>

              {/* Position */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">위치 선택</label>
                <div className="flex flex-wrap gap-2">
                  {product.positions.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setPositionId(p.id);
                        setTextOffset({ x: 0, y: 0 });
                      }}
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
                <p className="text-[10px] text-warm-gray/60 mt-2">
                  위치 선택 후 이미지 위에서 텍스트를 드래그하여 미세 조정할 수 있습니다.
                </p>
              </div>

              {/* Text align */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">정렬</label>
                <div className="flex gap-2">
                  {ALIGN_OPTIONS.map((a) => (
                    <button
                      key={a.value}
                      onClick={() => setTextAlign(a.value)}
                      className={`flex-1 flex flex-col items-center py-2.5 border rounded-sm transition-all ${
                        textAlign === a.value
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground/50'
                      }`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d={a.icon} />
                      </svg>
                      <span className="text-[10px] mt-1">{a.label}</span>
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
                      key={f.family}
                      onClick={() => setFont(f)}
                      className={`px-4 py-3 border rounded-sm transition-all text-center ${
                        font.family === f.family
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground/50'
                      }`}
                    >
                      <span className="block text-base" style={{ fontFamily: f.value }}>
                        {lines[0]?.text || '카라멜버터'}
                      </span>
                      <span className="block text-[10px] mt-1 opacity-60">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sticker insert */}
              <div>
                <label className="block text-xs tracking-widest uppercase text-warm-gray mb-2">추가 요소 삽입</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => addSticker('footprint')}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 border border-border rounded-sm text-xs hover:border-foreground/50 transition-all"
                  >
                    <span className="w-5 h-5 text-foreground/70" dangerouslySetInnerHTML={{ __html: FOOTPRINT_SVG }} />
                    발도장
                  </button>
                  <button
                    onClick={() => addSticker('zodiac')}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 border border-border rounded-sm text-xs hover:border-foreground/50 transition-all"
                  >
                    <span className="w-5 h-5 text-foreground/70" dangerouslySetInnerHTML={{ __html: ZODIAC_SVG }} />
                    별자리
                  </button>
                </div>
                {stickers.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {stickers.map((s) => (
                      <div key={s.id} className="flex items-center justify-between text-xs text-warm-gray px-2 py-1.5 bg-soft-white rounded-sm">
                        <span>{s.label}</span>
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min="24"
                            max="96"
                            value={s.size}
                            onChange={(e) =>
                              setStickers((prev) =>
                                prev.map((st) => (st.id === s.id ? { ...st, size: Number(e.target.value) } : st))
                              )
                            }
                            className="w-16 h-1 appearance-none bg-border rounded-full [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:rounded-full"
                          />
                          <button
                            onClick={() => removeSticker(s.id)}
                            className="text-warm-gray hover:text-red-400 transition-colors"
                          >
                            삭제
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-[10px] text-warm-gray/60 mt-2">
                  삽입된 요소는 이미지 위에서 드래그하여 위치를 조정할 수 있습니다.
                </p>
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
                  <div className="flex justify-between items-start">
                    <span className="text-warm-gray">각인 문구</span>
                    <div className="text-right" style={{ fontFamily: font.value }}>
                      {lines.map((l, i) => (
                        <div key={i} className="font-medium">
                          {l.text || '(미입력)'}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">폰트</span>
                    <span>{font.label}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">위치</span>
                    <span>{pos.label}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-warm-gray">정렬</span>
                    <span>{ALIGN_OPTIONS.find((a) => a.value === textAlign)?.label}</span>
                  </div>
                  {stickers.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-warm-gray">추가 요소</span>
                      <span>{stickers.map((s) => s.label).join(', ')}</span>
                    </div>
                  )}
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
