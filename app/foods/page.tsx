"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { store } from "@/lib/data/store";
import { Food, Category } from "@/lib/supabase/types";
import { FoodCard } from "@/components/food/FoodCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { Search, SlidersHorizontal, Leaf, X } from "lucide-react";

function FoodsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialSearch = searchParams.get("search") || "";
  const initialVeg = searchParams.get("veg") === "true";

  const [foods, setFoods] = useState<Food[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [vegOnly, setVegOnly] = useState(initialVeg);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating" | "time">("featured");

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [loadedFoods, loadedCategories] = await Promise.all([
          store.getFoods(),
          store.getCategories(),
        ]);
        setFoods(loadedFoods);
        setCategories(loadedCategories);
      } catch (err) {
        console.error("Failed to load foods:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCategory(cat);
    const q = searchParams.get("search");
    if (q) setSearch(q);
    const v = searchParams.get("veg");
    if (v === "true") setVegOnly(true);
  }, [searchParams]);

  const filteredFoods = useMemo(() => {
    return foods
      .filter((food) => {
        if (search.trim()) {
          const query = search.toLowerCase();
          const matchesName = food.name.toLowerCase().includes(query);
          const matchesDesc = food.description.toLowerCase().includes(query);
          const matchesIngredient = food.ingredients.some((i) =>
            i.toLowerCase().includes(query)
          );
          const matchesSeller = food.seller?.kitchen_name.toLowerCase().includes(query);
          if (!matchesName && !matchesDesc && !matchesIngredient && !matchesSeller) {
            return false;
          }
        }
        if (selectedCategory !== "all") {
          const matchesCatId = food.category_id === selectedCategory;
          const matchesCatSlug = food.category?.slug === selectedCategory;
          if (!matchesCatId && !matchesCatSlug) return false;
        }
        if (vegOnly && !food.is_veg) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "time") return a.prep_time_minutes - b.prep_time_minutes;
        return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
      });
  }, [foods, search, selectedCategory, vegOnly, sortBy]);

  return (
    <div className="min-h-screen bg-[#FFE5B8] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-[10px] font-poppins font-semibold uppercase tracking-[0.16em] text-[#5D4B32] bg-[#FFF8EC] border border-[#E4C99D] px-3.5 py-1 rounded-full mb-3">
            <Leaf className="w-3.5 h-3.5 text-[#95815A]" />
            <span>Fresh • Flavorful • Organic</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-[#453621] tracking-tight">
            HomePlate Homemade Pantry
          </h1>
          <p className="text-sm font-lato text-[#5D4B32]/85 mt-1 max-w-2xl">
            Browse authentic murukku &amp; chekkalu, mixture &amp; namkeen, pure ghee laddus, sun-cured pickles, aromatic podis, and regional specialities crafted in home kitchens.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-5 shadow-subtle mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#95815A] absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search murukku, chekkalu, laddus, pickles, podis..."
                className="w-full bg-[#FFE5B8]/35 border border-[#CBB28A] rounded-2xl pl-10 pr-10 py-2.5 text-sm text-[#5D4B32] placeholder:text-[#95815A]/70 focus:bg-[#FFF8EC] focus:border-[#95815A] focus:ring-2 focus:ring-[#95815A]/20 focus:outline-none font-lato"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3.5 top-3 text-[#95815A] hover:text-[#453621]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-poppins font-semibold transition-all ${
                vegOnly
                  ? "bg-[#5C6E4D] text-[#FFF8EC] border-[#5C6E4D] shadow-subtle"
                  : "bg-[#FFF8EC] text-[#5D4B32] border-[#CBB28A] hover:bg-[#F7D9A8]/60"
              }`}
            >
              <div
                className={`w-3.5 h-3.5 rounded-sm border p-[2px] flex items-center justify-center ${
                  vegOnly ? "border-[#FFF8EC]" : "border-[#5C6E4D]"
                }`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    vegOnly ? "bg-[#FFF8EC]" : "bg-[#5C6E4D]"
                  }`}
                />
              </div>
              <span>Pure Veg Only</span>
            </button>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#95815A] shrink-0 hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as "featured" | "price-asc" | "price-desc" | "rating" | "time"
                  )
                }
                className="bg-[#FFE5B8]/35 border border-[#CBB28A] rounded-2xl px-3.5 py-2.5 text-xs font-poppins font-medium text-[#5D4B32] focus:outline-none focus:border-[#95815A] focus:bg-[#FFF8EC]"
              >
                <option value="featured">Featured First</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="time">Crafting Time</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-poppins font-semibold whitespace-nowrap transition ${
                selectedCategory === "all"
                  ? "bg-[#95815A] text-[#FFF8EC] shadow-subtle"
                  : "bg-[#F7D9A8]/75 text-[#5D4B32] hover:bg-[#F7D9A8]"
              }`}
            >
              All Categories
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.slug)}
                className={`px-4 py-1.5 rounded-full text-xs font-poppins font-semibold whitespace-nowrap transition ${
                  selectedCategory === c.slug || selectedCategory === c.id
                    ? "bg-[#95815A] text-[#FFF8EC] shadow-subtle"
                    : "bg-[#F7D9A8]/75 text-[#5D4B32] hover:bg-[#F7D9A8]"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-xs text-[#5D4B32] font-lato">
            Showing <strong className="text-[#453621] font-semibold">{filteredFoods.length}</strong> authentic homemade delicacies
          </p>
          {(search || selectedCategory !== "all" || vegOnly) && (
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("all");
                setVegOnly(false);
              }}
              className="text-xs text-[#95815A] hover:text-[#453621] hover:underline font-poppins font-semibold"
            >
              Reset all filters
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-[#FFF8EC] rounded-2xl p-4 border border-[#E4C99D] space-y-3">
                <Skeleton className="h-44 w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <div className="flex justify-between items-center pt-2">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-8 w-20 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredFoods.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFF8EC] rounded-3xl border border-[#E4C99D] p-12 text-center space-y-4 shadow-subtle">
            <div className="w-16 h-16 rounded-2xl bg-[#F7D9A8] text-[#95815A] flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-playfair font-bold text-[#453621]">No Homemade Items Match</h3>
            <p className="text-xs font-lato text-[#7D6A4E] max-w-sm mx-auto">
              Try searching for Avakaya, Kandi Podi, Murukku, Chekkalu, Bellam Sunnundalu, or Pootharekulu.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("all");
                setVegOnly(false);
              }}
              className="px-5 py-2.5 rounded-2xl bg-[#95815A] text-[#FFF8EC] font-poppins font-semibold text-xs shadow-warm hover:bg-[#7A6947] transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function FoodsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#FFE5B8] flex items-center justify-center px-4 py-16 text-xs font-poppins text-[#5D4B32]">
          Loading HomePlate Homemade Pantry...
        </div>
      }
    >
      <FoodsContent />
    </Suspense>
  );
}
