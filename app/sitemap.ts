import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/work", "/about", "/testimonials", "/contact", "/quote"];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
