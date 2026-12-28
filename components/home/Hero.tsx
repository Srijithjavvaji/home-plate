import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChefHat, Leaf, ShieldCheck, HeartHandshake, MapPin } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFE5B8] via-[#FFE5B8] to-[#F7D9A8] py-12 lg:py-20 border-b border-[#E4C99D]">
      {/* Subtle soft botanical ambient glow */}
      <div className="absolute -top-24 right-0 w-[480px] h-[480px] bg-[#FFF8EC]/45 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-16 w-[380px] h-[380px] bg-[#F7D9A8]/70 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Brand Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF8EC] text-[#95815A] text-[11px] font-poppins font-semibold tracking-[0.16em] uppercase border border-[#E4C99D] shadow-subtle">
              <Leaf className="w-3.5 h-3.5 text-[#95815A]" />
              <span>Fresh • Flavorful • Organic</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold text-[#453621] tracking-tight leading-[1.14]">
              Authentic Homemade <br className="hidden sm:inline" />
              <span className="italic font-semibold text-[#95815A]">Snacks &amp; Traditions.</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg font-lato text-[#5D4B32]/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Handcrafted in small batches by verified homemakers across Hyderabad. Discover crispy murukku &amp; chekkalu, pure cow ghee laddus, sun-cured Andhra pickles, and stone-ground podis — made with heirloom love and zero preservatives.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/foods"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#95815A] hover:bg-[#7A6947] text-[#FFF8EC] font-poppins font-medium text-sm sm:text-base shadow-warm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Homemade Market</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/seller/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#FFF8EC] hover:bg-[#F7D9A8] text-[#5D4B32] border border-[#CBB28A] hover:border-[#95815A] font-poppins font-medium text-sm sm:text-base transition-all shadow-subtle"
              >
                <ChefHat className="w-4 h-4 text-[#95815A]" />
                <span>Sell Homemade Food</span>
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-[#CBB28A]/60 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <div className="flex items-center gap-1.5 text-[#453621] font-poppins font-semibold text-xs sm:text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#95815A] shrink-0" />
                  <span>FSSAI Verified</span>
                </div>
                <p className="text-[11px] font-lato text-[#7D6A4E] mt-0.5">Audited home kitchens</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[#453621] font-poppins font-semibold text-xs sm:text-sm">
                  <HeartHandshake className="w-4 h-4 text-[#95815A] shrink-0" />
                  <span>Heirloom Recipes</span>
                </div>
                <p className="text-[11px] font-lato text-[#7D6A4E] mt-0.5">Cold-pressed oils &amp; ghee</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[#453621] font-poppins font-semibold text-xs sm:text-sm">
                  <MapPin className="w-4 h-4 text-[#95815A] shrink-0" />
                  <span>Hyderabad Hub</span>
                </div>
                <p className="text-[11px] font-lato text-[#7D6A4E] mt-0.5">Fresh local delivery</p>
              </div>
            </div>
          </div>

          {/* Right Column: Warm Editorial Homemade Spread Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative h-96 sm:h-[440px] w-full rounded-3xl overflow-hidden shadow-elevated border-4 border-[#FFF8EC] bg-[#F7D9A8]">
                <Image
                  src="/images/foods/avakaya-pickle.jpg"
                  alt="HomePlate — Authentic Sun-Cured Andhra Avakaya Mango Pickle in Ceramic Barni Jar"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#352A1B]/80 via-[#352A1B]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-[#FFF8EC]">
                  <span className="inline-block text-[10px] font-poppins font-semibold uppercase tracking-[0.14em] bg-[#95815A] text-[#FFF8EC] px-3 py-1 rounded-full">
                    HomePlate Heirloom Edit
                  </span>
                  <h2 className="text-lg sm:text-xl font-playfair font-bold mt-2 text-[#FFF8EC]">
                    Sun-Cured Pickles &amp; Stone-Ground Podis
                  </h2>
                  <p className="text-xs font-lato text-[#FFE5B8]/90 mt-0.5">
                    Prepared in small traditional batches by neighborhood homemakers
                  </p>
                </div>
              </div>

              {/* Floating Brand Emblem Badge Top-Right */}
              <div className="absolute -top-5 -right-5 w-24 h-24 rounded-full overflow-hidden border-2 border-[#E4C99D] bg-[#FFE5B8] shadow-card hidden sm:block">
                <Image
                  src="/images/homeplate-logo.png"
                  alt="HomePlate emblem"
                  fill
                  sizes="96px"
                  className="object-cover scale-[1.06]"
                />
              </div>

              {/* Floating Card Bottom-Left */}
              <div className="absolute -bottom-4 -left-4 bg-[#FFF8EC]/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-card border border-[#E4C99D] flex items-center gap-3 hidden sm:flex">
                <div className="w-10 h-10 rounded-xl bg-[#F7D9A8] flex items-center justify-center text-[#5D4B32] border border-[#E4C99D]">
                  <Leaf className="w-5 h-5 text-[#95815A]" />
                </div>
                <div>
                  <p className="text-xs font-poppins font-semibold text-[#453621]">Zero Preservatives</p>
                  <p className="text-[11px] font-lato text-[#7D6A4E]">100% Pure Homemade Goodness</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
