import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { store } from "@/lib/data/store";
import { FoodCard } from "@/components/food/FoodCard";
import { ArrowLeft } from "lucide-react";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { id } = await params;
  const category = await store.getCategoryById(id);

  if (!category) {
    return {
      title: "Category Not Found",
      robots: { index: false, follow: false },
    };
  }

  const slug = encodeURIComponent(category.slug || category.id);
  const canonicalPath = `/categories/${slug}`;
  const description = category.description.slice(0, 160);
  const imageUrl = category.image_url.startsWith("http")
    ? category.image_url
    : absoluteUrl(category.image_url);

  return {
    title: `${category.name} — Homemade in Hyderabad`,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `${SITE_URL}${canonicalPath}`,
      siteName: SITE_NAME,
      title: `${category.name} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: imageUrl,
          alt: `${category.name} — authentic homemade collection on ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { id } = await params;
  const category = await store.getCategoryById(id);

  if (!category) {
    notFound();
  }

  const foods = await store.getFoodsByCategory(category.id);
  const canonicalUrl = `${SITE_URL}/categories/${encodeURIComponent(category.slug || category.id)}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Homemade Pantry", item: `${SITE_URL}/foods` },
      { "@type": "ListItem", position: 3, name: category.name, item: canonicalUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/foods"
          className="inline-flex items-center gap-1.5 text-xs font-poppins font-semibold text-[#5D4B32] hover:text-[#453621] transition mb-6"
        >
          <ArrowLeft className="w-4 h-4 text-[#95815A]" />
          <span>All Categories</span>
        </Link>

        <div className="relative rounded-3xl overflow-hidden mb-10 h-56 sm:h-72 bg-[#453621] text-[#FFF8EC] shadow-elevated border border-[#E4C99D]">
          <Image
            src={category.image_url}
            alt={`${category.name} — homemade collection on HomePlate`}
            fill
            sizes="100vw"
            priority
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#352A1B]/90 via-[#352A1B]/50 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 max-w-2xl">
            <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.14em] bg-[#95815A] text-[#FFF8EC] px-3 py-1 rounded-full">
              HomePlate Category
            </span>
            <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-[#FFF8EC] mt-2">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm font-lato text-[#FFE5B8]/90 mt-1 max-w-xl leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-playfair font-bold text-[#453621]">
            Available Homemade Items ({foods.length})
          </h2>
          <Link
            href="/foods"
            className="text-xs font-poppins text-[#95815A] font-semibold hover:text-[#453621] hover:underline"
          >
            Explore all categories &rarr;
          </Link>
        </div>

        {foods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {foods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFF8EC] rounded-3xl p-12 text-center border border-[#E4C99D] max-w-md mx-auto shadow-subtle">
            <p className="text-base font-playfair font-bold text-[#453621]">
              No homemade items in this category yet.
            </p>
            <p className="text-xs font-lato text-[#7D6A4E] mt-1">
              Our homemakers are preparing fresh recipes for this collection soon.
            </p>
            <Link
              href="/foods"
              className="mt-4 inline-block px-5 py-2.5 rounded-xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] text-xs font-poppins font-semibold"
            >
              Explore Other Categories
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
