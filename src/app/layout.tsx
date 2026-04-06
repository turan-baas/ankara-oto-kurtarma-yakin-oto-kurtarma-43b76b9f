import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PinriseBanner from '@/components/PinriseBanner';

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ankara Oto Kurtarma | Yakın Oto Kurtarma & Çekici Hizmeti",
  description:
    "Ankara'da 7/24 oto kurtarma ve çekici hizmeti. Hızlı, güvenilir ve profesyonel yol yardımı. Hemen arayın: 0530 435 48 34",
  keywords: "oto kurtarma, çekici, ankara, yol yardımı, araç kurtarma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}        <PinriseBanner />
              
{/* Pinrise Sales Banner */}
<script src="https://portal.pinrise.io/api/portal/banner.js?id=43b76b9f-4df9-4cfb-8143-383a0f928bf1" defer></script>
      </body>
    </html>
  );
}
