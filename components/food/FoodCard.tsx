"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Heart, Plus, Minus, Scale } from "lucide-react";
import { Food } from "@/lib/supabase/types";
import { VegBadge } from "./VegBadge";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/context/CartContext";
import { useWishlist } from "@/lib/context/WishlistContext";
import { useToast } from "@/lib/context/ToastContext";

interface FoodCardProps {
  food: Food;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food }) => {
  const { items, addItem, updateQuantity } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { success } = useToast();

  const cartItem = items.find((item) => item.food.id === food.id);
  const isWishlisted = isInWishlist(food.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(food, 1);
    success("Added to cart", `${food.name} was added to your order.`);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    updateQuantity(food.id, 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    updateQuantity(food.id, -1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(food);
    success(
      isWishlisted ? "Removed from Wishlist" : "Saved to Wishlist",
      food.name
    );
  };

  return (
    <div className="group relative flex flex-col bg-[#FFF8EC] rounded-2xl border border-[#E4C99D] shadow-subtle hover:shadow-card hover:border-[#CBB28A] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Food Image Container */}
      <Link href={`/foods/${food.slug || food.id}`} className="relative h-48 w-full overflow-hidden bg-[#F7D9A8]">
        <Image
          src={food.image_url}
          alt={food.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#352A1B]/55 via-transparent to-transparent opacity-80" />

        {/* Badges top overlay */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <VegBadge isVeg={food.is_veg} className="shadow-subtle" />
          {food.net_weight && (
            <span className="bg-[#FFF8EC]/95 text-[#5D4B32] text-[10px] font-poppins font-semibold px-2 py-0.5 rounded-full shadow-subtle flex items-center gap-1 border border-[#E4C99D]">
              <Scale className="w-2.5 h-2.5 text-[#95815A]" />
              <span>{food.net_weight}</span>
            </span>
          )}
          {food.is_featured && (
            <span className="bg-[#95815A]/95 text-[#FFF8EC] text-[10px] font-poppins font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Signature
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label="Save to wishlist"
          className="absolute top-3 right-3 p-2 rounded-full bg-[#FFF8EC]/95 text-[#5D4B32] hover:text-[#9E5A3E] hover:bg-[#FFF8EC] transition-all shadow-subtle border border-[#E4C99D]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? "fill-[#9E5A3E] text-[#9E5A3E]" : ""
            }`}
          />
        </button>

        {/* Rating & Prep Time bottom overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#FFF8EC] text-xs">
          <div className="flex items-center gap-1 bg-[#352A1B]/65 px-2.5 py-0.5 rounded-full backdrop-blur-xs font-poppins font-semibold">
            <Star className="w-3.5 h-3.5 fill-[#FFE5B8] text-[#FFE5B8]" />
            <span>{food.rating.toFixed(1)}</span>
            <span className="text-[#F7D9A8]/80 text-[10px]">({food.total_reviews})</span>
          </div>

          <div className="flex items-center gap-1 bg-[#352A1B]/65 px-2.5 py-0.5 rounded-full backdrop-blur-xs font-lato">
            <Clock className="w-3 h-3 text-[#FFE5B8]" />
            <span>{food.prep_time_minutes} mins</span>
          </div>
        </div>
      </Link>

      {/* Food Details */}
      <div className="flex flex-col flex-1 p-4">
        {food.seller && (
          <Link
            href={`/seller/${food.seller.id}`}
            className="text-[11px] font-poppins font-medium text-[#95815A] hover:text-[#5D4B32] transition line-clamp-1 mb-1"
          >
            By {food.seller.kitchen_name}
          </Link>
        )}

        <Link href={`/foods/${food.slug || food.id}`} className="group-hover:text-[#95815A] transition">
          <h3 className="font-poppins font-semibold text-[#453621] text-sm sm:text-base line-clamp-1 leading-snug product-name">
            {food.name}
          </h3>
        </Link>

        <p className="text-xs font-lato text-[#7D6A4E] line-clamp-2 mt-1 mb-3 leading-relaxed">
          {food.description}
        </p>

        <div className="mt-auto pt-3 border-t border-[#E4C99D] flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-poppins font-bold text-[#453621] product-price">
                {formatPrice(food.price)}
              </span>
              {food.original_price && food.original_price > food.price && (
                <span className="text-xs text-[#B8A582] line-through font-lato">
                  {formatPrice(food.original_price)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#7D6A4E] font-lato line-clamp-1">{food.serving_info}</p>
          </div>

          <div className="shrink-0">
            {!cartItem ? (
              <button
                onClick={handleAddToCart}
                disabled={!food.is_available}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] rounded-xl text-xs font-poppins font-semibold transition-all duration-200 shadow-subtle active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{food.is_available ? "ADD" : "Sold Out"}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-[#5D4B32] text-[#FFF8EC] rounded-xl px-2 py-1 shadow-subtle">
                <button
                  onClick={handleDecrement}
                  aria-label="Decrease quantity"
                  className="p-0.5 hover:bg-[#453621] rounded transition"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-poppins font-bold min-w-4 text-center">
                  {cartItem.quantity}
                </span>
                <button
                  onClick={handleIncrement}
                  aria-label="Increase quantity"
                  className="p-0.5 hover:bg-[#453621] rounded transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
