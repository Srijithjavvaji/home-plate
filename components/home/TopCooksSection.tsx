import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Seller } from "@/lib/supabase/types";
import { Star, ShieldCheck, MapPin, ChefHat } from "lucide-react";

interface TopCooksSectionProps {
  sellers: Seller[];
}

export const TopCooksSection: React.FC<TopCooksSectionProps> = ({ sellers }) => {
  return (
    <section id="top-cooks" className="py-16 bg-[#FFE5B8] border-b border-[#E4C99D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.16em] text-[#5D4B32] bg-[#FFF8EC] border border-[#E4C99D] px-3.5 py-1 rounded-full">
            Trusted Home Kitchens
          </span>
          <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621] mt-2.5">
            Meet Our Top Home Cooks
          </h2>
          <p className="text-sm font-lato text-[#5D4B32]/85 mt-2 leading-relaxed">
            Every kitchen on HomePlate undergoes our 5-point hygiene inspection, FSSAI verification, and tasting review before serving the community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {sellers.map((seller) => (
            <div
              key={seller.id}
              className="group flex flex-col bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] overflow-hidden shadow-subtle hover:shadow-card hover:border-[#95815A] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Banner */}
              <div className="relative h-40 w-full bg-[#F7D9A8]">
                <Image
                  src={seller.banner_url || "/images/foods/kandi-podi.jpg"}
                  alt={seller.kitchen_name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#352A1B]/55 via-transparent to-transparent" />

                <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#FFF8EC]/95 px-2.5 py-1 rounded-full text-xs font-poppins font-semibold text-[#453621] shadow-subtle border border-[#E4C99D]">
                  <Star className="w-3.5 h-3.5 fill-[#B89760] text-[#B89760]" />
                  <span>{seller.rating.toFixed(1)}</span>
                  <span className="text-[#7D6A4E] font-normal">({seller.total_ratings})</span>
                </div>
              </div>

              {/* Cook Info */}
              <div className="p-6 relative flex flex-col flex-1">
                <div className="relative -mt-14 mb-3 w-16 h-16 rounded-2xl overflow-hidden border-4 border-[#FFF8EC] shadow-card bg-[#FFE5B8]">
                  <Image
                    src={seller.logo_url || "/images/homeplate-logo.png"}
                    alt={seller.kitchen_name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  <h3 className="text-lg font-playfair font-bold text-[#453621] group-hover:text-[#95815A] transition">
                    {seller.kitchen_name}
                  </h3>
                  {seller.is_verified && (
                    <span title="FSSAI Verified Cook">
                      <ShieldCheck className="w-4 h-4 text-[#5C6E4D] shrink-0" />
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 text-xs text-[#7D6A4E] mt-1 mb-3 font-lato">
                  <MapPin className="w-3.5 h-3.5 text-[#95815A] shrink-0" />
                  <span className="line-clamp-1">{seller.address}, {seller.city}</span>
                </div>

                <p className="text-xs font-lato text-[#5D4B32]/85 line-clamp-2 leading-relaxed mb-6">
                  {seller.description}
                </p>

                <div className="mt-auto pt-4 border-t border-[#E4C99D] flex items-center justify-between">
                  <span className="text-xs text-[#95815A] font-poppins font-semibold flex items-center gap-1">
                    <ChefHat className="w-3.5 h-3.5" />
                    <span>Homemade Specialty</span>
                  </span>
                  <Link
                    href={`/seller/${seller.id}`}
                    className="px-4 py-2 rounded-xl text-xs font-poppins font-semibold bg-[#F7D9A8] hover:bg-[#95815A] text-[#5D4B32] hover:text-[#FFF8EC] transition-all border border-[#E4C99D] hover:border-[#95815A]"
                  >
                    View Menu
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
