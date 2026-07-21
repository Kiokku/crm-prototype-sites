import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "智行 CRM 移动端原型",
  description: "面向销售与管理员的 CRM App 可点击原型。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
