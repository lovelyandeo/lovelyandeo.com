import type { MetadataRoute } from "next"

const BASE = "https://www.lovelyandeo.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/tools`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/tools/cash-comet`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/tools/sky-calendar`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/shop`, changeFrequency: "monthly", priority: 0.6 },
  ]
}
