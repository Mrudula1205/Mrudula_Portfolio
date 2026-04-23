import type { Metadata } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mrudula Rahate | AI Engineer Portfolio",
  description:
    "Portfolio of Mrudula Rahate, AI Engineer. Explore GenAI projects, work experience, education, certifications, and contact details.",
  keywords: ["AI Engineer", "Machine Learning", "LLM", "Portfolio", "Next.js"],
  openGraph: {
    title: "Mrudula Rahate | AI Engineer Portfolio",
    description: "Production-ready GenAI systems, RAG workflows, and applied AI engineering impact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
