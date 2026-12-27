"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/context/CartContext";
import { useToast } from "@/lib/context/ToastContext";
import { formatPrice } from "@/lib/utils";
import { VegBadge } from "@/components/food/VegBadge";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShieldCheck,
  CheckCircle2,
  X,
  AlertTriangle,
  ChefHat,
} from "lucide-react";

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    discount,
    total,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const { success, error: toastError } = useToast();

  const [couponInput, setCouponInput] = useState("");
  const MIN_ORDER_VALUE = 149;
  const isBelowMinOrder = subtotal < MIN_ORDER_VALUE;

  const sellerGroups = items.reduce((acc, it) => {
    const sId = it.food.seller_id || "single";
    const sName = it.food.seller?.kitchen_name || "Verified Home Kitchen";
    if (!acc[sId]) acc[sId] = { name: sName, items: [] };
    acc[sId].items.push(it);
    return acc;
  }, {} as Record<string, { name: string; items: typeof items }>);

  const uniqueSellersCount = Object.keys(sellerGroups).length;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const res = applyCoupon(couponInput.trim());
    if (res.success) {
      success("Coupon Applied!", res.message);
      setCouponInput("");
    } else {
      toastError("Coupon Failed", res.message);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center py-16 px-4 bg-[#FFE5B8]">
        <div className="text-center max-w-md bg-[#FFF8EC] rounded-3xl p-10 border border-[#E4C99D] shadow-card">
          <div className="w-20 h-20 rounded-full bg-[#F7D9A8] text-[#95815A] flex items-center justify-center mx-auto mb-5 border border-[#E4C99D]">
            <ShoppingBag className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-playfair font-bold text-[#453621]">
            Your Cart is Empty
          </h2>
          <p className="text-xs font-lato text-[#7D6A4E] mt-2 max-w-xs mx-auto leading-relaxed">
            Crispy murukku, pure ghee laddus, sun-cured pickles, and aromatic podis are waiting from HomePlate kitchens.
          </p>
          <Link
            href="/foods"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-medium text-sm shadow-warm transition-all"
          >
            <span>Explore Homemade Pantry</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-playfair font-bold text-[#453621]">
              Your HomePlate Cart
            </h1>
            <p className="text-xs font-lato text-[#7D6A4E] mt-0.5">
              Review your homemade selections before checkout
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-[#9E5A3E] hover:underline font-poppins font-semibold"
          >
            Clear Cart
          </button>
        </div>

        {uniqueSellersCount > 1 && (
          <div className="mb-6 p-4 rounded-2xl bg-[#F7D9A8] border border-[#CBB28A] flex items-start gap-3 text-xs text-[#5D4B32]">
            <ChefHat className="w-5 h-5 text-[#95815A] shrink-0 mt-0.5" />
            <div>
              <strong className="font-poppins font-semibold">
                Multi-Kitchen Order ({uniqueSellersCount} Homemakers):
              </strong>
              <p className="text-[#7D6A4E] mt-0.5">
                Each item is crafted and sealed separately by its home cook for maximum freshness and hygiene.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {Object.entries(sellerGroups).map(([sId, group]) => (
              <div key={sId} className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] shadow-subtle overflow-hidden">
                <div className="bg-[#F7D9A8]/70 px-6 py-3 border-b border-[#E4C99D] flex items-center gap-2">
                  <ChefHat className="w-4 h-4 text-[#95815A]" />
                  <span className="text-xs font-poppins font-semibold text-[#5D4B32] uppercase tracking-wider">
                    Kitchen: {group.name}
                  </span>
                </div>

                <div className="divide-y divide-[#E4C99D]/70">
                  {group.items.map(({ food, quantity }) => (
                    <div key={food.id} className="p-4 sm:p-6 flex items-center gap-4">
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#F7D9A8] border border-[#E4C99D] shrink-0">
                        <Image src={food.image_url} alt={food.name} fill className="object-cover" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <VegBadge isVeg={food.is_veg} size="sm" />
                          <span className="text-[11px] text-[#7D6A4E] font-lato truncate">
                            {food.net_weight || food.serving_info}
                          </span>
                        </div>
                        <Link
                          href={`/foods/${food.id}`}
                          className="font-poppins font-semibold text-[#453621] text-sm hover:text-[#95815A] transition truncate block"
                        >
                          {food.name}
                        </Link>
                        <p className="text-xs font-lato text-[#5D4B32] mt-1">
                          {formatPrice(food.price)} each
                        </p>
                      </div>

                      <div className="flex items-center gap-2 bg-[#F7D9A8]/75 rounded-xl p-1 border border-[#E4C99D]">
                        <button
                          onClick={() => updateQuantity(food.id, -1)}
                          className="w-7 h-7 rounded-lg bg-[#FFF8EC] flex items-center justify-center text-[#5D4B32] hover:bg-[#FFE5B8] transition"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-poppins font-bold text-[#453621] w-5 text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(food.id, 1)}
                          className="w-7 h-7 rounded-lg bg-[#FFF8EC] flex items-center justify-center text-[#5D4B32] hover:bg-[#FFE5B8] transition"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right pl-2 shrink-0">
                        <p className="text-sm font-poppins font-bold text-[#453621]">
                          {formatPrice(food.price * quantity)}
                        </p>
                        <button
                          onClick={() => removeItem(food.id)}
                          className="text-[#95815A] hover:text-[#9E5A3E] transition p-1 mt-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-[#FFF8EC] border border-[#E4C99D] rounded-2xl p-4 flex items-center gap-3 text-xs text-[#5D4B32]">
              <ShieldCheck className="w-5 h-5 text-[#95815A] shrink-0" />
              <span className="font-lato">
                <strong className="font-poppins font-semibold">100% Homemade Guarantee:</strong> Crafted fresh in verified home kitchens and packed hygienically.
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-6 shadow-subtle">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="w-4 h-4 text-[#95815A]" />
                <h3 className="text-xs font-poppins font-semibold uppercase tracking-wider text-[#453621]">
                  Offers &amp; Coupons
                </h3>
              </div>

              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 rounded-2xl bg-[#F7D9A8]/70 border border-[#CBB28A] text-xs">
                  <div>
                    <div className="flex items-center gap-1 font-poppins font-semibold text-[#453621]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5C6E4D]" />
                      <span>{appliedCoupon.code}</span>
                    </div>
                    <p className="text-[11px] font-lato text-[#5D4B32] mt-0.5">
                      {appliedCoupon.description}
                    </p>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="p-1 text-[#95815A] hover:text-[#9E5A3E] transition"
                    title="Remove coupon"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Enter WELCOME50"
                    className="flex-1 uppercase bg-[#FFE5B8]/35 border border-[#CBB28A] rounded-xl px-3 py-2 text-xs text-[#5D4B32] placeholder:text-[#B8A582] focus:outline-none focus:border-[#95815A] focus:bg-[#FFF8EC] font-medium"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] rounded-xl text-xs font-poppins font-semibold transition shadow-subtle"
                  >
                    Apply
                  </button>
                </form>
              )}

              {!appliedCoupon && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["WELCOME50", "HOMEPLATE10", "FREESHIP"].map((code) => (
                    <button
                      key={code}
                      onClick={() => applyCoupon(code)}
                      className="text-[10px] font-poppins font-medium bg-[#FFE5B8]/45 hover:bg-[#F7D9A8] text-[#5D4B32] px-2.5 py-1 rounded-lg border border-dashed border-[#CBB28A] transition"
                    >
                      {code}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-6 shadow-subtle space-y-4">
              <h3 className="text-xs font-poppins font-semibold uppercase tracking-wider text-[#453621] border-b border-[#E4C99D] pb-3">
                Bill Summary
              </h3>

              <div className="space-y-2.5 text-xs font-lato text-[#5D4B32]">
                <div className="flex justify-between">
                  <span>Item Subtotal</span>
                  <span className="font-semibold text-[#453621]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Delivery Partner Fee</span>
                  {deliveryFee === 0 ? (
                    <span className="font-poppins font-semibold text-[#4C603F] uppercase text-[10px] bg-[#EEF2E8] border border-[#C6D2B8] px-2 py-0.5 rounded-full">
                      FREE
                    </span>
                  ) : (
                    <span className="font-semibold text-[#453621]">{formatPrice(deliveryFee)}</span>
                  )}
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#5C6E4D] font-semibold">
                    <span>Discount Savings</span>
                    <span>- {formatPrice(discount)}</span>
                  </div>
                )}
                <div className="border-t border-[#E4C99D] pt-3 flex justify-between items-baseline">
                  <span className="text-sm font-poppins font-semibold text-[#453621]">Total Amount</span>
                  <span className="text-xl font-poppins font-bold text-[#453621]">{formatPrice(total)}</span>
                </div>
              </div>

              {isBelowMinOrder && (
                <div className="p-3 rounded-2xl bg-[#F7D9A8]/70 border border-[#CBB28A] text-xs text-[#5D4B32] flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#95815A] shrink-0 mt-0.5" />
                  <div>
                    <strong>Minimum Order Value: ₹{MIN_ORDER_VALUE}</strong>
                    <p className="text-[11px] text-[#7D6A4E] mt-0.5">
                      Add {formatPrice(MIN_ORDER_VALUE - subtotal)} more homemade items to checkout.
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={() => router.push("/checkout")}
                disabled={isBelowMinOrder}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-semibold text-sm shadow-warm transition-all disabled:opacity-50 disabled:pointer-events-none"
              >
                <span>
                  {isBelowMinOrder
                    ? `Add ₹${MIN_ORDER_VALUE - subtotal} to Checkout`
                    : "Proceed to Checkout"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
