import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "エンジニア副業マネタイズ診断",
  description: "あなたのスキルと経験から、最も収益化できる副業戦略をAIが診断します",
  openGraph: {
    title: "エンジニア副業マネタイズ診断",
    description: "あなたのスキルから最適な副業戦略をAIが診断。Xエンジニアに最適化。",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
