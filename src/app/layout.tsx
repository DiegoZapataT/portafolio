import type { Metadata } from "next";
import { Big_Shoulders, Manrope } from "next/font/google";
import { urlSitio } from "@/data/sitio";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: "Diego Zapata Tirapegui | Desarrollador full stack",
  description:
    "Portafolio de Diego Zapata Tirapegui, desarrollador full stack en Temuco, Chile. React, Vue, Next.js, PHP, Laravel y Magento.",
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Diego Zapata Tirapegui",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html  lang="es"  data-scroll-behavior="smooth"  className={`${manrope.variable} ${bigShoulders.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}