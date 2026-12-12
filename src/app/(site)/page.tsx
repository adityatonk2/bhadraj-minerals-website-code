import { Hero } from "@/components/home/Hero";
import { ShowcaseFilm } from "@/components/home/ShowcaseFilm";
import { Products } from "@/components/home/Products";
import { Industries } from "@/components/home/Industries";
import { SectorsGrid } from "@/components/home/SectorsGrid";
import { WhyUs } from "@/components/home/WhyUs";
import { CTA } from "@/components/home/CTA";
import { site } from "@/config/site";

export default function Home() {
  const ld = {
    "@context": "https://schema.org", "@type": "Organization", name: site.name, slogan: site.tagline,
    url: site.url, telephone: site.phone, email: [site.email, site.emailSecondary],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero />
      <ShowcaseFilm />
      <Products />
      <Industries />
      <SectorsGrid />
      <WhyUs />
      <CTA />
    </>
  );
}
