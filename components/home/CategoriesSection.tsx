import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Category } from "@/lib/supabase/types";
import { ArrowRight } from "lucide-react";

interface CategoriesSectionProps {
  categories: Category[];
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ categories }) => {
  return (
    <section id="categories" className="py-16 bg-[#F7D9A8] border-y border-[#E4C99D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.16em] text-[#5D4B32] bg-[#FFF8EC] border border-[#E4C99D] px-3.5 py-1 rounded-full">
              Handcrafted Collections
            </span>
            <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621] mt-2.5">
              Explore Homemade Categories
            </h2>
            <p className="text-sm font-lato text-[#5D4B32]/85 mt-1 max-w-xl">
              Crispy murukku and chekkalu, pure ghee laddus, sun-cured pickles, aromatic podis, wholesome millet mixtures, and beloved regional delicacies.
            </p>
          </div>
          <Link
            href="/foods"
            className="text-xs font-poppins font-semibold text-[#5D4B32] hover:text-[#453621] flex items-center gap-1.5 group transition"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-[#95815A] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group flex flex-col items-center bg-[#FFF8EC] hover:bg-[#FEF3DF] rounded-2xl p-4 border border-[#E4C99D] hover:border-[#95815A] transition-all duration-300 shadow-subtle hover:shadow-card hover:-translate-y-1 text-center"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#E4C99D] shadow-inner mb-3 bg-[#FFE5B8] group-hover:scale-105 transition-transform duration-300">
                <Image
                  src={cat.image_url}
                  alt={cat.name}
                  fill
                  sizes="100px"
                  className="object-cover"
                />
              </div>
              <h3 className="font-poppins font-semibold text-[#453621] text-xs sm:text-sm group-hover:text-[#95815A] transition line-clamp-2 leading-snug">
                {cat.name}
              </h3>
              <p className="text-[11px] font-lato text-[#7D6A4E] line-clamp-1 mt-1">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
