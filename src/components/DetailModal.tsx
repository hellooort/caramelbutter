'use client';

import { useEffect } from 'react';

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DetailModal({ open, onClose }: DetailModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-lg shadow-2xl max-w-md w-full p-10 text-center animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-warm-gray hover:text-foreground transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Icon */}
        <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-accent-light/50 flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h3 className="font-serif text-lg md:text-xl mb-3 text-foreground">
          상세페이지 준비 중
        </h3>
        <p className="text-sm text-warm-gray leading-relaxed mb-2">
          상세페이지는 실제 아임웹에<br />
          적용 시 작업될 예정입니다.
        </p>
        <p className="text-xs text-warm-gray/60 leading-relaxed">
          현재 페이지는 데모 버전으로,<br />
          전체 구조와 흐름을 확인하기 위한 용도입니다.
        </p>

        <button
          onClick={onClose}
          className="mt-8 px-8 py-3 text-xs tracking-widest uppercase bg-foreground text-background hover:bg-foreground/90 transition-colors"
        >
          확인
        </button>
      </div>
    </div>
  );
}
