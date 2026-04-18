import type { Metadata } from "next";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import ContactInfoSection from "@/components/ContactInfoSection";
import ContactFormSection from "@/components/ContactFormSection";
import Footer from "@/components/Footer";
import ClientScripts from "@/components/ClientScripts";

export const metadata: Metadata = {
  title: "Contact Us | Start Your AI Transformation",
  description: "Contact WebCodeZen Solutions to scope your next AI-native software, mobile, AI, or digital marketing project. Global team, remote-first, response within one business day.",
  keywords: ["contact WebCodeZen", "AI development inquiry", "custom software consultation", "mobile app development inquiry", "digital marketing consultation"],
  alternates: { canonical: "https://www.webcodezen.com/contact-us" },
  openGraph: {
    title: "Contact WebCodeZen Solutions",
    description: "Start your AI-native build. Global team, remote-first, response within one business day.",
    url: "https://www.webcodezen.com/contact-us",
  },
};

export default function ContactPage() {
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
            <PageHeader title="Contact Us" />
            <ContactInfoSection />
            <ContactFormSection />
          </main>
          <Footer />
        </div>
      </div>
      <ClientScripts />
    </>
  );
}
