import type { MetadataRoute } from "next";
import { proyectos } from "@/data/proyectos";
import { urlSitio } from "@/data/sitio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: urlSitio },
    ...proyectos.map((proyecto) => ({
      url: `${urlSitio}/proyectos/${proyecto.slug}`,
    })),
  ];
}