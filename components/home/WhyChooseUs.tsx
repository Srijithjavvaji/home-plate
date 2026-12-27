import React from "react";
import { Heart, Sparkles, CheckCircle2, ShieldCheck, Leaf, Users } from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const perks = [
    {
      icon: Leaf,
      title: "Cold-Pressed Oils & Pure Ghee",
      desc: "Our home cooks use cold-pressed groundnut and gingelly oils plus pure desi cow ghee — never palm oil or reused fats.",
    },
    {
      icon: Sparkles,
      title: "Small Batch Craftsmanship",
      desc: "Every batch of murukku, pickle, podi, and laddu is prepared fresh in domestic utensils for genuine flavor and aroma.",
    },
    {
      icon: Users,
      title: "Empowering Homemakers",
      desc: "85% of order value goes directly to talented homemakers, mothers, and home-based culinary artisans.",
    },
    {
      icon: ShieldCheck,
      title: "Verified Kitchen Hygiene",
      desc: "Strict hygiene inspections, water purity checks, and mandatory FSSAI registrations for every approved kitchen.",
    },
    {
      icon: Heart,
      title: "Heirloom Family Recipes",
      desc: "Time-tested recipes passed down through generations — authentic tastes rarely found in commercial stores.",
    },
    {
      icon: CheckCircle2,
      title: "Wholesome & Honest",
      desc: "Zero artificial colors, chemical preservatives, or MSG — just real spices, millets, lentils, and natural jaggery.",
    },
  ];

  return (
    <section className="py-20 bg-[#F7D9A8] border-b border-[#E4C99D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.16em] text-[#5D4B32] bg-[#FFF8EC] border border-[#E4C99D] px-3.5 py-1 rounded-full">
            The HomePlate Promise
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-[#453621] mt-3">
            Why Choose HomePlate?
          </h2>
          <p className="text-sm font-lato text-[#5D4B32]/85 mt-2 leading-relaxed">
            A warm, trustworthy marketplace celebrating pure homemade food — fresh, flavorful, and organic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {perks.map((perk, i) => {
            const Icon = perk.icon;
            return (
              <div
                key={i}
                className="flex gap-4 p-6 rounded-3xl bg-[#FFF8EC] border border-[#E4C99D] hover:border-[#95815A] hover:shadow-card transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFE5B8] text-[#95815A] flex items-center justify-center shrink-0 border border-[#E4C99D]">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-poppins font-semibold text-[#453621] mb-1.5">
                    {perk.title}
                  </h3>
                  <p className="text-xs font-lato text-[#7D6A4E] leading-relaxed">
                    {perk.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
