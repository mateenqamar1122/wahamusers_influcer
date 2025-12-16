import { useRef, useEffect } from "react";
import LocomotiveScroll from "locomotive-scroll";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustLogos from "@/components/TrustLogos";
import ServicesSection from "@/components/ServicesSection";
import AnalyticsSection from "@/components/AnalyticsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current) return;

    const scroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      smoothMobile: false,
      multiplier: 1,
      lerp: 0.08,
    });

    // Update scroll on resize
    const handleResize = () => scroll.update();
    window.addEventListener("resize", handleResize);

    return () => {
      scroll.destroy();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <Navbar />
      <div ref={scrollRef} data-scroll-container>
        <main data-scroll-section>
          <HeroSection />
          <TrustLogos />
          <ServicesSection />
          <AnalyticsSection />
          <TestimonialsSection />
          <FAQSection />
          <Footer />
        </main>
      </div>
    </>
  );
};

export default Index;
