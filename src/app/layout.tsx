import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AIOverlay from "@/components/ui/AIOverlay";
import VoiceNavigator from "@/components/ai/VoiceNavigator";
import BackgroundAudio from "@/components/ui/BackgroundAudio";
import LoadingBar from "@/components/ui/LoadingBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Herbal Tea — Mountain Exclusivity",
  description:
    "A descent through altitude and rarity. Rare botanicals from the world's highest peaks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-body antialiased noise-overlay">
        <LoadingBar />
        <Navbar />
        <AIOverlay />
        <VoiceNavigator />
        <BackgroundAudio />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
