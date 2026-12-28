import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const title = "Homemade Indian Snacks, Pickles, Podis & Sweets";
const description =
  "Browse authentic homemade murukku, chekkalu, millet mixture, pure ghee laddus, sun-cured Andhra pickles, and stone-ground podis crafted by verified home cooks in Hyderabad.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/foods",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/foods`,
    siteName: SITE_NAME,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [
      {
        url: "/images/foods/chekodilu-murukulu.jpg",
        width: 1200,
        height: 896,
        alt: "Crispy homemade murukku and chekodilu snacks on HomePlate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/images/foods/chekodilu-murukulu.jpg"],
  },
};

export default function FoodsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
