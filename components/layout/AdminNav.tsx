"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Store,
  UtensilsCrossed,
  ShoppingBag,
  Layers,
  ArrowLeft,
  Bike,
  Settings,
  AlertCircle,
  RotateCcw,
  History,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const AdminNav: React.FC = () => {
  const pathname = usePathname();

  const links = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
    { href: "/admin/deliveries", label: "Deliveries", icon: Bike },
    { href: "/admin/sellers", label: "Sellers & Approvals", icon: Store },
    { href: "/admin/foods", label: "Food Catalog", icon: UtensilsCrossed },
    { href: "/admin/categories", label: "Categories", icon: Layers },
    { href: "/admin/settings", label: "Commissions & Settings", icon: Settings },
    { href: "/admin/complaints", label: "Disputes & Support", icon: AlertCircle },
    { href: "/admin/refunds", label: "Refunds", icon: RotateCcw },
    { href: "/admin/audit-logs", label: "Audit Logs", icon: History },
    { href: "/admin/users", label: "Roles", icon: Users },
  ];

  return (
    <div className="bg-[#453621] text-[#FFF8EC] border-b border-[#95815A]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col py-4 gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <Link
              href="/"
              className="text-xs text-[#F7D9A8]/85 hover:text-[#FFF8EC] flex items-center gap-1 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to HomePlate Marketplace</span>
            </Link>

            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#95815A]/40 text-[#FFE5B8] border border-[#CBB28A]/40">
                Governance Portal
              </span>
              <span className="text-xs text-[#F7D9A8]/80">Hyderabad Metro</span>
            </div>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-poppins font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-[#95815A] text-[#FFF8EC] shadow-sm"
                      : "text-[#F7D9A8]/80 hover:text-[#FFF8EC] hover:bg-white/10"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
