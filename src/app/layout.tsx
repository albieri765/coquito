import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coquito — Fuerza Arequipeña",
  description: "Jorge Muñoz V. — Alcalde de Hunter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600&family=Fraunces:ital,wght@0,400;0,600;0,700;1,400;1,500&family=Playfair+Display:ital,wght@1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}