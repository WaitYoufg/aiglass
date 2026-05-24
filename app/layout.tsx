import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NeuraLens — 让 AI 成为你眼前的第二大脑",
  description:
    "NeuraLens 将人工智能、空间感知与可穿戴设计融为一体，打造一款几乎隐形的 AI 智能眼镜。实时语音助手、视觉识别、即时翻译，随时随地，触手可及。",
  keywords: ["AI眼镜", "智能眼镜", "人工智能", "可穿戴设备", "AR眼镜", "NeuraLens"],
  openGraph: {
    title: "NeuraLens — 让 AI 成为你眼前的第二大脑",
    description: "下一代 AI 可穿戴智能眼镜，重新定义人机交互边界。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full bg-[#050508] text-[#f0f0f5]">{children}</body>
    </html>
  );
}
