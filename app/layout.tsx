import type { Metadata } from "next";
import { Teko, Arimo } from "next/font/google";
import "./globals.css";

// Philip Popoff's exact fonts
const teko = Teko({
  variable: "--font-teko",
  subsets: ["latin"],
  weight: ["300", "500"], // Light and Medium weights like Philip Popoff
  display: "swap",
});

const arimo = Arimo({
  variable: "--font-arimo", 
  subsets: ["latin"],
  weight: ["400", "700"], // Regular and Bold
  display: "swap",
});

export const metadata: Metadata = {
  title: "General Arts Foundation",
  description: "Where Art Meets Technology - Advancing arts through technology, education, and community engagement",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${teko.variable} ${arimo.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
