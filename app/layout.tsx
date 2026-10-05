import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "VIMORA — Raqamli taklifnomalar",
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
    description: "To‘y va bayramlaringiz uchun premium raqamli taklifnomalar.",
    openGraph: {
      title: "VIMORA — Raqamli taklifnomalar",
      description: "Muhim kuningiz chiroyli taklifnomaga loyiq.",
      type: "website",
      locale: "uz-UZ",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="uz">
      <body>{children}<Toaster position="top-center" richColors /></body>
    </html>
  );
}