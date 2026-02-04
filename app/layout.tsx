import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StartHub Academy - Master Modern Web Development",
  description: "Learn cutting-edge web development with industry experts. High-quality courses in React, Next.js, TypeScript, and more.",
  metadataBase: new URL("https://starthub.academy"),
  keywords: [
    "online courses",
    "web development",
    "programming",
    "React",
    "Next.js",
    "TypeScript",
    "coding bootcamp",
  ],
  authors: [{ name: "StartHub Academy" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://starthub.academy",
    siteName: "StartHub Academy",
    title: "StartHub Academy - Master Modern Web Development",
    description: "Learn cutting-edge web development with industry experts.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@starthubacademy",
    creator: "@starthubacademy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
