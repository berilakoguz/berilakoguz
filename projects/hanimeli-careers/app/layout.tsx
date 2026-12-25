import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host");
  const protocol =
    requestHeaders.get("x-forwarded-proto") ||
    (host?.includes("localhost") ? "http" : "https");
  const absoluteImage = host ? `${protocol}://${host}/hanimeli-logo.png` : undefined;

  return {
    title: "Hanımeli Pizza | İş Başvurusu",
    description:
      "Hanımeli Pizza Elmalı ekibine katılmak için iş başvuru formunu doldur.",
    icons: {
      icon: "/hanimeli-logo.png",
      shortcut: "/hanimeli-logo.png",
    },
    openGraph: {
      title: "Hanımeli Pizza ekibine katıl",
      description: "Deneyimli ya da deneyimsiz adaylar için online iş başvurusu.",
      type: "website",
      locale: "tr_TR",
      images: absoluteImage
        ? [{ url: absoluteImage, width: 1200, height: 630, alt: "Hanımeli Pizza iş başvurusu" }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: "Hanımeli Pizza ekibine katıl",
      description: "Online iş başvuru formu",
      images: absoluteImage ? [absoluteImage] : undefined,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
