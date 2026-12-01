import type { Metadata } from "next";
import { Caveat, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Masthead from "@/components/layout/Masthead";
import Navbar from "@/components/layout/Navbar";
import NewsTicker from "@/components/layout/NewsTicker";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Lily Files | Life, Lately.",
  description:
    "A personal collection of stories, projects, opinions, and everything in between. XOXO, Lily.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
  className={`${playfair.variable} ${dmSans.variable}
    ${caveat.variable} antialiased flex min-h-screen flex-col`}
>
  <Masthead />
  <Navbar />
  <NewsTicker />

  <main className="flex-1">
    {children}
  </main>

  <Footer />
</body>
    </html>
  );
}
