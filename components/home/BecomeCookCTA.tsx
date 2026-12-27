import React from "react";
import Link from "next/link";
import { ChefHat, ArrowRight, DollarSign, Clock, Heart } from "lucide-react";

export const BecomeCookCTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#F7D9A8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#5D4B32] via-[#51412B] to-[#95815A] text-[#FFF8EC] overflow-hidden shadow-elevated border border-[#CBB28A]/40 p-8 sm:p-14">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-[#FFE5B8]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#453621]/60 border border-[#FFE5B8]/30 text-[#FFE5B8] text-xs font-poppins font-medium">
              <ChefHat className="w-4 h-4 text-[#F7D9A8]" />
              <span>Share Your Kitchen Heritage on HomePlate</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold text-[#FFF8EC] tracking-tight leading-tight">
              Cook From Your Home Kitchen, Earn With Pride.
            </h2>

            <p className="text-[#F7D9A8]/90 font-lato text-sm sm:text-base leading-relaxed">
              Join hundreds of homemakers across Hyderabad sharing homemade murukku, laddus, pickles, and aromatic podis. We handle deliveries, customer care, and doorstep pickups.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-poppins text-[#FFE5B8]">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Cook on your schedule</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-poppins text-[#FFE5B8]">
                <DollarSign className="w-4 h-4 shrink-0" />
                <span>Weekly bank payouts</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-poppins text-[#FFE5B8]">
                <Heart className="w-4 h-4 shrink-0" />
                <span>Keep 85% of earnings</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/seller/register"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-[#FFE5B8] text-[#453621] font-poppins font-semibold text-sm hover:bg-[#FFF8EC] transition-all shadow-card hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Register Your Home Kitchen</span>
                <ArrowRight className="w-4 h-4 text-[#95815A]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
