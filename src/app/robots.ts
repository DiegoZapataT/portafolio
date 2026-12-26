import type { MetadataRoute } from "next";
import { urlSitio } from "@/data/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${urlSitio}/sitemap.xml`,
  };
}