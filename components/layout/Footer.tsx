import React from "react";
import Link from "next/link";
import { ShieldCheck, HeartHandshake, PhoneCall, Mail, MapPin, Leaf } from "lucide-react";
import { HomePlateLogo } from "@/components/brand/HomePlateLogo";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#453621] text-[#F7D9A8]/90 pt-16 pb-10 border-t border-[#95815A]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#F7D9A8]/15">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex">
              <HomePlateLogo size={54} variant="light" />
            </Link>
            <p className="text-sm text-[#F7D9A8]/80 max-w-sm leading-relaxed font-lato">
              Connecting families with verified homemakers, heirloom recipes, and authentic homemade Indian snacks, pickles, laddus, and stone-ground podis crafted with care.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#FFE5B8] pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D5B57E]" />
                <span>FSSAI Verified Kitchens</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-[#D5B57E]" />
                <span>Fresh &amp; Organic</span>
              </div>
              <div className="flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-[#D5B57E]" />
                <span>Empowering Homemakers</span>
              </div>
            </div>
          </div>

          {/* Product Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-poppins font-semibold text-[#FFF8EC] uppercase tracking-[0.14em]">
              Homemade Categories
            </h4>
            <ul className="space-y-2 text-xs font-lato">
              <li>
                <Link href="/categories/traditional-snacks" className="hover:text-[#FFF8EC] transition">
                  Traditional Snacks &amp; Murukku
                </Link>
              </li>
              <li>
                <Link href="/categories/homemade-sweets" className="hover:text-[#FFF8EC] transition">
                  Homemade Sweets &amp; Laddus
                </Link>
              </li>
              <li>
                <Link href="/categories/pickles" className="hover:text-[#FFF8EC] transition">
                  Sun-Cured Pickles
                </Link>
              </li>
              <li>
                <Link href="/categories/podis" className="hover:text-[#FFF8EC] transition">
                  Stone-Ground Podis
                </Link>
              </li>
              <li>
                <Link href="/categories/healthy-snacks" className="hover:text-[#FFF8EC] transition">
                  Healthy Millet Snacks
                </Link>
              </li>
              <li>
                <Link href="/categories/regional-specialities" className="hover:text-[#FFF8EC] transition">
                  Regional Specialities
                </Link>
              </li>
            </ul>
          </div>

          {/* Seller & Cook Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-poppins font-semibold text-[#FFF8EC] uppercase tracking-[0.14em]">
              For Homemakers
            </h4>
            <ul className="space-y-2 text-xs font-lato">
              <li>
                <Link href="/become-a-seller" className="hover:text-[#FFF8EC] transition font-semibold text-[#FFE5B8]">
                  Register Your Kitchen
                </Link>
              </li>
              <li>
                <Link href="/seller/dashboard" className="hover:text-[#FFF8EC] transition">
                  Seller Dashboard
                </Link>
              </li>
              <li>
                <Link href="/seller/foods" className="hover:text-[#FFF8EC] transition">
                  Product Management
                </Link>
              </li>
              <li>
                <Link href="/seller/orders" className="hover:text-[#FFF8EC] transition">
                  Order Desk
                </Link>
              </li>
              <li>
                <Link href="/seller/earnings" className="hover:text-[#FFF8EC] transition">
                  Earnings &amp; Weekly Payouts
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-poppins font-semibold text-[#FFF8EC] uppercase tracking-[0.14em]">
              Hyderabad Hub
            </h4>
            <ul className="space-y-2.5 text-xs font-lato">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D5B57E] shrink-0 mt-0.5" />
                <span>Madhapur &amp; Banjara Hills, Hyderabad, Telangana</span>
              </li>
              <li className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#D5B57E] shrink-0" />
                <span>+91 98765 00000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D5B57E] shrink-0" />
                <span>support@homeplate.app</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E4C99D]/75 gap-4">
          <p>© {new Date().getFullYear()} HomePlate Technologies Private Limited. All rights reserved.</p>
          <p className="text-[#F7D9A8] font-medium tracking-wide">
            FRESH • FLAVORFUL • ORGANIC &nbsp;·&nbsp; Hyderabad, Telangana
          </p>
        </div>
      </div>
    </footer>
  );
};
