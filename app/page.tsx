import LandingPage from "./components/LandingPage";
import AboutSection from "./components/AboutSection";
import Portfolio from "./components/Portfolio";
import TestimonialSection from "./components/TestiomonialSection";
import FeaturedGallery from "./components/FeaturedGallery";
import WeddingBookings from "./components/WeddingBookings";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen ">
      <LandingPage />
      <AboutSection />
      <Portfolio />
      <TestimonialSection />
      <FeaturedGallery />
      <WeddingBookings />
      <Footer />
    </div>
  );
}
