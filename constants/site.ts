export const SITE_NAME = "Renaissance Innovation Labs";

/** Must match `SiteHeader` row height; used with hero overlap under the sticky nav. */
export const SITE_HEADER_HEIGHT_PX = 84 as const;

export const NAV_LINKS = [
  { href: "/about", label: "About Us", hasDropdown: true },
  { href: "/innovation", label: "Innovation", hasDropdown: true },
  { href: "/build-with-us", label: "Build With Us", hasDropdown: true },
  { href: "/ecosystem", label: "Ecosystem", hasDropdown: false },
  { href: "/partnership", label: "Partnership", hasDropdown: false },
] as const;

export const FOOTER_COMPANY_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/blogs", label: "Blog" },
  { href: "/innovation", label: "Innovation" },
  { href: "/build-with-us", label: "Build with us" },
  { href: "/ecosystem", label: "Ecosystem" },
] as const;

export const FOOTER_PARTNERSHIP_LINKS = [
  { href: "/sponsorship", label: "Sponsorship" },
  { href: "/future-plans", label: "Future Plans" },
] as const;

export const SOCIAL_LINKS = {
  x: "https://x.com/rilabs",
  linkedin: "https://linkedin.com/company/rilabs",
  facebook: "https://facebook.com/rilabs",
  youtube: "https://youtube.com/@rilabs",
  instagram: "https://instagram.com/rilabs",
  tiktok: "https://tiktok.com/@rilabs",
} as const;
