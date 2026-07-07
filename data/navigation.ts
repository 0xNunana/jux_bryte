import type { NavItem } from "@/types";
import { SERVICES } from "@/data/services";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: SERVICES.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
