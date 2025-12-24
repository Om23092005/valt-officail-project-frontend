import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const nasalization = localFont({
  src: "../../public/Nasalization Rg.otf",
  variable: "--font-nasalization",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VALT XI - The Future of Motion",
  description: "Electric. Autonomous. Designed for Velocity. Experience the revolutionary VALT XI hover bike - the future of personal transportation.",
  keywords: "hover bike, electric vehicle, autonomous transport, VALT XI, future mobility",
  authors: [{ name: "VALT XI" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#000000",
  openGraph: {
    title: "VALT XI - The Future of Motion",
    description: "Electric. Autonomous. Designed for Velocity.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "VALT XI - The Future of Motion",
    description: "Electric. Autonomous. Designed for Velocity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${nasalization.variable} antialiased bg-black text-white overflow-x-hidden`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
