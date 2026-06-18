import type { Metadata } from "next";
import { Kanit, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { JsonLd } from "@/components/JsonLd";

const display = Kanit({
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const DESCRIPTION =
  "Merchandising corporativo y artículos promocionales personalizados en Lima. Elaboración de items corporativos con ideas y detalles, materiales nacionales e importados de alta calidad.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.timepublicitario.com"),
  title: {
    default: "Time Publicitario · Merchandising corporativo",
    template: "%s · Time Publicitario",
  },
  description: DESCRIPTION,
  keywords: [
    "merchandising corporativo",
    "productos promocionales",
    "branding corporativo",
    "artículos publicitarios",
    "Lima",
    "Perú",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Time Publicitario",
    title: "Time Publicitario · Merchandising corporativo",
    description: DESCRIPTION,
    url: "https://www.timepublicitario.com",
    locale: "es_PE",
    images: [
      {
        url: "/img/kit-hpe-hero.jpeg",
        width: 1200,
        height: 900,
        alt: "Kit corporativo personalizado por Time Publicitario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Time Publicitario · Merchandising corporativo",
    description: DESCRIPTION,
    images: ["/img/kit-hpe-hero.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-bg text-bone">
        <JsonLd />
        <SmoothScroll />
        <Nav />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
