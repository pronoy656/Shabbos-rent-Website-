"use client";

import { useEffect, useState } from "react";
import MainNavbar from "@/components/layout/MainNavbar";
import { useLanguage } from "@/context/LanguageContext";
import SearchWidget from "@/components/home/SearchWidget";
import PopularCities from "@/components/home/PopularCities";
import PremiumCities from "@/components/home/PremiumCities";
import RecentlyViewedSection from "@/components/home/RecentlyViewedSection";
import PartnerAds from "@/components/home/PartnerAds";
import FAQSection from "@/components/home/FAQSection";
import MainFooter from "@/components/layout/MainFooter";
import ContactSection from "@/components/home/ContactSection";
import { ArrowRightLeft, Navigation, ShieldCheck } from "lucide-react";

const heroImages = [
  "/ChatGPT%20Image%20Jul%2010,%202026,%2002_11_20%20AM.png",
  "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
];

export default function HomePage() {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setHeroSlide((s) => (s + 1) % heroImages.length), 4500);
    return () => clearInterval(id);
  }, []);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans">
      <MainNavbar />
      
      {/* Hero Section */}
      <section className="relative w-full pt-14 pb-20 md:pt-20 md:pb-36 overflow-hidden">
        
        {/* Background Image & Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-white dark:bg-zinc-950">
          <div className="w-full h-full relative">
            {heroImages.map((src, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={src}
                src={src}
                alt="Hero Background"
                className={`absolute inset-0 w-full h-full object-cover object-center md:object-right rtl:md:object-left transition-opacity duration-1000 ${i === heroSlide ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          {/* Gradient to fade from solid white on the left, to transparent on the right */}
          <div className="absolute inset-y-0 start-0 bg-gradient-to-r rtl:bg-gradient-to-l from-white via-white/85 to-transparent dark:from-zinc-950 dark:via-zinc-950/85 w-full md:w-[70%]"></div>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.1] font-bold text-zinc-900 dark:text-white tracking-tight mb-6">
              {t("hero.title1")} <br />
              {t("hero.title2")} <span className="text-[#4c55a4]">{t("hero.title3")}</span>
            </h1>
            
            <p className="hidden md:block text-xl md:text-2xl text-zinc-800 dark:text-zinc-200 font-medium leading-relaxed mb-10 max-w-xl">
              {t("hero.subtitle")}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full whitespace-nowrap bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-300">
                <ArrowRightLeft className="w-4 h-4 text-[#4c55a4]" />
                {t("hero.badge_rent")}
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full whitespace-nowrap bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-300">
                <Navigation className="w-4 h-4 text-[#4c55a4]" />
                {t("hero.badge_walking")}
n              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full whitespace-nowrap bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-300">
                <ShieldCheck className="w-4 h-4 text-[#4c55a4]" />
                {t("hero.badge_verified")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Widget Component (Overlaps the hero bottom) */}
      <div className="px-4 pb-12">
        <SearchWidget onSearch={(active) => setIsSearchActive(active)} />
      </div>

      {!isSearchActive && (
        <>
          <PopularCities />
          <RecentlyViewedSection />
          <PremiumCities />
          <PartnerAds />
          <FAQSection />
          <ContactSection />
        </>
      )}
      
      <MainFooter />
    </div>
  );
}

