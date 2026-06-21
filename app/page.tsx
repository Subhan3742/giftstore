import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import FeaturedCategories from "./components/FeaturedCategories";
import BestSellers from "./components/BestSellers";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import CustomOrderBanner from "./components/CustomOrderBanner";
import NewsletterSection from "./components/NewsletterSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedCategories />
        <BestSellers />
        <CustomOrderBanner />
        <WhyChooseUs />
        <Testimonials />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
