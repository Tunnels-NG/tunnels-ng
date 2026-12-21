/**
 * Central site configuration.
 *
 * Production domain: TunnelsGlobal.com. Override at deploy time with
 * VITE_SITE_URL if the canonical host changes.
 */
const env = import.meta.env;

export const SITE = {
  name: "Tunnels Global",
  shortName: "Tunnels",
  legalName: "Tunnels Global",
  url: (env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") || "https://tunnelsglobal.com",
  founded: "2018",
  tagline: "Engineering the future of intelligent systems.",
  description:
    "Tunnels Global is a global technology and engineering company. We engineer enterprise software, intelligent systems, cloud infrastructure and advanced technology solutions, and operate the systems organisations depend on.",
  email: (env.VITE_CONTACT_EMAIL as string | undefined) || "hello@tunnelsglobal.com",
  /** Confirm this company page exists before launch; the former handle was tunnelsng. */
  linkedin: "https://www.linkedin.com/company/tunnelsglobal",
  /** Public profiles used in Organization structured data and the footer. */
  socialLinks: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/tunnelsglobal" }],
  /** Operational commitment stated on the enquiry form. Change only if it can be met. */
  responseTime: "two business days",
  enquiryEndpoint: (env.VITE_CONTACT_ENDPOINT as string | undefined) || "",
  analyticsDomain: (env.VITE_ANALYTICS_DOMAIN as string | undefined) || "",
  /** The company serves clients internationally; no country listing is published. */
  coverage: "Global",
} as const;

export const PRIMARY_NAV = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Challenges", href: "/engineering-scenarios" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/** The three commercial offers that lead the site's positioning. */
export const LEAD_SOLUTION_SLUGS = [
  "enterprise-ai-implementation",
  "cloud-platform-transformation",
  "enterprise-systems-modernisation",
] as const;

/** Service divisions that lead commercial positioning on the homepage. */
export const LEAD_SERVICE_SLUGS = [
  "ai-intelligent-systems",
  "cloud-platform-infrastructure",
  "enterprise-software",
] as const;

export const ENGAGEMENT_MODELS = [
  {
    name: "Project-Based Engineering",
    summary:
      "A scoped programme with clear outcomes, milestones and acceptance criteria. Best for modernisation, platform builds and system integration with a defined end state.",
    bestFor: "Fixed scope, clear delivery date",
  },
  {
    name: "Managed Engineering Services",
    summary:
      "Senior engineers and architects owning live systems inside your delivery structure, under agreed service objectives. Best when a platform needs an owner without a long hiring cycle.",
    bestFor: "Ongoing delivery and reliability",
  },
  {
    name: "Strategic Engineering Partnerships",
    summary:
      "Retained architecture and technology leadership: decision support, technical due diligence, roadmap definition and independent review of critical programmes.",
    bestFor: "Leadership and decision support",
  },
] as const;
