"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "@/lib/context/WishlistContext";
import { FoodCard } from "@/components/food/FoodCard";
import { Heart, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#9E5A3E] fill-[#9E5A3E]" />
            <h1 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621]">
              Saved Homemade Treasures
            </h1>
          </div>
          <p className="text-xs font-lato text-[#7D6A4E] mt-1">
            Your curated collection of favorite homemade snacks, sweets, pickles, and podis
          </p>
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFF8EC] rounded-3xl p-12 text-center border border-[#E4C99D] max-w-md mx-auto shadow-card">
            <div className="w-16 h-16 rounded-full bg-[#F7D9A8] text-[#95815A] flex items-center justify-center mx-auto mb-4 border border-[#E4C99D]">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-playfair font-bold text-[#453621]">
              Your wishlist is empty
            </h3>
            <p className="text-xs font-lato text-[#7D6A4E] mt-1.5 max-w-xs mx-auto leading-relaxed">
              Explore HomePlate&apos;s authentic snacks and tap the heart icon to save favorites for later.
            </p>
            <Link
              href="/foods"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-medium text-xs transition shadow-warm"
            >
              <span>Explore Pantry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
