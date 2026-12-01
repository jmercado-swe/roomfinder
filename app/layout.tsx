import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Site-wide metadata. Pages can set their own title, and the template adds " | RoomFinder".
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: {
    default: "RoomFinder | Affordable Rooms for Rent",
    template: "%s | RoomFinder",
  },
  description:
    "Find an affordable room that fits your budget, or post your room for rent. Built for students and young workers.",
  openGraph: {
    type: "website",
    siteName: "RoomFinder",
    title: "RoomFinder | Affordable Rooms for Rent",
    description: "Find an affordable room that fits your budget, or post your room for rent.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RoomFinder | Affordable Rooms for Rent",
    description: "Find an affordable room that fits your budget, or post your room for rent.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
