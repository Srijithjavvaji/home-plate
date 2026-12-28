import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { store } from "@/lib/data/store";
import { FoodCard } from "@/components/food/FoodCard";
import { Star, ShieldCheck, MapPin, Phone, ChefHat, ArrowLeft, Clock } from "lucide-react";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

interface SellerPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: SellerPageProps): Promise<Metadata> {
  const { id } = await params;
  const seller = await store.getSellerById(id);

  if (!seller) {
    return {
      title: "Home Kitchen Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/seller/${encodeURIComponent(seller.id)}`;
  const description = seller.description.slice(0, 160);
  const rawImage = seller.banner_url || "/images/foods/kandi-podi.jpg";
  const imageUrl = rawImage.startsWith("http") ? rawImage : absoluteUrl(rawImage);

  return {
    title: `${seller.kitchen_name} — ${seller.city} Home Kitchen`,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    ...(seller.status !== "approved"
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `${SITE_URL}${canonicalPath}`,
      siteName: SITE_NAME,
      title: `${seller.kitchen_name} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: imageUrl,
          alt: `${seller.kitchen_name} — verified home kitchen on ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${seller.kitchen_name} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function SellerProfilePage({ params }: SellerPageProps) {
  const { id } = await params;
  const seller = await store.getSellerById(id);

  if (!seller) {
    notFound();
  }

  const foods = await store.getFoodsBySeller(seller.id);

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/foods"
          className="inline-flex items-center gap-1.5 text-xs font-poppins font-semibold text-[#5D4B32] hover:text-[#453621] transition mb-6"
        >
          <ArrowLeft className="w-4 h-4 text-[#95815A]" />
          <span>Back to Homemade Pantry</span>
        </Link>

        <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] overflow-hidden shadow-card mb-10">
          <div className="relative h-48 sm:h-64 w-full bg-[#F7D9A8]">
            <Image
              src={seller.banner_url || "/images/foods/kandi-podi.jpg"}
              alt={`${seller.kitchen_name} homemade food banner`}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#352A1B]/65 via-transparent to-transparent" />
          </div>

          <div className="px-6 sm:px-10 pb-8 pt-4 relative">
            <div className="relative -mt-16 sm:-mt-20 mb-4 w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-4 border-[#FFF8EC] shadow-elevated bg-[#FFE5B8]">
              <Image
                src={seller.logo_url || "/images/homeplate-logo.png"}
                alt={`${seller.kitchen_name} logo`}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621]">
                    {seller.kitchen_name}
                  </h1>
                  {seller.is_verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-poppins font-semibold text-[#4C603F] bg-[#EEF2E8] px-2.5 py-0.5 rounded-full border border-[#C6D2B8]">
                      <ShieldCheck className="w-4 h-4 text-[#5C6E4D]" />
                      <span>FSSAI Certified</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#7D6A4E] mt-2 font-lato">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#95815A]" />
                    <span>{seller.address}, {seller.city}, {seller.pincode}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#95815A]" />
                    <span>{seller.phone}</span>
                  </div>
                  {seller.fssai_number && (
                    <span className="text-[11px] text-[#95815A]">
                      FSSAI Lic: <strong>{seller.fssai_number}</strong>
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm font-lato text-[#5D4B32]/90 max-w-2xl mt-3 leading-relaxed">
                  {seller.description}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="p-3.5 rounded-2xl bg-[#FFE5B8]/65 border border-[#E4C99D] text-center">
                  <div className="flex items-center justify-center gap-1 text-[#453621] font-poppins font-bold text-lg">
                    <Star className="w-5 h-5 fill-[#B89760] text-[#B89760]" />
                    <span>{seller.rating.toFixed(1)}</span>
                  </div>
                  <p className="text-[10px] text-[#7D6A4E] font-medium mt-0.5">
                    {seller.total_ratings} Reviews
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F7D9A8] border border-[#E4C99D] text-center">
                  <div className="flex items-center justify-center gap-1 text-[#453621] font-poppins font-bold text-lg">
                    <ChefHat className="w-5 h-5 text-[#95815A]" />
                    <span>{foods.length}</span>
                  </div>
                  <p className="text-[10px] text-[#7D6A4E] font-medium mt-0.5">
                    Items on Menu
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-playfair font-bold text-[#453621]">
            Homemade Pantry from {seller.kitchen_name}
          </h2>
          <p className="text-xs font-lato text-[#7D6A4E] mt-0.5">
            Prepared in small authentic batches using pure traditional ingredients.
          </p>
        </div>

        {foods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {foods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFF8EC] rounded-3xl p-12 text-center border border-[#E4C99D] max-w-md mx-auto">
            <Clock className="w-10 h-10 text-[#95815A] mx-auto mb-3" />
            <h3 className="text-base font-playfair font-bold text-[#453621]">
              Kitchen is currently restocking
            </h3>
            <p className="text-xs font-lato text-[#7D6A4E] mt-1">
              Fresh homemade snacks will be added here soon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
