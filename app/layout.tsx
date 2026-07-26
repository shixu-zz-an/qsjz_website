import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qingsong-enterprise-ai.shixuan-lzq.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "清松极智｜企业 AI 工程合作伙伴",
    template: "%s｜清松极智",
  },
  description:
    "从业务梳理、流程设计到 Agent 建设与生产部署，帮助中小企业把 AI 真正放进业务流程。",
  applicationName: "清松极智",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: "清松极智",
    locale: "zh_CN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "清松极智｜企业 AI 工程合作伙伴" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
