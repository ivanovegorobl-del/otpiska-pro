import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const domain = "otpiska-pro.layero.app";
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${domain}/sitemap.xml`,
  };
}
