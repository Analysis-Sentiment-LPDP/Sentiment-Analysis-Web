import type { Metadata } from "next";
import "./globals.css";
import { AppHeader } from "@/components/layout/app-header";

export const metadata: Metadata = {
  title: "Analisis Sentimen Bahasa Indonesia",
  description: "Frontend analisis sentimen teks bahasa Indonesia berbasis Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
