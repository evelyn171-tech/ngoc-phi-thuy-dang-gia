import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { PageContent } from "@/components/layout/page-content";

import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ngọc Phỉ Thúy Đặng Gia",
  description:
    "Ngọc phỉ thúy, ngọc bích, bạc và vật phẩm phong thủy tự nhiên - tuyển chọn kỹ lưỡng, chế tác tinh tế.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${cormorantGaramond.variable} ${manrope.variable} antialiased`}>
        <Navbar />
        <PageContent>{children}</PageContent>
        <Footer />
      </body>
    </html>
  );
}
