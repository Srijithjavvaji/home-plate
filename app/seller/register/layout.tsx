import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const title = "Sell Homemade Food — Register Your Home Kitchen";
const description =
  "Join HomePlate as a verified homemaker or home cook in Hyderabad. Share your traditional snacks, pickles, podis, and sweets with local families and earn with pride.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/seller/register",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/seller/register`,
    siteName: SITE_NAME,
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [
      {
        url: "/images/foods/kandi-podi.jpg",
        width: 1200,
        height: 896,
        alt: "Sell authentic homemade snacks, podis, and pickles on HomePlate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/images/foods/kandi-podi.jpg"],
  },
};

export default function SellerRegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
