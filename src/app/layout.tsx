import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Layout from "@/components/layouts/layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "Tonion Streaming";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description:
    "Nghe nhạc và xem nội dung streaming trên Tonion Streaming — trải nghiệm mượt, giao diện hiện đại.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "vi_VN",
    title: siteName,
    description:
      "Nghe nhạc và xem nội dung streaming trên Tonion Streaming — trải nghiệm mượt, giao diện hiện đại.",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description:
      "Nghe nhạc và xem nội dung streaming trên Tonion Streaming — trải nghiệm mượt, giao diện hiện đại.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
