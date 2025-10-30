import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nike - Just Do It",
  description: "Discover the latest Nike sneakers, apparel, and gear. Just Do It.",
  keywords: "Nike, sneakers, athletic wear, sports, shoes, clothing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-white text-black`}>
        {children}
      </body>
    </html>
  );
}
