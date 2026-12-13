/**
 * Central asset map. Paths match exact files in /public.
 */
export const assets = {
  primaryLogo: "/images/primary-logo.png",
  heroImage: "/images/hero-mountains.webp",
  heroBackgroundVideo: "/videos/hero-mountain-loop.mp4",
  showcaseVideo: "https://bb6fk7lqvpemffp6.public.blob.vercel-storage.com/hero-video.MP4",
  heroVideo: "/videos/overview.mp4", // used by "Watch Overview"
  whyUsBackdrop: "/images/why-mountains.webp",
  ctaBackdrop: "/images/cta-quarry.webp",
  products: {
    calcite: "/images/calcite.webp",
    "china-clay": "/images/china-clay.webp",
    dolomite: "/images/dolomite.webp",
    soapstone: "/images/soapstone.webp",
    "silica-sand": "/images/silica-sand.webp",
  } as Record<string, string>,
  industries: {
    Construction: "/images/industries/construction.webp",
    "Paints & Coatings": "/images/industries/paints.webp",
    Plastics: "/images/industries/plastics.webp",
    Ceramics: "/images/industries/ceramics.webp",
    Paper: "/images/industries/paper.webp",
    Rubber: "/images/industries/rubber.webp",
    // Glass image is currently missing from public/images/industries/
  } as Record<string, string>,
  sectors: {
    "agro-chemicals": "/images/sectors/agro-chemicals.jpg",
    "adhesives-sealants": "/images/sectors/adhesives-sealants.jpg",
    "animal-feed": "/images/sectors/animal-feed.webp",
    "brake-composites": "/images/sectors/brake-composites.jpg",
    cosmetics: "/images/sectors/cosmetics.webp",
    ceramics: "/images/sectors/ceramics.jpg",
    construction: "/images/sectors/construction.jpg",
    "detergents-soaps": "/images/sectors/detergents-soaps.jpg",
    "edible-oil": "/images/sectors/edible-oil.jpg",
    "foundry-casting": "/images/sectors/foundry-casting.jpg",
    "foundry-coatings": "/images/sectors/foundry-coatings.jpg",
    filtration: "/images/sectors/filtration.jpg",
    "printing-inks": "/images/sectors/printing-inks.jpg",
    pigments: "/images/sectors/pigments.jpg",
    "oil-gas": "/images/sectors/oil-gas.jpg",
    "paper-boards": "/images/sectors/paper-boards.jpg",
    "paints-coatings": "/images/sectors/paints-coatings.webp",
    "plastics-polymers": "/images/sectors/plastics-polymers.webp",
    rubber: "/images/sectors/rubber.webp",
    textiles: "/images/sectors/textiles.jpg",
    "welding-electrodes": "/images/sectors/welding-electrodes.jpg",
    "energy-storage": "/images/sectors/energy-storage.webp",
  } as Record<string, string>,
};
