import { BestSellersSection } from "@/components/home/BestSellersSection";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { HeroSection } from "@/components/home/HeroSection";
import { NewArrivalsSection } from "@/components/home/NewArrivalsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ShopByCategory } from "@/components/home/ShopByCategory";
import { WhyLiraahSection } from "@/components/home/WhyLiraahSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ShopByCategory />
      <BestSellersSection />
      <NewArrivalsSection />
      <WhyLiraahSection />
      <CustomerReviews />
      <NewsletterSection />
    </>
  );
}
