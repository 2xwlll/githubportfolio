import type { MetadataRoute } from "next";
import { researchTopics } from "@/lib/research";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/research", "/research/agn/gallery", "/publications", "/projects", "/cv", "/outreach", "/contact", "/athletics", "/hobbies", "/attitude", "/observatory", "/observatory/ascii", "/observatory/cones", "/observatory/cones/angles", "/observatory/voyager", ...researchTopics.map(topic => `/research/${topic.slug}`)];
  return routes.map(route => ({ url: `${siteOrigin}${route}`, priority: route === "" ? 1 : route.startsWith("/research") ? .8 : .5 }));
}
