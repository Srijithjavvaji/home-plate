"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Food, Review } from "@/lib/supabase/types";
import { useCart } from "@/lib/context/CartContext";
import { useWishlist } from "@/lib/context/WishlistContext";
import { useToast } from "@/lib/context/ToastContext";
import { useAuth } from "@/lib/context/AuthContext";
import { VegBadge } from "@/components/food/VegBadge";
import { FoodCard } from "@/components/food/FoodCard";
import { formatPrice } from "@/lib/utils";
import {
  Star,
  Clock,
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  Zap,
  ChefHat,
  ShieldCheck,
  MapPin,
  MessageSquare,
  Scale,
  AlertCircle,
  FileCheck,
} from "lucide-react";

interface FoodDetailClientProps {
  food: Food;
  initialReviews: Review[];
  relatedFoods: Food[];
}

export default function FoodDetailClient({
  food,
  initialReviews,
  relatedFoods,
}: FoodDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { success, error: toastError } = useToast();
  const { user } = useAuth();

  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const isWishlisted = isInWishlist(food.id);

  const handleAddToCart = () => {
    addItem(food, quantity);
    success("Added to Cart", `${quantity}x ${food.name} added to your order.`);
  };

  const handleBuyNow = () => {
    addItem(food, quantity);
    router.push("/checkout");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) {
      toastError("Comment required", "Please write a few words about this homemade item.");
      return;
    }

    setIsSubmittingReview(true);
    const newRev: Review = {
      id: `rev_${Date.now()}`,
      user_id: user?.id || "anon",
      food_id: food.id,
      rating: newRating,
      comment: newComment.trim(),
      created_at: new Date().toISOString(),
      user: {
        id: user?.id || "anon",
        email: user?.email || "customer@homeplate.app",
        full_name: user?.full_name || "HomePlate Customer",
        role: "customer",
      },
    };

    setTimeout(() => {
      setReviews((prev) => [newRev, ...prev]);
      setNewComment("");
      setIsSubmittingReview(false);
      success("Review Posted!", "Thank you for supporting this home cook.");
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-lato text-[#7D6A4E] mb-6">
          <Link href="/" className="hover:text-[#453621]">Home</Link>
          <span>/</span>
          <Link href="/foods" className="hover:text-[#453621]">Homemade Pantry</Link>
          <span>/</span>
          <span className="text-[#453621] font-semibold truncate">{food.name}</span>
        </nav>

        <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] shadow-card overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-80 sm:h-[450px] w-full rounded-2xl overflow-hidden bg-[#F7D9A8] border border-[#E4C99D] shadow-inner">
                <Image
                  src={food.image_url}
                  alt={`${food.name} — homemade delicacy on HomePlate`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <VegBadge isVeg={food.is_veg} size="md" className="shadow-subtle" />
                  <span className="bg-[#352A1B]/70 backdrop-blur-md text-[#FFF8EC] text-xs font-poppins font-medium px-3 py-1 rounded-full">
                    {food.is_veg ? "Pure Vegetarian" : "Non-Vegetarian"}
                  </span>
                </div>

                <button
                  onClick={() => toggleWishlist(food)}
                  className="absolute top-4 right-4 p-3 rounded-full bg-[#FFF8EC]/95 text-[#5D4B32] hover:text-[#9E5A3E] shadow-subtle border border-[#E4C99D] transition"
                  aria-label="Save to Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-[#9E5A3E] text-[#9E5A3E]" : ""}`} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                {food.seller && (
                  <Link
                    href={`/seller/${food.seller.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-poppins font-semibold text-[#5D4B32] bg-[#F7D9A8] px-3 py-1 rounded-full mb-3 hover:bg-[#EDD09C] transition border border-[#E4C99D]"
                  >
                    <ChefHat className="w-3.5 h-3.5 text-[#95815A]" />
                    <span>Kitchen: {food.seller.kitchen_name}</span>
                  </Link>
                )}

                <h1 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621] tracking-tight leading-snug">
                  {food.name}
                </h1>

                <div className="flex flex-wrap items-center gap-2.5 mt-3 text-xs">
                  <div className="flex items-center gap-1 bg-[#FFE5B8]/65 text-[#453621] border border-[#E4C99D] px-2.5 py-1 rounded-full font-poppins font-semibold">
                    <Star className="w-4 h-4 fill-[#B89760] text-[#B89760]" />
                    <span>{food.rating.toFixed(1)}</span>
                    <span className="text-[#7D6A4E] font-normal">({reviews.length} reviews)</span>
                  </div>

                  {food.net_weight && (
                    <div className="flex items-center gap-1 text-[#5D4B32] bg-[#F7D9A8]/50 border border-[#E4C99D] px-2.5 py-1 rounded-full font-poppins font-medium">
                      <Scale className="w-3.5 h-3.5 text-[#95815A]" />
                      <span>{food.net_weight}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-1 text-[#5D4B32] bg-[#F7D9A8]/50 border border-[#E4C99D] px-2.5 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-[#95815A]" />
                    <span>Prep: {food.prep_time_minutes} mins</span>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full font-poppins font-semibold border ${
                      food.is_available
                        ? "bg-[#EEF2E8] text-[#4C603F] border-[#C6D2B8]"
                        : "bg-[#F9E7E0] text-[#8E4A31] border-[#DFBFB2]"
                    }`}
                  >
                    {food.is_available ? "Fresh & Available" : "Temporarily Sold Out"}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-3xl font-poppins font-bold text-[#453621] product-price">
                    {formatPrice(food.price)}
                  </span>
                  {food.original_price && food.original_price > food.price && (
                    <span className="text-base text-[#B8A582] line-through font-lato">
                      {formatPrice(food.original_price)}
                    </span>
                  )}
                  {food.original_price && food.original_price > food.price && (
                    <span className="text-xs font-poppins font-semibold text-[#5C6E4D] bg-[#EEF2E8] border border-[#C6D2B8] px-2.5 py-0.5 rounded-full">
                      Save {formatPrice(food.original_price - food.price)}
                    </span>
                  )}
                </div>

                <p className="text-sm font-lato text-[#5D4B32]/90 leading-relaxed mt-4">
                  {food.description}
                </p>

                {food.ingredients && food.ingredients.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xs font-poppins font-semibold text-[#453621] uppercase tracking-wider mb-2">
                      Ingredients
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {food.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-[#FFE5B8]/60 text-[#5D4B32] text-xs font-lato border border-[#E4C99D]"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {food.allergens && food.allergens.length > 0 && (
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#7A5B2A] bg-[#FFE5B8]/50 p-3 rounded-xl border border-[#DFC086]">
                    <AlertCircle className="w-4 h-4 text-[#95815A] shrink-0" />
                    <span>
                      <strong>Allergen Note:</strong> Contains {food.allergens.join(", ")}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[#E4C99D] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-poppins font-semibold text-[#5D4B32] uppercase">
                    Quantity
                  </span>
                  <div className="flex items-center gap-3 bg-[#F7D9A8]/75 p-1 rounded-2xl border border-[#E4C99D]">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-xl bg-[#FFF8EC] flex items-center justify-center text-[#5D4B32] hover:bg-[#FFE5B8] transition"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-poppins font-bold text-[#453621] w-6 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded-xl bg-[#FFF8EC] flex items-center justify-center text-[#5D4B32] hover:bg-[#FFE5B8] transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-xs font-lato text-[#7D6A4E]">
                    Total: <strong className="text-[#453621]">{formatPrice(food.price * quantity)}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={!food.is_available}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F7D9A8] hover:bg-[#EDD09C] text-[#453621] border border-[#CBB28A] font-poppins font-semibold text-sm transition-all disabled:opacity-50"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#95815A]" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={handleBuyNow}
                    disabled={!food.is_available}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-semibold text-sm shadow-warm transition-all disabled:opacity-50"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Specs */}
        <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-8 shadow-subtle mb-10">
          <div className="flex items-center gap-2 mb-6">
            <FileCheck className="w-5 h-5 text-[#95815A]" />
            <h3 className="text-lg font-playfair font-bold text-[#453621]">
              Quality &amp; Preparation Specifications
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
            {[
              { label: "Preparation", val: food.preparation_type ? food.preparation_type.replace(/_/g, " ") : "Traditional Homemade" },
              { label: "Net Weight", val: food.net_weight || food.serving_info || "Standard Portion" },
              { label: "Shelf Life", val: `${food.shelf_life_days || 30} Days` },
              { label: "Prepared On", val: food.prep_date || "Fresh Batch" },
              { label: "Packed On", val: food.pack_date || "Day of Dispatch" },
              { label: "Best Before", val: food.best_before_date || "Refer Label", highlight: true },
            ].map((spec) => (
              <div key={spec.label} className="p-3.5 rounded-2xl bg-[#FFE5B8]/45 border border-[#E4C99D]">
                <span className="text-[#7D6A4E] font-lato block mb-1">{spec.label}</span>
                <strong className={`capitalize font-poppins font-semibold ${spec.highlight ? "text-[#4C603F]" : "text-[#453621]"}`}>
                  {spec.val}
                </strong>
              </div>
            ))}
          </div>
        </div>

        {/* Seller Info */}
        {food.seller && (
          <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-8 shadow-subtle mb-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-[#F7D9A8] shrink-0 border-2 border-[#E4C99D]">
                  <Image
                    src={food.seller.logo_url || "/images/homeplate-logo.png"}
                    alt={food.seller.kitchen_name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-playfair font-bold text-[#453621]">
                      {food.seller.kitchen_name}
                    </h3>
                    {food.seller.is_verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-poppins font-semibold text-[#4C603F] bg-[#EEF2E8] px-2.5 py-0.5 rounded-full border border-[#C6D2B8]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>FSSAI: {food.seller.fssai_number || "Verified"}</span>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#7D6A4E] mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#95815A]" />
                    <span>{food.seller.address}, {food.seller.city}</span>
                  </div>
                  <p className="text-xs font-lato text-[#5D4B32]/85 mt-2 max-w-xl">
                    {food.seller.description}
                  </p>
                </div>
              </div>

              <Link
                href={`/seller/${food.seller.id}`}
                className="px-5 py-2.5 rounded-xl border border-[#95815A] text-[#5D4B32] font-poppins font-semibold text-xs hover:bg-[#95815A] hover:text-[#FFF8EC] transition shrink-0"
              >
                Visit Home Kitchen &rarr;
              </Link>
            </div>
          </div>
        )}

        {/* Reviews */}
        <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-8 shadow-subtle mb-12">
          <div className="flex items-center gap-2 mb-6">
            <MessageSquare className="w-5 h-5 text-[#95815A]" />
            <h3 className="text-xl font-playfair font-bold text-[#453621]">
              Customer Reviews ({reviews.length})
            </h3>
          </div>

          <form onSubmit={handleReviewSubmit} className="mb-8 p-5 bg-[#FFE5B8]/40 rounded-2xl border border-[#E4C99D]">
            <h4 className="text-xs font-poppins font-semibold text-[#453621] uppercase tracking-wider mb-2">
              Leave a Review
            </h4>
            <div className="flex items-center gap-1.5 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" onClick={() => setNewRating(star)} className="p-0.5">
                  <Star
                    className={`w-5 h-5 ${
                      star <= newRating ? "fill-[#B89760] text-[#B89760]" : "text-[#CBB28A]"
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-lato text-[#7D6A4E] ml-2">{newRating} Stars</span>
            </div>

            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share how this homemade delicacy tasted..."
              rows={3}
              className="w-full text-xs p-3 rounded-xl border border-[#CBB28A] bg-[#FFF8EC] text-[#5D4B32] placeholder:text-[#B8A582] focus:outline-none focus:ring-2 focus:ring-[#95815A]/20"
            />

            <button
              type="submit"
              disabled={isSubmittingReview}
              className="mt-3 px-5 py-2.5 rounded-xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-semibold text-xs transition"
            >
              {isSubmittingReview ? "Posting..." : "Submit Review"}
            </button>
          </form>

          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="p-4 rounded-2xl border border-[#E4C99D] bg-[#FFE5B8]/25">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#F7D9A8] text-[#453621] font-poppins font-bold text-xs flex items-center justify-center border border-[#E4C99D]">
                      {r.user?.full_name?.charAt(0) || "H"}
                    </div>
                    <span className="text-xs font-poppins font-semibold text-[#453621]">
                      {r.user?.full_name || "HomePlate Customer"}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= r.rating ? "fill-[#B89760] text-[#B89760]" : "text-[#DFC9A4]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs font-lato text-[#5D4B32] leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {relatedFoods.length > 0 && (
          <div>
            <h3 className="text-xl font-playfair font-bold text-[#453621] mb-6">
              More Homemade Specialties You Might Love
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedFoods.map((rel) => (
                <FoodCard key={rel.id} food={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
