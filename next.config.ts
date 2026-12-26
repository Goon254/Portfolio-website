import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  /** Addresses from the earlier portfolio keep working. */
  async redirects() {
    const moved: [string, string][] = [
      ["/index.html", "/"],
      ["/about.html", "/about"],
      ["/skills.html", "/about"],
      ["/contact.html", "/contact"],
      ["/projects.html", "/work"],
      ["/projects/diaspora-link.html", "/work/diaspora-link"],
      ["/projects/east-african-bites.html", "/work/east-african-bites"],
      ["/projects/ministry-website.html", "/work/ministry-website"],
      ["/projects/daytrader.html", "/work/tripwire"],
      ["/projects/thletiq.html", "/work/thletiq"],
      ["/projects/smart-rc-vehicle.html", "/work"],
      ["/projects/ai-fruit-classifier.html", "/work"],
    ];
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default config;
