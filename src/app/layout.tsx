import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "카라멜버터 | 아이와의 시간을 담습니다",
  description: "지나간 시간이 다시 손에 닿도록. 탯줄보관함, 임테기보관함, 돌반지보관함, 각인 액자, 발도장 액자",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
