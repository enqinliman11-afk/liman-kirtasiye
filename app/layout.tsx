import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import { CartProvider } from "@/context/CartContext";
import CartSidebar from "@/components/CartSidebar";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Liman Kırtasiye | Mistik ve Büyülü Kırtasiye Dünyası",
  description: "Liman Kırtasiye'nin büyülü dünyasına hoş geldiniz. En kaliteli kırtasiye ürünleri, mistik bir atmosferde sizleri bekliyor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${outfit.variable} antialiased`}
      >
        <CartProvider>
          <SmoothScroll>
            <Preloader />
            <CartSidebar />
            {children}
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}
