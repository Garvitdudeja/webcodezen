import type { Metadata } from "next";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import ItConsultingHeroSection from "@/components/ItConsultingHeroSection";
import HomeClientSection from "@/components/HomeClientSection";
import ItConsultingServiceSection from "@/components/ItConsultingServiceSection";
import ItConsultingAboutSection from "@/components/ItConsultingAboutSection";
import ItConsultingProjectSection from "@/components/ItConsultingProjectSection";
import ItConsultingTestimonialSection from "@/components/ItConsultingTestimonialSection";
import ItConsultingProcessSection from "@/components/ItConsultingProcessSection";
import FaqSection from "@/components/FaqSection";
import ItConsultingBlogSection from "@/components/ItConsultingBlogSection";
import MarqueeSection from "@/components/MarqueeSection";
import Footer from "@/components/Footer";
import ClientScripts from "@/components/ClientScripts";

export const metadata: Metadata = {
  title: "AI-Powered Digital Transformation",
  description: "WebCodeZen Solutions delivers AI-native architecture, Agentic AI, and cloud-first engineering — custom software, mobile apps, digital marketing, and AI development for enterprises that want to scale, automate, and decide in real time.",
  keywords: ["AI-powered digital transformation", "Agentic AI", "AI-native architecture", "custom software development", "mobile app development", "AI development", "digital marketing", "cloud-first engineering"],
  alternates: { canonical: "https://www.webcodezen.com" },
  openGraph: {
    title: "WebCodeZen Solutions | AI-Powered Digital Transformation",
    description: "AI-native, Agentic AI, cloud-first engineering for enterprises that want to scale, automate, and make real-time intelligent decisions.",
    url: "https://www.webcodezen.com",
  },
};

export default function HomePage() {
  return (
    <>
      <div className="body-overlay"></div>
      <Preloader />
      <BackToTop />
      <HamburgerMenu />
      <Header />
      <Header sticky />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="primary" className="site-main">
            <div className="top-space-125"></div>
            <ItConsultingHeroSection />
            {/* <HomeClientSection /> */}
            <ItConsultingServiceSection />
            <ItConsultingAboutSection />
            <ItConsultingProjectSection />
            <ItConsultingTestimonialSection />
            <ItConsultingProcessSection />
            <FaqSection />
            <ItConsultingBlogSection />
            <MarqueeSection />
          </main>
          <Footer />
        </div>
      </div>
      <ClientScripts />
    </>
  );
}
