import type { Metadata } from "next";

export const SITE_URL = "https://home-plate-zeta.vercel.app";
export const SITE_NAME = "HomePlate";
export const SITE_ALTERNATE_NAME = "Home Plate";
export const DEFAULT_OG_IMAGE = "/images/foods/avakaya-pickle.jpg";

export const DEFAULT_TITLE = "HomePlate – Order Homemade Food Online from Local Home Chefs";
export const DEFAULT_DESCRIPTION =
  "Discover delicious homemade meals, fresh food, snacks and weekend specials from independent home chefs. Explore local food and order with HomePlate.";

/**
 * Shared noindex/nofollow metadata applied ONLY to private, auth, admin,
 * transactional, and dashboard routes. Never apply to public pages.
 */
export const NOINDEX_METADATA: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
