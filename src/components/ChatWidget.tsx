'use client';

import { useState, useRef, useEffect } from 'react';
import { useStore } from '@/lib/store';

export default function ChatWidget() {
  const { chatMessages, chatOpen, toggleChat, addChatMessage } = useStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = () => {
    if (!input.trim()) return;
    addChatMessage({ sender: 'customer', text: input });
    setInput('');

    setTimeout(() => {
      const replies = [
        '감사합니다! 확인 후 답변드리겠습니다.',
        '네, 각인 관련 문의시 제품명과 원하시는 문구를 함께 남겨주시면 빠르게 안내드리겠습니다.',
        '배송은 주문 후 5~7일 정도 소요됩니다. 감사합니다!',
        '세트 구성 변경은 현재 어려우나, 별도 문의 주시면 검토해보겠습니다.',
      ];
      addChatMessage({
        sender: 'admin',
        text: replies[Math.floor(Math.random() * replies.length)],
      });
    }, 1500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      addChatMessage({
        sender: 'customer',
        text: '이미지를 첨부했습니다.',
        imageUrl: ev.target?.result as string,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-accent text-white rounded-full shadow-lg flex items-center justify-center hover:bg-accent/90 transition-all duration-300 hover:scale-105"
      >
        {chatOpen ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        )}
      </button>

      {chatOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-border overflow-hidden animate-fade-in-up">
          <div className="bg-accent text-white px-5 py-4">
            <p className="text-sm font-medium">카라멜버터 상담</p>
            <p className="text-xs opacity-80 mt-0.5">평일 10:00 ~ 18:00</p>
          </div>

          <div className="h-80 overflow-y-auto px-4 py-4 space-y-3 bg-soft-white">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'customer'
                      ? 'bg-accent text-white rounded-br-sm'
                      : 'bg-white text-foreground border border-border rounded-bl-sm'
                  }`}
                >
                  {msg.imageUrl && (
                    <img
                      src={msg.imageUrl}
                      alt="첨부 이미지"
                      className="w-full rounded-lg mb-2"
                    />
                  )}
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${msg.sender === 'customer' ? 'text-white/60' : 'text-warm-gray/60'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="px-3 py-3 bg-white border-t border-border flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-warm-gray hover:text-foreground transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21,15 16,10 5,21" />
              </svg>
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="메시지를 입력하세요..."
              className="flex-1 px-3 py-2 text-sm bg-beige/50 rounded-full border border-border focus:border-accent"
            />
            <button
              onClick={handleSend}
              className="p-2 text-accent hover:text-accent/80 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
