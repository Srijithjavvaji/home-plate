import type { MetadataRoute } from "next";

const BASE_URL = "https://home-plate-zeta.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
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
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
