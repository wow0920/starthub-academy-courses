import { MetadataRoute } from "next";
import { getAllCourseSlugs } from "@/lib/data/courses";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courseSlugs = await getAllCourseSlugs();
  const baseUrl = "https://starthub.academy";

  const courseUrls = courseSlugs.map((slug) => ({
    url: `${baseUrl}/courses/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...courseUrls,
  ];
}
