import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";
import LocomotiveProvider from "@/providers/locomotiveProvider";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});
const roboto = Roboto({
  variable: "--font-brand",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Revana",
  description: "Animated interface",
  icons:{
    icon: "/logo.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable} h-full antialiased`}>
      <body className="font-body min-h-full flex flex-col">
        <LocomotiveProvider>
          <Navbar/>
          {children}
        </LocomotiveProvider>
      </body>
    </html>
  );
}
