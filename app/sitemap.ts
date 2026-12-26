import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";
import { projects } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "", "/inspect", "/sample-report", "/pricing", "/services", "/services/websites", "/services/growth", "/services/outreach",
    "/services/booking", "/for/safari-companies", "/for/restaurants", "/work", "/about", "/blog", "/contact", "/terms",
    "/privacy", "/refunds", "/email-policy",
  ];
  return [
    ...pages.map((path) => ({ url: siteUrl() + path })),
    ...projects.map((p) => ({ url: `${siteUrl()}/work/${p.slug}` })),
    ...posts.map((p) => ({ url: `${siteUrl()}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
