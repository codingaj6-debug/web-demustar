import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Hero } from "@/components/site/hero";
import { ScrollProgress } from "@/components/site/scroll-progress";
import {
  AboutSection,
  ActivitiesSection,
  AspirationCtaSection,
  GallerySection,
  NewsSection,
  StructureSection,
} from "@/components/site/home-sections";

export const metadata: Metadata = {
  title: "DEMUSTAR — Satu Suara, Satu Tujuan, Bersama Membangun Perubahan",
  description:
    "Pusat informasi, publikasi, dan aspirasi taruna DEMUSTAR Politeknik Bumi AKPELNI.",
  openGraph: {
    title: "DEMUSTAR — Satu Suara, Satu Tujuan",
    description:
      "Pusat informasi, publikasi, dan aspirasi taruna DEMUSTAR Politeknik Bumi AKPELNI.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <StructureSection />
        <NewsSection />
        <ActivitiesSection />
        <AspirationCtaSection />
        <GallerySection />
      </main>
      <SiteFooter />
    </>
  );
}
