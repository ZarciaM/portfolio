import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import TerminalRain from "@/components/TerminalRain";
import "./globals.css";

const geist = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist" // Permet une intégration propre
});

export const metadata: Metadata = {
  title: {
    default: "Zarcia Maevason — Portfolio",
    template: "%s | Zarcia Maevason",
  },
  description: "Developer portfolio with a passion for creating elegant solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Injection de la variable de police sur le tag HTML */}
      <body className={`${geist.variable} font-sans bg-cafe-body text-cafe-creme antialiased`}>
        <TerminalRain />

        <Navbar />

        <main className="min-h-[calc(100vh-5rem)] pt-20">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
