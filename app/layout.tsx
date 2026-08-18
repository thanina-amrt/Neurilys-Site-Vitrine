import type { Metadata } from "next";
import { Sora, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Neurilys, le diagnostic vestibulaire assisté par l'IA",
  description:
    "Neurilys conçoit des dispositifs médicaux de vidéonystagmoscopie augmentés par l'intelligence artificielle, pour aider les professionnels de santé à diagnostiquer plus vite les vertiges et troubles de l'équilibre.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${sora.variable} ${manrope.variable} ${plexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
