import type { MetadataRoute } from "next";

const BASE_URL = "https://home-plate-zeta.vercel.app";

const DISALLOWED_PATHS = [
  "/admin",
  "/admin/",
  "/api/",
  "/login",
  "/register",
  "/customer/",
  "/forgot-password",
  "/reset-password",
  "/profile",
  "/orders",
  "/orders/",
  "/order-success",
  "/cart",
  "/checkout",
  "/wishlist",
  "/seller/login",
  "/seller/dashboard",
  "/seller/foods",
  "/seller/orders",
  "/seller/earnings",
  "/seller/application-status",
  "/seller/verification",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
