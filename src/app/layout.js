import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "StayNest — Find Your Perfect Stay",
  description:
    "Discover verified PGs, hostels & rental rooms near colleges and workplaces. Smart AI-powered room discovery platform for students and working professionals.",
  keywords: [
    "PG",
    "hostel",
    "rental rooms",
    "student accommodation",
    "co-living",
    "StayNest",
    "paying guest",
    "room finder",
  ],
  openGraph: {
    title: "StayNest — Find Your Perfect Stay",
    description:
      "Discover verified PGs, hostels & rental rooms near colleges and workplaces.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
