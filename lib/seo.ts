import type { Metadata } from "next";

export const SITE_URL = "https://home-plate-zeta.vercel.app";
export const SITE_NAME = "HomePlate";
export const DEFAULT_OG_IMAGE = "/images/foods/avakaya-pickle.jpg";

export const DEFAULT_TITLE = "HomePlate | Homemade Indian Snacks, Pickles & Sweets";
export const DEFAULT_DESCRIPTION =
  "Order authentic homemade Indian snacks, crispy murukku and chekkalu, pure ghee laddus, sun-cured Andhra pickles, aromatic podis, and regional delicacies crafted by verified home cooks in Hyderabad.";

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
