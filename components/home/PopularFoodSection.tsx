import React from "react";
import Link from "next/link";
import { Food } from "@/lib/supabase/types";
import { FoodCard } from "../food/FoodCard";
import { ArrowRight, Sparkles } from "lucide-react";

interface PopularFoodSectionProps {
  foods: Food[];
}

export const PopularFoodSection: React.FC<PopularFoodSectionProps> = ({ foods }) => {
  return (
    <section className="py-16 bg-[#FFE5B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-poppins font-semibold uppercase tracking-[0.16em] text-[#5D4B32] bg-[#FFF8EC] border border-[#E4C99D] px-3.5 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#95815A]" />
              <span>Most Loved Homemade Pantry</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621] mt-2.5">
              Popular Homemade Delicacies
            </h2>
            <p className="text-sm font-lato text-[#5D4B32]/85 mt-1 max-w-xl">
              Freshly prepared in small batches by verified homemakers. Every jar, box, and pouch brings authentic kitchen warmth to your home.
            </p>
          </div>
          <Link
            href="/foods"
            className="text-xs font-poppins font-semibold text-[#5D4B32] hover:text-[#453621] flex items-center gap-1.5 group transition"
          >
            <span>Browse Full Menu</span>
            <ArrowRight className="w-4 h-4 text-[#95815A] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {foods.slice(0, 8).map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </section>
  );
};
