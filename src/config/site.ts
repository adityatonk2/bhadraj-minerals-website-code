export const site = {
  name: "Bhadraj Minerals",
  tagline: "Pure Minerals. Infinite Possibilities.",
  description:
    "Bhadraj Minerals is an industrial minerals manufacturer and supplier of calcite (calcium carbonate) powder, china clay (kaolin), dolomite powder, soapstone (talc) and silica sand — supplying Pan-India and internationally to 10+ countries.",
  phone: "+91 9352486738",
  phoneHref: "tel:+919352486738",
  whatsappHref: "https://wa.me/919352486738",
  email: "Bhadrajminerals@outlook.com",
  emailSecondary: "bhadrajminerals@gmail.com",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Industries", href: "/#industries" },
  { label: "About Us", href: "/#why-us" },
  { label: "Contact", href: "/#contact" },
];

export const products = [
  {
    slug: "calcite",
    name: "Calcite Powder",
    formula: "CaCO₃",
    mesh: "200 – 1200 Mesh · Micronized",
    purity: "High Brightness · Controlled Particle Cut",
    summary: "High-whiteness natural calcium carbonate engineered for clean dispersion, optical opacity, and dimensional stability.",
    benefits: ["TiO₂ spacing & brightness retention", "Low oil absorption & fast dispersion", "Smooth surface finish in polymers"],
    applications: ["Paints & Coatings", "Plastics", "Paper", "Construction", "Rubber"],
    packaging: "25 kg / 50 kg HDPE Bags & 1 MT Jumbo Bags",
    art: "powder",
    tone: "#f4f2ee",
    shade: "#b9bdc2",
    bg: "from-[#7d8791] to-[#d9d5ce]",
  },
  {
    slug: "china-clay",
    name: "China Clay (Kaolin)",
    formula: "Al₂Si₂O₅(OH)₄",
    mesh: "300 – 2500 Mesh · Hydrous & Calcined",
    purity: "Low Grit · Fine Platy Structure",
    summary: "Refined kaolin grades delivering controlled rheology, high opacity, and thermal stability across coatings and ceramics.",
    benefits: ["Matte & gloss coating suspension", "Ceramic firing strength & whiteness", "Reinforcing filler for rubber & paper"],
    applications: ["Ceramics", "Paints & Coatings", "Paper", "Rubber", "Plastics"],
    packaging: "25 kg / 50 kg HDPE Bags & Bulk Jumbo Bags",
    art: "chunks",
    tone: "#eee6d8",
    shade: "#bfb4a2",
    bg: "from-[#c9c1b4] to-[#e7e0d5]",
  },
  {
    slug: "dolomite",
    name: "Dolomite Powder",
    formula: "CaMg(CO₃)₂",
    mesh: "100 – 500 Mesh · Graded",
    purity: "Balanced CaO / MgO · Weather Resistant",
    summary: "Dense, weather-resilient calcium magnesium carbonate formulated for exterior coatings, glass batching, and construction.",
    benefits: ["Exterior scrub & UV durability", "Flux stability in glass & ceramic bodies", "High bulk density for wall putty & mortar"],
    applications: ["Construction", "Paints & Coatings", "Glass", "Ceramics", "Plastics"],
    packaging: "50 kg Moisture-Protected Bags & 1 MT Jumbo Bags",
    art: "powder",
    tone: "#f1f0ee",
    shade: "#a9aeb4",
    bg: "from-[#566471] to-[#cfcdc8]",
  },
  {
    slug: "soapstone",
    name: "Soapstone (Talc)",
    formula: "Mg₃Si₄O₁₀(OH)₂",
    mesh: "200 – 1250 Mesh · Lamellar",
    purity: "Hydrophobic · High Aspect Ratio",
    summary: "Naturally hydrophobic lamellar talc milled to preserve platelet structure for stiffness, barrier performance, and slip.",
    benefits: ["Anti-settling & barrier film in coatings", "Flexural stiffness in PP & automotive polymers", "Smooth mold release in rubber compounding"],
    applications: ["Paints & Coatings", "Plastics", "Paper", "Rubber", "Ceramics"],
    packaging: "25 kg Laminated Bags & 1 MT Jumbo Bags",
    art: "powder",
    tone: "#f7f6f3",
    shade: "#c4c7cb",
    bg: "from-[#9aa3ab] to-[#e3e0da]",
  },
  {
    slug: "silica-sand",
    name: "Silica Sand",
    formula: "SiO₂",
    mesh: "24 – 200 Mesh · Washed & Sieved",
    purity: "Low Iron · Narrow Grain Distribution",
    summary: "Precision-graded crystalline silica washed for low-iron clarity in glass melting, foundry cores, and dry-mix construction.",
    benefits: ["Consistent grain size for glass batches", "High refractoriness for foundry applications", "Compressive strength in mortars & adhesives"],
    applications: ["Glass", "Construction", "Ceramics"],
    packaging: "50 kg Bags, 1 MT Jumbo Bags & Loose Tippers",
    art: "powder",
    tone: "#cdb18a",
    shade: "#9d7f58",
    bg: "from-[#d5c3a8] to-[#e9dccb]",
  },
] as const;

export const industries = [
  "Construction", "Paints & Coatings", "Plastics", "Ceramics", "Paper", "Rubber", "Glass",
] as const;

export const industryDetails: Record<string, { minerals: string[]; role: string; primaryMineral: string }> = {
  Construction: {
    minerals: ["Dolomite Powder", "Calcite Powder", "Silica Sand"],
    role: "Enhances workability, compressive density, and whiteness in wall putty, tile adhesives, dry-mix mortars, and architectural concrete.",
    primaryMineral: "Dolomite Powder",
  },
  "Paints & Coatings": {
    minerals: ["Calcite Powder", "China Clay (Kaolin)", "Soapstone (Talc)"],
    role: "Acts as a functional TiO₂ extender to boost opacity, scrub resistance, anti-settling suspension, and exterior weatherability.",
    primaryMineral: "Calcite Powder",
  },
  Plastics: {
    minerals: ["Calcite Powder", "Soapstone (Talc)", "Dolomite Powder"],
    role: "Improves flexural modulus, dimensional stability, surface gloss, and thermal conductivity in PP, PVC, and masterbatch compounds.",
    primaryMineral: "Calcite Powder",
  },
  Ceramics: {
    minerals: ["China Clay (Kaolin)", "Dolomite Powder", "Silica Sand"],
    role: "Delivers clean fired whiteness, controlled shrinkage, glaze melt stability, and green body strength for sanitaryware and tiles.",
    primaryMineral: "China Clay (Kaolin)",
  },
  Paper: {
    minerals: ["China Clay (Kaolin)", "Calcite Powder", "Soapstone (Talc)"],
    role: "Increases sheet brightness, ink receptivity, smoothness, and pitch control across coated and uncoated paper grades.",
    primaryMineral: "China Clay (Kaolin)",
  },
  Rubber: {
    minerals: ["China Clay (Kaolin)", "Soapstone (Talc)", "Calcite Powder"],
    role: "Provides semi-reinforcement, lower compound viscosity, smooth extrusion finish, and moisture resistance in industrial rubber.",
    primaryMineral: "China Clay (Kaolin)",
  },
  Glass: {
    minerals: ["Silica Sand", "Dolomite Powder"],
    role: "Supplies low-iron SiO₂ clarity alongside stabilized CaO/MgO fluxing for container, float, and architectural glass.",
    primaryMineral: "Silica Sand",
  },
};

export const strengths = [
  { title: "Exceptional Purity", detail: "Selected Himalayan-belt ore veins screened for whiteness and low iron.", icon: "gem" },
  { title: "Consistent Quality", detail: "Batch-wise sieve, whiteness, and moisture verification before dispatch.", icon: "shield" },
  { title: "Reliable Supply", detail: "Dedicated inventory across all mesh grades, supplying across India and to 10+ countries internationally.", icon: "truck" },
  { title: "Competitive Pricing", detail: "Direct mineral sourcing and in-house grinding without middlemen.", icon: "zap" },
  { title: "On-Time Delivery", detail: "Reliable, timely delivery across Pan-India and international markets in HDPE bags, jumbo bags, or bulk tippers.", icon: "clock" },
  { title: "Eco-Friendly Approach", detail: "Dust-controlled milling and responsible quarry stewardship.", icon: "leaf" },
] as const;

export const processStages = [
  { step: "01", title: "Selective Sourcing", detail: "Mineral sorting at source for low-impurity grade consistency." },
  { step: "02", title: "Precision Micronizing", detail: "Classifier-controlled grinding from 24 mesh to 2500 mesh." },
  { step: "03", title: "Laboratory Assay", detail: "Every lot checked for particle cut, brightness, and moisture." },
  { step: "04", title: "Protected Dispatch", detail: "Moisture-sealed 25/50 kg & 1 MT jumbo bags delivered reliably across Pan-India and international markets." },
] as const;

export const sectorCategories = [
  "All Sectors",
  "Coatings & Polymers",
  "Construction & Ceramics",
  "Industrial & Metallurgy",
  "Consumer & Agro",
] as const;

export const sectorCatalog = [
  { id: "01", key: "agro-chemicals", name: "Agro Chemicals", category: "Consumer & Agro", minerals: "China Clay · Talc", primaryMineral: "China Clay (Kaolin)", icon: "sprout" },
  { id: "02", key: "adhesives-sealants", name: "Adhesives & Sealants", category: "Coatings & Polymers", minerals: "Calcite · Talc", primaryMineral: "Calcite Powder", icon: "flask" },
  { id: "03", key: "animal-feed", name: "Animal Feed", category: "Consumer & Agro", minerals: "Calcite · Dolomite", primaryMineral: "Calcite Powder", icon: "wheat" },
  { id: "04", key: "brake-composites", name: "Brake Composites", category: "Industrial & Metallurgy", minerals: "Talc · Dolomite", primaryMineral: "Soapstone (Talc)", icon: "disc" },
  { id: "05", key: "cosmetics", name: "Cosmetics & Personal Care", category: "Consumer & Agro", minerals: "Talc · China Clay", primaryMineral: "Soapstone (Talc)", icon: "sparkles" },
  { id: "06", key: "ceramics", name: "Ceramics", category: "Construction & Ceramics", minerals: "China Clay · Dolomite · Silica", primaryMineral: "China Clay (Kaolin)", icon: "landmark" },
  { id: "07", key: "construction", name: "Construction & Chemicals", category: "Construction & Ceramics", minerals: "Dolomite · Calcite · Silica", primaryMineral: "Dolomite Powder", icon: "building" },
  { id: "08", key: "detergents-soaps", name: "Detergents & Soaps", category: "Consumer & Agro", minerals: "Dolomite · China Clay · Talc", primaryMineral: "Dolomite Powder", icon: "droplets" },
  { id: "09", key: "edible-oil", name: "Edible Oil Refining", category: "Consumer & Agro", minerals: "China Clay · Silica", primaryMineral: "China Clay (Kaolin)", icon: "beaker" },
  { id: "10", key: "foundry-casting", name: "Foundry Casting", category: "Industrial & Metallurgy", minerals: "Silica Sand · China Clay", primaryMineral: "Silica Sand", icon: "flame" },
  { id: "11", key: "foundry-coatings", name: "Foundry Coatings", category: "Industrial & Metallurgy", minerals: "Silica · Talc · China Clay", primaryMineral: "Silica Sand", icon: "shield" },
  { id: "12", key: "filtration", name: "Filtration", category: "Industrial & Metallurgy", minerals: "Silica Sand · China Clay", primaryMineral: "Silica Sand", icon: "filter" },
  { id: "13", key: "printing-inks", name: "Printing Inks", category: "Coatings & Polymers", minerals: "Calcite · China Clay", primaryMineral: "Calcite Powder", icon: "pen" },
  { id: "14", key: "pigments", name: "Pigments", category: "Coatings & Polymers", minerals: "Calcite · China Clay · Talc", primaryMineral: "Calcite Powder", icon: "palette" },
  { id: "15", key: "oil-gas", name: "Oil & Gas", category: "Industrial & Metallurgy", minerals: "Calcite · Silica Sand", primaryMineral: "Calcite Powder", icon: "fuel" },
  { id: "16", key: "paper-boards", name: "Paper & Boards", category: "Coatings & Polymers", minerals: "China Clay · Calcite · Talc", primaryMineral: "China Clay (Kaolin)", icon: "file" },
  { id: "17", key: "paints-coatings", name: "Paints & Coatings", category: "Coatings & Polymers", minerals: "Calcite · China Clay · Talc", primaryMineral: "Calcite Powder", icon: "paintbrush" },
  { id: "18", key: "plastics-polymers", name: "Plastics & Polymers", category: "Coatings & Polymers", minerals: "Calcite · Talc · Dolomite", primaryMineral: "Calcite Powder", icon: "layers" },
  { id: "19", key: "rubber", name: "Rubber", category: "Coatings & Polymers", minerals: "China Clay · Talc · Calcite", primaryMineral: "China Clay (Kaolin)", icon: "circle" },
  { id: "20", key: "textiles", name: "Textiles", category: "Consumer & Agro", minerals: "China Clay · Talc", primaryMineral: "China Clay (Kaolin)", icon: "scissors" },
  { id: "21", key: "welding-electrodes", name: "Welding Electrodes", category: "Industrial & Metallurgy", minerals: "Silica · Talc · Dolomite", primaryMineral: "Silica Sand", icon: "zap" },
  { id: "22", key: "energy-storage", name: "Energy & Advanced Apps", category: "Industrial & Metallurgy", minerals: "Silica · Calcite · Talc", primaryMineral: "Silica Sand", icon: "battery" },
] as const;
