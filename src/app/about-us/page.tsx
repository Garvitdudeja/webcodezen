import type { Metadata } from "next";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import AboutChooseSection from "@/components/AboutChooseSection";
import AboutTeamSection from "@/components/AboutTeamSection";
import AboutTestimonialSection from "@/components/AboutTestimonialSection";
import FaqSection from "@/components/FaqSection";
import ClientSection from "@/components/ClientSection";
import Footer from "@/components/Footer";
import ClientScripts from "@/components/ClientScripts";
import ItConsultingAboutSection from "@/components/ItConsultingAboutSection";

export const metadata: Metadata = {
  title: "About Us | AI-Native Builders for Digital Transformation",
  description: "WebCodeZen Solutions is a global team of builders helping enterprises transition from traditional software to AI-first, self-evolving systems. Custom software, mobile, AI development, and digital marketing — engineered for outcomes.",
  keywords: ["about WebCodeZen", "AI-native development", "Agentic AI team", "global engineering team", "digital transformation company"],
  alternates: { canonical: "https://www.webcodezen.com/about-us" },
  openGraph: {
    title: "About WebCodeZen Solutions | AI-Native Builders",
    description: "A global team of builders enabling enterprises to transition from traditional software to AI-first, self-evolving systems.",
    url: "https://www.webcodezen.com/about-us",
  },
};

export default function AboutPage() {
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
            <div className="top-space-30"></div>
            <PageHeader title="About Us" />

            <section className="section-gap-sm" style={{ paddingTop: 0 }}>
              <div className="container">
                <div className="text-center">
                  <h3 className="sec-title tj-fade-anim" style={{ marginBottom: 24 }}>
                    Builders shipping AI-native systems to production.
                  </h3>
                </div>
              </div>
            </section>
            <AboutChooseSection />
            <ItConsultingAboutSection/>
                        <section className="section-gap-sm">
              <div className="container">
                <div className="tj-fade-anim" style={{ borderRadius: 16, overflow: "hidden", marginBottom: 40 }}>
                  <video
                    src="/assets/videos/about.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
              </div>
            </section>
            <AboutTeamSection />
            <AboutTestimonialSection />
            <FaqSection />
            {/* <ClientSection /> */}
          </main>
          <Footer />
        </div>
      </div>
      <ClientScripts />
    </>
  );
}
