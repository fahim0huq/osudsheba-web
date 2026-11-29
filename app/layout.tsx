import type { Metadata, Viewport } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const hind = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-hind",
});

export const viewport: Viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "OsudSheba · ওষুধসেবা — Medicine reminders for your family",
  description: "One alarm at every meal time for all your medicines, in Bangla or English. Family members can follow doses and send a reminder. ৳2/day on Robi and Airtel.",
  keywords: [
    "OsudSheba",
    "ওষুধসেবা",
    "Medicine reminder Bangladesh",
    "Bangla voice medication reminder",
    "Prescription scan Bangladesh",
    "Robi Airtel medication app",
    "Family medicine reminders Bangladesh"
  ],
  authors: [{ name: "OsudSheba Healthcare" }],
  creator: "OsudSheba",
  publisher: "OsudSheba",
  icons: {
    icon: "/favicon.png",
    apple: "/app_icon.png",
  },
  openGraph: {
    title: "OsudSheba - Never Miss Your Medicine Again",
    description: "One alarm at every meal time for all your medicines, in Bangla or English. ৳2/day on Robi and Airtel.",
    url: "https://www.osudsheba.com",
    siteName: "OsudSheba",
    locale: "bn_BD",
    type: "website",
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
    <html lang="en" className={`${inter.variable} ${hind.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-canvas text-ink font-sans antialiased">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
