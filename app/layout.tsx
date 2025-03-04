import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import SocialMedia from "@/components/SocialMedia";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Home::OIC Hub is the best IT/information technology and programming/coding training company/school in Osogbo, Osun State, Nigeria| web design, mobile app, ICT training, IT company, information technology, coding training school, computer programming school, web development, data science, website design, Artificial intelligence (AI), best coding school",
  description:
    "OIC Hub is the best IT/information technology and programming/coding training company/school in Osogbo, Osun State, Nigeria| web design, mobile app, ICT training, IT company, information technology, coding training school, computer programming school, web development, data science, website design, Artificial intelligence (AI), best coding school",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  robots: "index, follow",
  keywords:
    "OIC Hub is the best IT/information technology and programming/coding training company, school in Osogbo, Osun State, Nigeria| web design, mobile app, ICT training, IT company, information technology, coding training school, computer programming school, web development, data science, website design, Artificial intelligence (AI), best coding school",
  openGraph: {
    title:
      "Home::OIC Hub is the best IT/information technology and programming/coding training company/school in Osogbo, Osun State, Nigeria| web design, mobile app, ICT training, IT company, information technology, coding training school, computer programming school, web development, data science, website design, Artificial intelligence (AI), best coding school",
    description:
      "OIC Hub is the best IT/information technology and programming/coding training company/school in Osogbo, Osun State, Nigeria|web design, mobile app, ICT training, IT company, information technology, coding training school, computer programming school, web development, data science, website design, Artificial intelligence (AI), best coding school",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "OIC Hub is the best IT/information technology and programming/coding training company/school in Osogbo",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <div className="absolute z-10">
          <SocialMedia />
        </div>
        <Footer />
      </body>
    </html>
  );
}
