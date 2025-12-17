import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arun Krish",
  description: "Arun Krish - Portfolio and Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
