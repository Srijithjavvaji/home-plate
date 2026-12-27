"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { store } from "@/lib/data/store";
import { Order } from "@/lib/supabase/types";
import { formatPrice, formatDate } from "@/lib/utils";
import { CheckCircle2, Clock, MapPin, ArrowRight, ShoppingBag, ShieldCheck } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchOrder() {
      if (orderId) {
        const found = await store.getOrderById(orderId);
        setOrder(found);
      }
      setIsLoading(false);
    }
    fetchOrder();
  }, [orderId]);

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Success Card */}
        <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-8 sm:p-12 shadow-card text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-[#E3EBD8] text-[#5C6E4D] flex items-center justify-center mx-auto mb-5 shadow-lg shadow-[#95815A]/20 animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-[#4C603F] bg-[#EEF2E8] px-3 py-1 rounded-full">
            Payment & Order Confirmed
          </span>

          <h1 className="text-3xl font-extrabold text-[#453621] mt-3">
            Thank You For Ordering Homemade!
          </h1>
          <p className="text-xs sm:text-sm text-[#6E5A3E] mt-2 max-w-md mx-auto leading-relaxed">
            Your home cook has received your order and is beginning fresh preparation with wholesome ingredients.
          </p>

          {/* Key Order Info Banner */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FFE5B8]/40 border border-[#E4C99D] text-left">
            <div>
              <p className="text-[11px] text-[#95815A] font-medium">Order Number</p>
              <p className="text-xs font-extrabold text-[#453621] mt-0.5">
                {order?.order_number || "HP-20260930-101"}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#95815A] font-medium">Payment Mode</p>
              <p className="text-xs font-extrabold text-[#4C603F] mt-0.5 uppercase">
                {order?.payment_method === "razorpay" ? "Razorpay (Paid)" : "Cash on Delivery"}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#95815A] font-medium">Estimated Delivery</p>
              <p className="text-xs font-extrabold text-[#453621] mt-0.5 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#5C6E4D]" />
                <span>Within 45 mins</span>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={order ? `/orders/${order.id}` : "/orders"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-[#95815A] hover:bg-[#7A6947] text-white font-bold text-sm shadow-md shadow-[#95815A]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Track Live Order Status</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/foods"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFF8EC] hover:bg-[#FFE5B8]/40 text-[#5D4B32] font-semibold text-sm border border-[#CBB28A] transition"
            >
              <span>Explore More Dishes</span>
            </Link>
          </div>
        </div>

        {/* Order Items Breakdown */}
        {order && (
          <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-[#453621] uppercase tracking-wider border-b border-[#E4C99D] pb-3">
              Order Items Summary
            </h3>
            <div className="divide-y divide-[#E4C99D]/70">
              {order.items?.map((item) => (
                <div key={item.id} className="py-3 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-[#453621]">{item.food_name}</p>
                    <p className="text-[#7D6A4E] text-[11px]">
                      Qty: {item.quantity} x {formatPrice(item.unit_price)}
                    </p>
                  </div>
                  <span className="font-extrabold text-[#453621]">
                    {formatPrice(item.total_price)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E4C99D] flex justify-between items-center text-sm font-extrabold text-[#453621]">
              <span>Total Paid</span>
              <span className="text-[#4C603F] text-lg">
                {formatPrice(order.total_amount)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading order confirmation...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
