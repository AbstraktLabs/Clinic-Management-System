import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Motion from "./components/Motion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chitwan Dental Home — the dentist in Bharatpur you'll tell your family about",
  description:
    "A judgement-free dental clinic in Bharatpur, Chitwan. Check-ups, whitening, emergency care, implants and orthodontics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`} suppressHydrationWarning={true}>
        <Navbar /> {children} <Footer />
        <Motion />
      </body>
    </html>
  );
}
