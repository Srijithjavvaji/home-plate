import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { HomePlateEmblem } from "@/components/brand/HomePlateLogo";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] bg-[#FFE5B8] flex items-center justify-center p-4">
      <div className="text-center max-w-md bg-[#FFF8EC] rounded-3xl p-10 border border-[#E4C99D] shadow-card">
        <HomePlateEmblem size={110} className="mb-5" />
        <h1 className="text-5xl font-playfair font-bold text-[#453621]">404</h1>
        <h2 className="text-lg font-poppins font-semibold text-[#5D4B32] mt-2">
          Delicacy or Page Not Found
        </h2>
        <p className="text-xs font-lato text-[#7D6A4E] mt-1.5 mb-6 leading-relaxed">
          The page you are looking for may have moved or is no longer available in the HomePlate pantry.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-medium text-xs shadow-warm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to HomePlate</span>
        </Link>
      </div>
    </div>
  );
}
