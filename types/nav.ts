import type { NAV_LINKS } from "@/constants/site";

export type NavHref = (typeof NAV_LINKS)[number]["href"];

export type NavLink = (typeof NAV_LINKS)[number];
