import type { MetadataRoute } from "next";
import { SERVICES } from "./data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const domain = "otpiska-pro.layero.app";
  const baseUrl = `https://${domain}`;

  const serviceUrls = SERVICES.map((s) => ({
    url: `${baseUrl}/service/${s.slug}`,
    lastModified: new Date(),
    priority: 0.9,
  }));

  return [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    ...serviceUrls,
  ];
}
