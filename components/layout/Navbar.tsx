"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Search,
  ChevronDown,
  LogOut,
  ChefHat,
  ShieldCheck,
  Package,
  Globe,
  Home,
  LayoutDashboard,
  Users,
  Truck,
  FileBarChart,
  DollarSign,
  ClipboardList,
  UtensilsCrossed,
} from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";
import { useCart } from "@/lib/context/CartContext";
import { useWishlist } from "@/lib/context/WishlistContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { UserRole } from "@/lib/supabase/types";
import { HomePlateLogo } from "@/components/brand/HomePlateLogo";

export const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const { wishlist } = useWishlist();
  const { language, setLanguage, t } = useLanguage();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push("/foods?search=" + encodeURIComponent(searchQuery.trim()));
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    await logout();
    router.push("/");
  };

  const isAdminRole = (role?: UserRole) => {
    return (
      role === "admin" ||
      role === "super_admin" ||
      role === "operations_admin" ||
      role === "seller_support"
    );
  };

  const isCurrentActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const navLinkClass = (active: boolean) =>
    "transition flex items-center gap-1.5 whitespace-nowrap " +
    (active
      ? "text-[#453621] font-semibold underline decoration-[#95815A] decoration-2 underline-offset-8"
      : "text-[#5D4B32] hover:text-[#453621]");

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8EC]/95 backdrop-blur-md border-b border-[#E4C99D] shadow-subtle">
      {/* Top Microbar */}
      <div className="bg-[#5D4B32] text-[#FFF8EC] text-[11px] py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FFE5B8]" />
            <span className="font-poppins font-medium tracking-[0.14em] uppercase text-[#FFE5B8]">
              FRESH • FLAVORFUL • ORGANIC
            </span>
            <span className="text-[#CBB28A]/60">|</span>
            <span className="text-[#F7D9A8]/90 font-lato">
              {t("tagline", "Handcrafted Homemade Goodness — Hyderabad, Telangana")}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-[#453621]/60 rounded-full px-2 py-0.5 border border-[#CBB28A]/30">
              <Globe className="w-3 h-3 text-[#FFE5B8]" />
              <button
                onClick={() => setLanguage("en")}
                className={
                  "px-2 py-0.5 rounded-full text-[10px] font-poppins font-semibold transition " +
                  (language === "en"
                    ? "bg-[#95815A] text-[#FFF8EC]"
                    : "text-[#F7D9A8]/80 hover:text-[#FFF8EC]")
                }
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("te")}
                className={
                  "px-2 py-0.5 rounded-full text-[10px] font-poppins font-semibold transition " +
                  (language === "te"
                    ? "bg-[#95815A] text-[#FFF8EC]"
                    : "text-[#F7D9A8]/80 hover:text-[#FFF8EC]")
                }
              >
                తెలుగు
              </button>
            </div>

            {user ? (
              <div className="flex items-center gap-2 text-[11px] text-[#F7D9A8]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C6D2B8]" />
                <span className="font-medium text-[#FFF8EC]">{user.full_name || user.email}</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#95815A]/50 text-[#FFE5B8]">
                  {user.role === "seller" ? "Home Cook" : isAdminRole(user.role) ? "Admin" : "Customer"}
                </span>
              </div>
            ) : (
              <Link
                href="/login"
                id="top-signin-btn"
                className="text-[#FFE5B8] hover:text-[#FFF8EC] font-poppins font-medium transition text-[11px] flex items-center gap-1.5 bg-[#95815A]/40 hover:bg-[#95815A]/70 px-3 py-0.5 rounded-full border border-[#CBB28A]/35"
              >
                <User className="w-3 h-3" />
                <span>Log In</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 gap-4">
          {/* Official HomePlate Botanical Circular Logo */}
          <Link href="/" className="shrink-0 group">
            <HomePlateLogo size={46} className="group-hover:opacity-90 transition" />
          </Link>

          {/* Search Bar (Customer & Guest) */}
          {(!user || user.role === "customer") && (
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center flex-1 max-w-sm mx-4 relative"
            >
              <Search className="w-4 h-4 text-[#95815A] absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search murukku, laddus, pickles, podis..."
                className="w-full bg-[#FFE5B8]/45 border border-[#E4C99D] rounded-full pl-10 pr-4 py-2 text-xs text-[#5D4B32] focus:bg-[#FFF8EC] focus:border-[#95815A] focus:outline-none focus:ring-2 focus:ring-[#95815A]/20 transition-all placeholder:text-[#95815A]/70 font-lato"
              />
            </form>
          )}

          {/* 1. CUSTOMER NAVIGATION */}
          {user && user.role === "customer" && (
            <nav className="hidden lg:flex items-center gap-5 text-xs font-poppins font-medium">
              <Link href="/" className={navLinkClass(isCurrentActive("/") && pathname === "/")}>
                <Home className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Home</span>
              </Link>
              <Link href="/foods" className={navLinkClass(isCurrentActive("/foods"))}>
                Homemade Snacks
              </Link>
              <Link href="/wishlist" className={navLinkClass(isCurrentActive("/wishlist"))}>
                <Heart className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Wishlist</span>
              </Link>
              <Link href="/orders" className={navLinkClass(isCurrentActive("/orders"))}>
                My Orders
              </Link>
              <Link href="/profile" className={navLinkClass(isCurrentActive("/profile"))}>
                Profile
              </Link>
            </nav>
          )}

          {/* 2. HOME COOK (SELLER) NAVIGATION */}
          {user && user.role === "seller" && (
            <nav className="hidden lg:flex items-center gap-5 text-xs font-poppins font-medium">
              <Link href="/seller/dashboard" className={navLinkClass(isCurrentActive("/seller/dashboard"))}>
                <LayoutDashboard className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Dashboard</span>
              </Link>
              <Link href="/seller/foods" className={navLinkClass(isCurrentActive("/seller/foods"))}>
                <ChefHat className="w-3.5 h-3.5 text-[#95815A]" />
                <span>My Products</span>
              </Link>
              <Link href="/seller/orders" className={navLinkClass(isCurrentActive("/seller/orders"))}>
                <Package className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Orders</span>
              </Link>
              <Link
                href="/seller/application-status"
                className={navLinkClass(isCurrentActive("/seller/application-status"))}
              >
                <ClipboardList className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Kitchen</span>
              </Link>
              <Link href="/seller/earnings" className={navLinkClass(isCurrentActive("/seller/earnings"))}>
                <DollarSign className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Earnings</span>
              </Link>
              <Link href="/profile" className={navLinkClass(isCurrentActive("/profile"))}>
                Profile
              </Link>
            </nav>
          )}

          {/* 3. ADMIN NAVIGATION */}
          {user && isAdminRole(user.role) && (
            <nav className="hidden lg:flex items-center gap-5 text-xs font-poppins font-medium">
              <Link href="/admin" className={navLinkClass(pathname === "/admin")}>
                <LayoutDashboard className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Dashboard</span>
              </Link>
              <Link href="/admin/users" className={navLinkClass(isCurrentActive("/admin/users"))}>
                <Users className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Users</span>
              </Link>
              <Link href="/admin/sellers" className={navLinkClass(isCurrentActive("/admin/sellers"))}>
                <ChefHat className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Home Cooks</span>
              </Link>
              <Link href="/admin/orders" className={navLinkClass(isCurrentActive("/admin/orders"))}>
                <Package className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Orders</span>
              </Link>
              <Link href="/admin/deliveries" className={navLinkClass(isCurrentActive("/admin/deliveries"))}>
                <Truck className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Deliveries</span>
              </Link>
              <Link href="/admin/audit-logs" className={navLinkClass(isCurrentActive("/admin/audit-logs"))}>
                <FileBarChart className="w-3.5 h-3.5 text-[#95815A]" />
                <span>Reports</span>
              </Link>
            </nav>
          )}

          {/* 4. GUEST NAVIGATION */}
          {!user && (
            <nav className="hidden lg:flex items-center gap-6 text-xs font-poppins font-medium">
              <Link href="/foods" className={navLinkClass(isCurrentActive("/foods"))}>
                Homemade Snacks
              </Link>
              <Link href="/#categories" className="text-[#5D4B32] hover:text-[#453621] transition">
                Categories
              </Link>
              <Link href="/#top-cooks" className="text-[#5D4B32] hover:text-[#453621] transition">
                Home Cooks
              </Link>
              <Link
                href="/seller/register"
                className="text-[#5D4B32] font-semibold hover:bg-[#95815A] hover:text-[#FFF8EC] transition flex items-center gap-1.5 bg-[#F7D9A8] px-3.5 py-1.5 rounded-full border border-[#CBB28A]"
              >
                <ChefHat className="w-3.5 h-3.5" />
                <span>Sell Homemade Food</span>
              </Link>
            </nav>
          )}

          {/* Action Icons & User Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            {(!user || user.role === "customer") && (
              <>
                <Link
                  href="/wishlist"
                  aria-label="Wishlist"
                  className="relative p-2 rounded-xl text-[#5D4B32] hover:text-[#453621] hover:bg-[#F7D9A8]/70 transition"
                >
                  <Heart className="w-5 h-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#95815A] text-[#FFF8EC] text-[10px] font-bold flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </Link>

                <Link
                  href="/cart"
                  aria-label="Cart"
                  className="relative flex items-center gap-2 p-2 sm:px-3.5 sm:py-2 rounded-xl bg-[#F7D9A8] text-[#5D4B32] hover:bg-[#EDD09C] transition border border-[#E4C99D]"
                >
                  <ShoppingBag className="w-4 h-4 text-[#5D4B32]" />
                  <span className="hidden sm:inline text-xs font-poppins font-semibold">Cart</span>
                  {totalItemsCount > 0 && (
                    <span className="min-w-4 h-4 px-1 rounded-full bg-[#95815A] text-[#FFF8EC] text-[10px] font-bold flex items-center justify-center">
                      {totalItemsCount}
                    </span>
                  )}
                </Link>
              </>
            )}

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-[#F7D9A8]/60 transition border border-[#E4C99D] bg-[#FFF8EC]"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#95815A] text-[#FFF8EC] text-xs font-bold flex items-center justify-center">
                    {user.full_name?.charAt(0) || user.email?.charAt(0) || "U"}
                  </div>
                  <span className="hidden sm:inline text-xs font-poppins font-medium text-[#5D4B32] max-w-[100px] truncate">
                    {user.full_name || "My Account"}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#95815A]" />
                </button>

                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-60 bg-[#FFF8EC] rounded-2xl shadow-elevated border border-[#E4C99D] py-2 z-50"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-[#E4C99D]">
                      <p className="text-xs font-poppins font-semibold text-[#453621] truncate">
                        {user.full_name}
                      </p>
                      <p className="text-[11px] text-[#7D6A4E] truncate">{user.email}</p>
                      <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F7D9A8] text-[#5D4B32]">
                        {user.role === "seller" ? "Home Cook" : isAdminRole(user.role) ? "Admin" : "Customer"}
                      </span>
                    </div>

                    {user.role === "customer" && (
                      <>
                        <Link
                          href="/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <User className="w-4 h-4 text-[#95815A]" />
                          <span>My Profile</span>
                        </Link>
                        <Link
                          href="/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <Package className="w-4 h-4 text-[#95815A]" />
                          <span>My Orders</span>
                        </Link>
                      </>
                    )}

                    {user.role === "seller" && (
                      <>
                        <Link
                          href="/seller/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <LayoutDashboard className="w-4 h-4 text-[#95815A]" />
                          <span>Dashboard</span>
                        </Link>
                        <Link
                          href="/seller/foods"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <ChefHat className="w-4 h-4 text-[#95815A]" />
                          <span>My Products</span>
                        </Link>
                        <Link
                          href="/seller/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <Package className="w-4 h-4 text-[#95815A]" />
                          <span>Orders</span>
                        </Link>
                        <Link
                          href="/seller/application-status"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <ClipboardList className="w-4 h-4 text-[#95815A]" />
                          <span>Kitchen Management</span>
                        </Link>
                        <Link
                          href="/seller/earnings"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <DollarSign className="w-4 h-4 text-[#95815A]" />
                          <span>Earnings</span>
                        </Link>
                        <Link
                          href="/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <User className="w-4 h-4 text-[#95815A]" />
                          <span>Profile</span>
                        </Link>
                      </>
                    )}

                    {isAdminRole(user.role) && (
                      <>
                        <Link
                          href="/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#453621] font-semibold hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <ShieldCheck className="w-4 h-4 text-[#95815A]" />
                          <span>Admin Dashboard</span>
                        </Link>
                        <Link
                          href="/admin/users"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <Users className="w-4 h-4 text-[#95815A]" />
                          <span>Manage Users</span>
                        </Link>
                        <Link
                          href="/admin/sellers"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <ChefHat className="w-4 h-4 text-[#95815A]" />
                          <span>Manage Home Cooks</span>
                        </Link>
                        <Link
                          href="/admin/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <Package className="w-4 h-4 text-[#95815A]" />
                          <span>Manage Orders</span>
                        </Link>
                        <Link
                          href="/admin/deliveries"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <Truck className="w-4 h-4 text-[#95815A]" />
                          <span>Deliveries</span>
                        </Link>
                        <Link
                          href="/admin/audit-logs"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-[#5D4B32] hover:bg-[#F7D9A8]/60 transition font-poppins"
                        >
                          <FileBarChart className="w-4 h-4 text-[#95815A]" />
                          <span>Reports &amp; Logs</span>
                        </Link>
                      </>
                    )}

                    <div className="border-t border-[#E4C99D] my-1" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-[#9E5A3E] hover:bg-[#F9E7E0] transition text-left font-poppins font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  id="nav-login-btn"
                  className="px-4 py-2 text-xs font-poppins font-medium text-[#5D4B32] hover:text-[#453621] hover:bg-[#F7D9A8]/70 rounded-xl border border-[#CBB28A] bg-[#FFF8EC] transition"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  id="nav-signup-btn"
                  className="px-4 py-2 text-xs font-poppins font-medium bg-[#95815A] text-[#FFF8EC] rounded-xl hover:bg-[#7A6947] transition shadow-warm"
                >
                  Sign up
                </Link>
              </div>
            )}

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#5D4B32] hover:bg-[#F7D9A8]/70 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4C99D] bg-[#FFF8EC] px-4 pt-3 pb-6 space-y-4 shadow-elevated">
          {/* Language Switcher */}
          <div className="flex items-center justify-between pb-2 border-b border-[#E4C99D]">
            <span className="text-xs font-poppins font-medium text-[#7D6A4E]">Language / భాష:</span>
            <div className="flex items-center gap-1 bg-[#F7D9A8]/70 rounded-full p-1">
              <button
                onClick={() => setLanguage("en")}
                className={
                  "px-3 py-1 rounded-full text-xs font-semibold " +
                  (language === "en" ? "bg-[#95815A] text-[#FFF8EC]" : "text-[#5D4B32]")
                }
              >
                English
              </button>
              <button
                onClick={() => setLanguage("te")}
                className={
                  "px-3 py-1 rounded-full text-xs font-semibold " +
                  (language === "te" ? "bg-[#95815A] text-[#FFF8EC]" : "text-[#5D4B32]")
                }
              >
                తెలుగు
              </button>
            </div>
          </div>

          {(!user || user.role === "customer") && (
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search murukku, laddus, pickles, podis..."
                className="w-full bg-[#FFE5B8]/40 border border-[#E4C99D] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#5D4B32] focus:bg-[#FFF8EC] focus:border-[#95815A] focus:outline-none"
              />
            </form>
          )}

          {user && user.role === "customer" && (
            <div className="flex flex-col space-y-1 text-sm font-poppins font-medium text-[#5D4B32]">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <Home className="w-4 h-4 text-[#95815A]" /> <span>Home</span>
              </Link>
              <Link href="/foods" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <UtensilsCrossed className="w-4 h-4 text-[#95815A]" /> <span>Homemade Snacks</span>
              </Link>
              <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#95815A]" /> <span>Wishlist</span>
              </Link>
              <Link href="/cart" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#95815A]" /> <span>Cart</span>
              </Link>
              <Link href="/orders" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#95815A]" /> <span>My Orders</span>
              </Link>
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <User className="w-4 h-4 text-[#95815A]" /> <span>Profile</span>
              </Link>
              <div className="pt-2 border-t border-[#E4C99D]">
                <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-xl text-[#9E5A3E] hover:bg-[#F9E7E0] flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> <span>Logout</span>
                </button>
              </div>
            </div>
          )}

          {user && user.role === "seller" && (
            <div className="flex flex-col space-y-1 text-sm font-poppins font-medium text-[#5D4B32]">
              <Link href="/seller/dashboard" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 text-[#95815A]" /> <span>Dashboard</span>
              </Link>
              <Link href="/seller/foods" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-[#95815A]" /> <span>My Products</span>
              </Link>
              <Link href="/seller/orders" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#95815A]" /> <span>Orders</span>
              </Link>
              <Link href="/seller/application-status" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#95815A]" /> <span>Kitchen Management</span>
              </Link>
              <Link href="/seller/earnings" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#95815A]" /> <span>Earnings</span>
              </Link>
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <User className="w-4 h-4 text-[#95815A]" /> <span>Profile</span>
              </Link>
              <div className="pt-2 border-t border-[#E4C99D]">
                <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-xl text-[#9E5A3E] hover:bg-[#F9E7E0] flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> <span>Logout</span>
                </button>
              </div>
            </div>
          )}

          {user && isAdminRole(user.role) && (
            <div className="flex flex-col space-y-1 text-sm font-poppins font-medium text-[#5D4B32]">
              <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 text-[#95815A]" /> <span>Dashboard</span>
              </Link>
              <Link href="/admin/users" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#95815A]" /> <span>Users</span>
              </Link>
              <Link href="/admin/sellers" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-[#95815A]" /> <span>Home Cooks</span>
              </Link>
              <Link href="/admin/orders" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#95815A]" /> <span>Orders</span>
              </Link>
              <Link href="/admin/deliveries" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#95815A]" /> <span>Deliveries</span>
              </Link>
              <Link href="/admin/audit-logs" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60 flex items-center gap-2">
                <FileBarChart className="w-4 h-4 text-[#95815A]" /> <span>Reports</span>
              </Link>
              <div className="pt-2 border-t border-[#E4C99D]">
                <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-xl text-[#9E5A3E] hover:bg-[#F9E7E0] flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> <span>Logout</span>
                </button>
              </div>
            </div>
          )}

          {!user && (
            <div className="space-y-3">
              <div className="flex flex-col space-y-1 text-sm font-poppins font-medium text-[#5D4B32]">
                <Link href="/foods" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60">
                  Homemade Snacks
                </Link>
                <Link href="/#categories" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60">
                  Categories
                </Link>
                <Link href="/#top-cooks" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#F7D9A8]/60">
                  Home Cooks
                </Link>
                <Link href="/seller/register" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl text-[#453621] font-semibold bg-[#F7D9A8]/60">
                  Sell Homemade Food
                </Link>
              </div>

              <div className="pt-3 border-t border-[#E4C99D] space-y-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#95815A] text-[#FFF8EC] font-poppins font-medium text-xs shadow-warm"
                >
                  <User className="w-4 h-4" />
                  <span>Log in</span>
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#FFF8EC] border border-[#CBB28A] text-[#5D4B32] font-poppins font-medium text-xs hover:bg-[#F7D9A8]/60 transition"
                >
                  <span>Sign up as Customer</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
