import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { store } from "@/lib/data/store";
import FoodDetailClient from "./FoodDetailClient";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

interface FoodDetailsPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: FoodDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const food = await store.getFoodById(id);

  if (!food) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const slug = encodeURIComponent(food.slug || food.id);
  const canonicalPath = `/foods/${slug}`;
  const description = food.description.slice(0, 160);
  const imageUrl = food.image_url.startsWith("http")
    ? food.image_url
    : absoluteUrl(food.image_url);

  return {
    title: food.name,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `${SITE_URL}${canonicalPath}`,
      siteName: SITE_NAME,
      title: `${food.name} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: imageUrl,
          alt: `${food.name} — homemade on ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${food.name} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function FoodDetailsPage({ params }: FoodDetailsPageProps) {
  const { id } = await params;
  const food = await store.getFoodById(id);

  if (!food) {
    notFound();
  }

  const [reviews, relatedFoods] = await Promise.all([
    store.getReviews(food.id),
    store.getFoodsByCategory(food.category_id || ""),
  ]);

  const canonicalUrl = `${SITE_URL}/foods/${encodeURIComponent(food.slug || food.id)}`;
  const imageUrl = food.image_url.startsWith("http")
    ? food.image_url
    : absoluteUrl(food.image_url);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: food.name,
    description: food.description,
    image: [imageUrl],
    sku: food.id,
    brand: {
      "@type": "Brand",
      name: food.seller?.kitchen_name || SITE_NAME,
    },
    offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: "INR",
      price: food.price.toFixed(2),
      availability: food.is_available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: food.seller?.kitchen_name || SITE_NAME,
      },
    },
    ...(food.total_reviews > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: food.rating.toFixed(1),
            reviewCount: food.total_reviews,
          },
        }
      : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Homemade Pantry", item: `${SITE_URL}/foods` },
      ...(food.category
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: food.category.name,
              item: `${SITE_URL}/categories/${encodeURIComponent(food.category.slug || food.category.id)}`,
            },
            { "@type": "ListItem", position: 4, name: food.name, item: canonicalUrl },
          ]
        : [{ "@type": "ListItem", position: 3, name: food.name, item: canonicalUrl }]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FoodDetailClient
        food={food}
        initialReviews={reviews}
        relatedFoods={relatedFoods.filter((f) => f.id !== food.id).slice(0, 4)}
      />
    </>
  );
}
