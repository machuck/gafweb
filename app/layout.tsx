import type { Metadata } from "next";
import "./globals.css";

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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
