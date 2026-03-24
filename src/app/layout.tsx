import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aryan Sharma | Software Engineer & AI/ML Engineer",
  description:
    "Modern portfolio showcasing AI/ML and software engineering projects, experience, and contact details.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased selection:bg-teal-500/25 selection:text-teal-50">
        {children}
      </body>
    </html>
  );
}
