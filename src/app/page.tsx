import type { Metadata } from "next";
import Contacto from "@/components/Contacto";
import Portada from "@/components/Portada";
import Proyectos from "@/components/Proyectos";
import SobreMi from "@/components/SobreMi";
import { urlSitio } from "@/data/sitio";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Le explica a Google quién eres y cuáles son tus perfiles
const persona = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Diego Zapata Tirapegui",
  jobTitle: "Desarrollador full stack",
  url: urlSitio,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Temuco",
    addressCountry: "CL",
  },
  sameAs: [
    "https://github.com/DiegoZapataT",
    "https://www.linkedin.com/in/diego-zapata-tirapegui/",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(persona) }}
      />
      <main>
        <Portada />
        <Proyectos />
        <SobreMi />
      </main>
      <Contacto />
    </>
  );
}