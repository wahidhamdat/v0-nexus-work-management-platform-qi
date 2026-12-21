import type { MetadataRoute } from "next"

/** One page, one URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://monakes.com/",
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}
