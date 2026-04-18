import type { Metadata } from "next";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import ServiceGridSection from "@/components/ServiceGridSection";
import ContactInfoSection from "@/components/ContactInfoSection";
import ContactFormSection from "@/components/ContactFormSection";
import ClientSection from "@/components/ClientSection";
import Footer from "@/components/Footer";
import ClientScripts from "@/components/ClientScripts";

export const metadata: Metadata = {
  title: "Services | Custom Software, Mobile, Digital Marketing & AI Development",
  description:
    "WebCodeZen Solutions — custom software development, mobile app development, digital marketing, and AI development. AI-native architecture, Agentic AI, and cloud-first engineering for enterprises.",
  keywords: [
    "custom software development",
    "mobile app development",
    "digital marketing",
    "AI development",
    "agentic AI",
    "AI-native architecture",
    "cloud-first engineering",
  ],
  alternates: { canonical: "https://www.webcodezen.com/services" },
  openGraph: {
    title: "Services | WebCodeZen Solutions",
    description:
      "Custom software, mobile apps, digital marketing, and AI development — engineered for enterprises that want to scale, automate, and decide in real time.",
    url: "https://www.webcodezen.com/services",
  },
};

export default function ServicesPage() {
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
            <PageHeader title="Services" />
            <ServiceGridSection />
            <ContactInfoSection />
            <ContactFormSection />
            {/* <ClientSection /> */}
          </main>
          <Footer />
        </div>
      </div>
      <ClientScripts />
    </>
  );
}
