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
  title: "ARROGA ERNEST EYAMBE — Creative Technologist",
  description:
    "Portfolio of ARROGA ERNEST EYAMBE — Creative Technologist, Software Engineer, Digital Creator & Entrepreneur based in Yaoundé, Cameroon.",
  keywords: [
    "ARROGA ERNEST EYAMBE",
    "portfolio",
    "software engineer",
    "creative technologist",
    "Cameroon",
    "Walkers Agency",
  ],
  openGraph: {
    title: "ARROGA ERNEST EYAMBE — Creative Technologist",
    description:
      "Portfolio of ARROGA ERNEST EYAMBE — Creative Technologist, Software Engineer & Entrepreneur",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-[#030712] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
