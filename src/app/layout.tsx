import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oremi - L'assurance sans paperasse. 100% digital",
  description:
    "Oremi est une application d'assurance 100% digitale qui simplifie la souscription, la gestion des sinistres et le suivi des échéances.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${inter.variable} ${roboto.variable} antialiased sm:hidden`}
      >
        {children}
      </body>
    </html>
  );
}
