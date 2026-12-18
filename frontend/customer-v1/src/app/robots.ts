import type { MetadataRoute } from "next";

// The site has no /api routes of its own (the API is on a separate host),
// so nothing is blocked.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://somervillemobile.com.au/sitemap.xml",
  };
}
