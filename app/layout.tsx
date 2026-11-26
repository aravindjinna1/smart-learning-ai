import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Learnexa — Smart Learning AI",
  description: "AI-powered learning platform with curated courses, career guidance, and resume analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" >
      <body 
        className={`${geistSans.variable}  ${geistMono.variable} antialiased`}
      >
        <CustomCursor />

        

        <div className="overflow-hidden  ">
         <Navbar />
        {children}

        </div>
       
      </body>
    </html>
  );
}
