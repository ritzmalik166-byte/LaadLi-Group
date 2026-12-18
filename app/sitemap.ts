import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about/", "/projects/", ...projects.map((p) => `/projects/${p.slug}/`), "/life-at-laadli/", "/vrindavan/", "/news-media/", "/leadership/", "/investors/", "/careers/", "/contact/", "/privacy-policy/", "/terms-of-use/", "/disclaimer/", "/credits/"];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.startsWith("/projects") ? 0.9 : 0.6 }));
}
