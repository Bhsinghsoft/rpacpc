// app/layout.tsx (Server Component)
import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/styles/style.css";
import LayoutWrapper from "./LayoutWrapper";
import { ToastContainer } from "react-toastify";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "RPACPC",
  description: "API Products ",
   icons: {
    icon: "/images/favicon.ico", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     
      <body className={`antialiased`}>
        <LayoutWrapper>
          <ToastContainer  toastClassName="custom-toast" />
        {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}