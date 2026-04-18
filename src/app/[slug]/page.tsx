// Dynamic top-level service pages (Wix sitemap parity).
// NOTE: Static folders under src/app/ take precedence over this dynamic [slug] route,
// so adding a new top-level folder will silently shadow any service slug with the same name.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";
import HamburgerMenu from "@/components/HamburgerMenu";
import Header from "@/components/Header";
import ServiceHero from "@/components/ServiceHero";
import ServiceDetailSection from "@/components/ServiceDetailSection";
import Footer from "@/components/Footer";
import ClientScripts from "@/components/ClientScripts";
import { services, getServiceBySlug } from "@/data/services";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: `${service.shortTitle} | WebCodeZen Solutions`,
    description: service.intro[0].slice(0, 160),
    keywords: [service.shortTitle, "WebCodeZen Solutions", "AI development", "digital transformation", "custom software"],
    alternates: { canonical: `https://www.webcodezen.com/${slug}` },
    openGraph: {
      title: `${service.shortTitle} | WebCodeZen Solutions`,
      description: service.intro[0].slice(0, 160),
      url: `https://www.webcodezen.com/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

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
            <ServiceHero service={service} />
            <ServiceDetailSection service={service} />
          </main>
          <Footer />
        </div>
      </div>
      <ClientScripts />
    </>
  );
}
