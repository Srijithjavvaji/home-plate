import React from "react";
import Image from "next/image";
import { Star, Quote } from "lucide-react";

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Sneha Reddy",
      role: "Architect, Financial District",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
      content:
        "Ordering from Ammamma’s Traditional Kitchen on HomePlate feels like receiving a care parcel from home. The Kandi Podi with hot ghee and rice is unforgettable — coarse, aromatic, and genuinely stone-ground.",
      rating: 5,
    },
    {
      name: "Vikram Malhotra",
      role: "Product Lead, Madhapur",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
      content:
        "We replaced all our store-bought evening snacks with the crispy Murukku and Multi-Millet Roasted Mixture from HomePlate. Fresh, light, and zero palm oil — our whole family loves them.",
      rating: 5,
    },
    {
      name: "Ananya Deshpande",
      role: "UX Designer, Jubilee Hills",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
      content:
        "I ordered the Andhra Avakaya pickle, Bellam Sunnundalu laddus, and Atreyapuram Pootharekulu for a family gathering. Everyone asked which relative made them! So proud to support homemakers on HomePlate.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-[#FFE5B8] border-b border-[#E4C99D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.16em] text-[#5D4B32] bg-[#FFF8EC] border border-[#E4C99D] px-3.5 py-1 rounded-full">
            Customer Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-[#453621] mt-3">
            Loved by Families Across Hyderabad
          </h2>
          <p className="text-sm font-lato text-[#5D4B32]/85 mt-2 leading-relaxed">
            Hear how authentic homemade snacks, sweets, and pickles bring nostalgia and purity back to the dining table.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="bg-[#FFF8EC] rounded-3xl p-7 border border-[#E4C99D] shadow-subtle flex flex-col justify-between hover:shadow-card transition-all duration-300"
            >
              <div>
                <Quote className="w-7 h-7 text-[#CBB28A] mb-4" />
                <p className="text-sm font-lato text-[#5D4B32] leading-relaxed italic mb-6">
                  “{rev.content}”
                </p>
              </div>

              <div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#B89760] text-[#B89760]" />
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#E4C99D]">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E4C99D]">
                    <Image src={rev.image} alt={rev.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xs font-poppins font-semibold text-[#453621]">{rev.name}</h4>
                    <p className="text-[11px] font-lato text-[#7D6A4E]">{rev.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
