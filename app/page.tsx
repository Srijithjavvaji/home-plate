import type { Metadata } from "next";
import { store } from "@/lib/data/store";
import { HomeRootClient } from "@/components/home/HomeRootClient";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 896,
        alt: "HomePlate — Authentic homemade Indian snacks, pickles, podis, and sweets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function HomePage() {
  const [foods, categories, sellers] = await Promise.all([
    store.getFoods(),
    store.getCategories(),
    store.getSellers(),
  ]);

  return (
    <HomeRootClient
      foods={foods}
      categories={categories}
      sellers={sellers}
    />
  );
}
