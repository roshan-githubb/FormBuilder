import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saransa Form Builder",
  description: "Build grouped forms with ease",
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
