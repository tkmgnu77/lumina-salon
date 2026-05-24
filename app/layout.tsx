import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMINA Hair Salon | 表参道のナチュラル上質ヘアサロン",
  description:
    "LUMINA Hair Salonは、似合わせカットと透明感カラーで自然体の美しさを引き出す架空の美容院LPです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
