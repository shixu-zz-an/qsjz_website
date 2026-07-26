import type { MetadataRoute } from "next";
import { industries, solutions } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qingsong-enterprise-ai.shixuan-lzq.chatgpt.site";
  const fixed = ["", "solutions", "industries", "platform", "services", "cases", "insights", "insights/first-ai-pilot", "insights/demo-to-production", "insights/agents-vs-automation", "about", "contact", "privacy", "cookies", "terms"];
  const paths = [...fixed, ...Object.keys(solutions).map(x => `solutions/${x}`), ...Object.keys(industries).map(x => `industries/${x}`)];
  return ["zh", "en"].flatMap(locale => paths.map(path => ({ url: `${base}/${locale}${path ? `/${path}` : ""}`, lastModified: new Date("2026-07-26"), changeFrequency: path.startsWith("insights") ? "monthly" as const : "weekly" as const, priority: path ? .7 : 1 })));
}
