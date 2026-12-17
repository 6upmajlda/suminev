import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SUMI — японская кухня у огня",
  description: "Японский робата-бар в Москве. Рыба, овощи и якитори на углях у открытой стойки.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
