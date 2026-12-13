import { Hero } from "@/components/home/Hero";
import { ShowcaseFilm } from "@/components/home/ShowcaseFilm";
import { Products } from "@/components/home/Products";
import { Industries } from "@/components/home/Industries";
import { SectorsGrid } from "@/components/home/SectorsGrid";
import { WhyUs } from "@/components/home/WhyUs";
import { CTA } from "@/components/home/CTA";
import { products, site } from "@/config/site";

export default function Home() {
  const orgId = `${site.url}/#organization`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        slogan: site.tagline,
        url: site.url,
        description: site.description,
        logo: `${site.url}/images/primary-logo.png`,
        telephone: site.phone,
        email: [site.email, site.emailSecondary],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phone,
          email: site.email,
          contactType: "sales",
        },
        knowsAbout: products.map((p) => p.name),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
      },
      {
        "@type": "ItemList",
        name: "Industrial Minerals",
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: p.name,
            description: p.summary,
            category: "Industrial Minerals",
            brand: { "@id": orgId },
          },
        })),
      },
    ],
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
