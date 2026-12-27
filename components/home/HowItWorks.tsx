import React from "react";
import { Search, ChefHat, Bike, Smile } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      icon: Search,
      title: "Discover Home Cooks",
      desc: "Browse authentic homemade snacks, pickles, podis, and sweets crafted by verified homemakers in your neighborhood.",
    },
    {
      num: "02",
      icon: ChefHat,
      title: "Prepared in Small Batches",
      desc: "No commercial factory lines. Every snack is hand-rolled, sun-cured, or stone-ground using pure family ingredients.",
    },
    {
      num: "03",
      icon: Bike,
      title: "Carefully Delivered",
      desc: "Packed cleanly in food-safe jars and kraft pouches to preserve crispness, aroma, and freshness right to your door.",
    },
    {
      num: "04",
      icon: Smile,
      title: "Relish Authentic Taste",
      desc: "Enjoy nostalgic homemade flavors that feel light, wholesome, and comforting for the entire family.",
    },
  ];

  return (
    <section className="py-20 bg-[#5D4B32] text-[#FFF8EC] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,229,184,0.14),transparent_55%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.16em] text-[#FFE5B8] bg-[#453621]/70 px-3.5 py-1 rounded-full border border-[#95815A]/60">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-[#FFF8EC] mt-3">
            How HomePlate Works
          </h2>
          <p className="text-sm font-lato text-[#F7D9A8]/85 mt-2 leading-relaxed">
            From a neighborhood home kitchen directly to your pantry in 4 thoughtful steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative bg-[#453621]/55 border border-[#95815A]/50 rounded-3xl p-6 flex flex-col hover:border-[#FFE5B8]/60 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#95815A] flex items-center justify-center text-[#FFF8EC] shadow-subtle">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl font-playfair font-bold text-[#FFE5B8]/35">
                    {step.num}
                  </span>
                </div>

                <h3 className="text-base font-poppins font-semibold text-[#FFF8EC] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs font-lato text-[#F7D9A8]/80 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
