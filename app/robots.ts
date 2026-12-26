import type { MetadataRoute } from "next";
import { isLaunched, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!isLaunched()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/welcome"] }, sitemap: `${siteUrl()}/sitemap.xml` };
}
