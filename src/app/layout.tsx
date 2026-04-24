import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gourav Jindal | Software Engineer",
  description:
    "Software Engineer with 4.5+ years building scalable web apps, Web3 solutions, and AI-powered systems. Specializing in React, Next.js, Node.js, and Generative AI.",
  keywords: [
    "Gourav Jindal",
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Generative AI",
    "Web3",
    "Portfolio",
  ],
  authors: [{ name: "Gourav Jindal" }],
  openGraph: {
    title: "Gourav Jindal | Software Engineer",
    description:
      "Building scalable systems & AI-powered solutions. 4.5+ years of experience.",
    type: "website",
    locale: "en_US",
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
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-background text-text-primary">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
