import { Suspense } from "react";
import { Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { FitLogProvider } from "./context/FitLogContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});



export const metadata = {
  title: "FitLog — Workout Library",
  description:
    "Dark, no-nonsense gym companion: pick a lift, lock it into today's plan, and watch the week's work add up.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0d0e11] text-white">
        <FitLogProvider>
          <Suspense fallback={<div className="h-16 w-full bg-[#111111] border-b border-white/10" />}>
            <Navbar />
          </Suspense>
          {children}
          <Footer />
        </FitLogProvider>
      </body>
    </html>
  );
}
