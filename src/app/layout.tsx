import type { Metadata } from "next";
import { Big_Shoulders, Manrope } from "next/font/google";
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
  title: "Diego Zapata Tirapegui | Desarrollador full stack",
  description:
    "Portafolio de Diego Zapata Tirapegui, desarrollador full stack en Temuco, Chile.",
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