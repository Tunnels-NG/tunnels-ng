/**
 * Clients, products and technology platforms referenced on the homepage.
 *
 * Relationships are grouped and described accurately:
 * - `clients`: organisations Tunnels Global has a verified engineering engagement with.
 * - `products`: products whose engineering Tunnels Global delivers. Product ownership
 *   rests with each product company; no ownership or operation by Tunnels is claimed.
 * - `platforms`: technology used in the company's engineering work. A vendor mark here
 *   means the technology is used, not a partnership, sponsorship or certification.
 *
 * Logo assets are each brand's own mark, served locally. A brand without a suitable
 * asset uses a restrained initial placeholder. Where a relationship changes, update
 * `relationship` and `group` here without touching layout.
 */
export type BrandReferenceGroup = "clients" | "products" | "platforms";

export interface BrandReference {
  name: string;
  href: string;
  group: BrandReferenceGroup;
  /** Short, factual description of the relationship. Must be supported by evidence. */
  relationship: string;
  /** Official asset, hosted locally. Omitting it falls back to the initial. */
  logo?: { src: string; width: number; height: number };
  /** Optically tuned display height in CSS pixels; defaults to 32. */
  logoHeight?: number;
  /** Drop an opaque edge colour with `multiply` where an asset is served on a light plate. */
  logoBlend?: "multiply";
  /** Placeholder initial, shown only when `logo` is absent. */
  initial?: string;
}

export const brandReferenceGroups: {
  id: BrandReferenceGroup;
  label: string;
  title: string;
  note: string;
}[] = [
  {
    id: "clients",
    label: "Clients & engagements",
    title: "Client engagements",
    note: "Verified engineering engagements, with the relationship stated as agreed with each organisation.",
  },
  {
    id: "products",
    label: "Products",
    title: "Products and platforms we engineer",
    note: "Products whose engineering Tunnels Global delivers. Product ownership rests with each product company; no ownership or operation by Tunnels is claimed unless stated.",
  },
  {
    id: "platforms",
    label: "Technology",
    title: "Technology we engineer with",
    note: "Cloud providers, AI platforms and open-source infrastructure we use in client systems. These marks describe technology used, not partnerships, endorsements or certifications.",
  },
];

export const brandReferences: BrandReference[] = [
  {
    // SEV lockup supplied by the brand (wordmark over the Stitches En Vogue
    // line); background removed, original colours preserved.
    name: "Stitches En Vogue",
    href: "https://sev.ng",
    group: "clients",
    relationship: "Platform engineered and built for the brand",
    logo: { src: "/assets/references/sev.png", width: 581, height: 192 },
    logoHeight: 40,
    initial: "S",
  },
  {
    // okaneats serves its wordmark only as white-on-transparent, which is
    // unreadable on a light page. The site's own favicon carries the same
    // mark in brand colours on white; multiply removes the white plate.
    name: "okaneats",
    href: "https://okaneats.com.ng",
    group: "clients",
    relationship: "Platform engineered and built for the business",
    logo: { src: "/assets/references/okaneats.png", width: 96, height: 96 },
    logoHeight: 40,
    logoBlend: "multiply",
    initial: "O",
  },
  {
    // https://www.rendezvouscare.com/_nuxt/Logo-no-bg.vHL9dyyN.png
    name: "Rendezvouscare",
    href: "https://rendezvouscare.com",
    group: "clients",
    relationship: "Partial engineering contribution over 12 months",
    logo: { src: "/assets/references/rendezvouscare.png", width: 575, height: 132 },
    logoHeight: 30,
    initial: "R",
  },
  {
    // https://payrendr.com/assets/Payrendr.png
    name: "payrendr",
    href: "https://payrendr.com",
    group: "clients",
    relationship: "Technical partnership with co-founder involvement",
    logo: { src: "/assets/references/payrendr.png", width: 486, height: 90 },
    logoHeight: 25,
    initial: "P",
  },
  {
    // https://zura.africa/images/logo.png
    name: "Zura",
    href: "https://zura.africa",
    group: "products",
    relationship: "Product engineering and platform development",
    logo: { src: "/assets/references/zura.png", width: 349, height: 96 },
    logoHeight: 28,
    initial: "Z",
  },
  {
    // Postject app mark (terminal glyph) supplied by the brand.
    name: "Postject",
    href: "https://postject.com",
    group: "products",
    relationship: "Product engineering and platform development",
    logo: { src: "/assets/references/postject.png", width: 128, height: 128 },
    logoHeight: 38,
    initial: "P",
  },
  {
    // https://listdem.com/Listdem-Icon.png
    name: "Listdem",
    href: "https://listdem.com",
    group: "products",
    relationship: "Product engineering and platform development",
    logo: { src: "/assets/references/listdem.png", width: 128, height: 128 },
    logoHeight: 36,
    initial: "L",
  },
  {
    // Drawra lockup (shield icon and wordmark) supplied by the brand.
    name: "Drawra",
    href: "https://drawra-frontend.pages.dev",
    group: "products",
    relationship: "Product engineering, pre-MVP",
    logo: { src: "/assets/references/drawra.png", width: 615, height: 192 },
    logoHeight: 28,
    initial: "D",
  },
  {
    // Brush "I" mark supplied by the brand.
    name: "InScrape",
    href: "https://inscrape.dev",
    group: "products",
    relationship: "Technology product engineered by Tunnels",
    logo: { src: "/assets/references/inscrape.png", width: 146, height: 192 },
    logoHeight: 40,
    initial: "I",
  },
  // Platforms and tooling. Marks are the vendors' own published icons, taken
  // from the Simple Icons brand set and rendered locally.
  {
    name: "AWS",
    href: "https://aws.amazon.com",
    group: "platforms",
    relationship: "Cloud platform used in client systems",
    logo: { src: "/assets/references/aws.png", width: 128, height: 78 },
    logoHeight: 34,
  },
  {
    name: "Google Cloud",
    href: "https://cloud.google.com",
    group: "platforms",
    relationship: "Cloud platform used in client systems",
    logo: { src: "/assets/references/googlecloud.png", width: 128, height: 104 },
    logoHeight: 34,
  },
  {
    name: "Microsoft Azure",
    href: "https://azure.microsoft.com",
    group: "platforms",
    relationship: "Cloud platform used in client systems",
    logo: { src: "/assets/references/azure.png", width: 128, height: 122 },
    logoHeight: 32,
  },
  {
    name: "Docker",
    href: "https://www.docker.com",
    group: "platforms",
    relationship: "Container tooling used in engineering work",
    logo: { src: "/assets/references/docker.png", width: 128, height: 92 },
    logoHeight: 32,
  },
  {
    name: "Claude",
    href: "https://claude.ai",
    group: "platforms",
    relationship: "AI platform evaluated and integrated in client systems",
    logo: { src: "/assets/references/claude.png", width: 128, height: 128 },
    logoHeight: 30,
  },
  {
    name: "OpenAI",
    href: "https://openai.com",
    group: "platforms",
    relationship: "AI platform evaluated and integrated in client systems",
    logo: { src: "/assets/references/openai.png", width: 128, height: 128 },
    logoHeight: 30,
  },
  {
    name: "GitHub",
    href: "https://github.com",
    group: "platforms",
    relationship: "Source control and delivery tooling",
    logo: { src: "/assets/references/github.png", width: 128, height: 126 },
    logoHeight: 32,
  },
  {
    name: "Google",
    href: "https://www.google.com",
    group: "platforms",
    relationship: "Technology platform associated with client systems",
    logo: { src: "/assets/references/google.png", width: 126, height: 128 },
    logoHeight: 30,
  },
  {
    name: "Cloudflare",
    href: "https://www.cloudflare.com",
    group: "platforms",
    relationship: "Edge and delivery platform used in client systems",
    logo: { src: "/assets/references/cloudflare.png", width: 128, height: 58 },
    logoHeight: 30,
  },
  {
    name: "Hetzner",
    href: "https://www.hetzner.com",
    group: "platforms",
    relationship: "Hosting platform used in engineering work",
    logo: { src: "/assets/references/hetzner.png", width: 88, height: 86 },
    logoHeight: 32,
  },
  {
    name: "Kubernetes",
    href: "https://kubernetes.io",
    group: "platforms",
    relationship: "Container orchestration used in client platforms",
    logo: { src: "/assets/references/kubernetes.png", width: 128, height: 125 },
    logoHeight: 32,
  },
  {
    name: "PostgreSQL",
    href: "https://www.postgresql.org",
    group: "platforms",
    relationship: "Data platform used in client systems",
    logo: { src: "/assets/references/postgresql.png", width: 124, height: 128 },
    logoHeight: 32,
  },
];
