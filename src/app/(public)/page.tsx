import type { Metadata } from "next";
import { Hero } from "@/components/site/hero";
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

/**
 * Header and footer come from the shared `(public)` layout, so this page only
 * renders its own content.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <StructureSection />
      <NewsSection />
      <ActivitiesSection />
      <AspirationCtaSection />
      <GallerySection />
    </>
  );
}
