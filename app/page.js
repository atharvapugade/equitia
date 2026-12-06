import HeroSection from "@/components/home/HeroSection";
import TrustStrip from "@/components/home/TrustStrip";
import CategorySection from "@/components/home/CategorySection";
import SkinConcernSection from "@/components/home/SkinConcernSection";
import BestSellersSection from "@/components/home/BestSellersSection";
import ModelShowcaseSection from "@/components/home/ModelShowcaseSection";
import IngredientSpotlightSection from "@/components/home/IngredientSpotlightSection";
import BrandStorySection from "@/components/home/BrandStorySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import PromoBannerSection from "@/components/home/PromoBannerSection";
import NewsletterSection from "@/components/common/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <CategorySection />
      <SkinConcernSection />
      <BestSellersSection />
      <ModelShowcaseSection />
      <IngredientSpotlightSection />
      <BrandStorySection />
      <TestimonialsSection />
      <PromoBannerSection />
      <NewsletterSection />
    </>
  );
}
