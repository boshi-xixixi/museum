import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "第七封信 | 收藏那些永远不会发送出去的话",
  description: "一个沉浸式的私人数字情绪档案馆，收藏那些永远不会发送出去的话。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">
        <div id="app">{children}</div>
      </body>
    </html>
  );
}
