import type { MetadataRoute } from "next";
import { store } from "@/lib/data/store";

const BASE_URL = "https://home-plate-zeta.vercel.app";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/foods`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/seller/register`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const dynamicRoutes: MetadataRoute.Sitemap = [];

  try {
    const [categories, foods, sellers] = await Promise.all([
      store.getCategories(),
      store.getFoods(),
      store.getSellers(),
    ]);

    for (const category of categories) {
      if (!category.is_active) continue;
      const slugOrId = encodeURIComponent(category.slug || category.id);
      dynamicRoutes.push({
        url: `${BASE_URL}/categories/${slugOrId}`,
        lastModified: category.created_at ? new Date(category.created_at) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const food of foods) {
      if (!food.is_available) continue;
      const slugOrId = encodeURIComponent(food.slug || food.id);
      const lastMod = food.updated_at || food.created_at;
      dynamicRoutes.push({
        url: `${BASE_URL}/foods/${slugOrId}`,
        lastModified: lastMod ? new Date(lastMod) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const seller of sellers) {
      if (seller.status !== "approved") continue;
      const sellerId = encodeURIComponent(seller.id);
      const lastMod = seller.updated_at || seller.created_at;
      dynamicRoutes.push({
        url: `${BASE_URL}/seller/${sellerId}`,
        lastModified: lastMod ? new Date(lastMod) : now,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  } catch (error) {
    console.error("Error building dynamic sitemap routes:", error);
  }

  return [...staticRoutes, ...dynamicRoutes];
}
