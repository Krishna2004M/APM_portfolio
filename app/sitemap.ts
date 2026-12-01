import type { MetadataRoute } from "next"

const base = "https://krishna-apm-portfolio-olive.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/case-study", "/about"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }))
}
