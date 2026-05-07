"use client";

import { NAV_LINKS } from "@/constants/site";
import { cn } from "@/lib/utils/cn";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/** Blog lives at top-level `/blogs` (not under `/about`). */
const BLOG_NAV_HREF = "/blogs" as const;

const HEADER_DROPDOWNS: Record<
  string,
  Array<{ label: string; href: string }>
> = {
  "/about": [
    { label: "The Lab", href: "/about/lab" },
    { label: "Events", href: "/about/events" },
    { label: "Blog", href: BLOG_NAV_HREF },
  ],
  "/innovation": [
    { label: "AI Lab", href: "/innovation/ai-lab" },
    { label: "Robotics", href: "/innovation/robotics" },
    { label: "Demo Days", href: "/innovation/demo-days" },
    { label: "Workshop", href: "/innovation/workshops" },
    { label: "Kids Code Club", href: "/innovation/kids-code-club" },
    { label: "Playground", href: "/innovation/playground" },
  ],
  "/build-with-us": [
    { label: "Membership", href: "/build-with-us/membership" },
    { label: "Lab Space", href: "/build-with-us/lab-space" },
    { label: "Hackathon", href: "/build-with-us/hackathon" },
  ],
};

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpenDropdown, setDesktopOpenDropdown] = useState<string | null>(
    null,
  );
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(
    null,
  );
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const threshold = 12;
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDesktopDropdown = (href: string) => {
    cancelCloseTimer();
    setDesktopOpenDropdown(href);
  };

  const scheduleDesktopClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setDesktopOpenDropdown(null);
    }, 180);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,backdrop-filter] duration-200",
        scrolled || mobileOpen
          ? "bg-background/95 backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[84px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/logo/blackLogo.svg"
            alt="Renaissance Innovation Labs"
            width={100}
            height={100}
            className="h-11 w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav
          className={cn(
            "hidden lg:flex items-center gap-1 rounded-full border px-3 py-3 transition-[background-color,box-shadow,border-color] duration-200",
            scrolled || desktopOpenDropdown !== null
              ? "border-muted-border bg-card shadow-[0_1px_0_rgba(0,0,0,0.02)]"
              : "border-muted-border bg-white shadow-none",
          )}
        >
          {NAV_LINKS.map((item) => {
            const dropdownItems = HEADER_DROPDOWNS[item.href];
            const isOpen = desktopOpenDropdown === item.href;
            const isBlogRoute =
              pathname === BLOG_NAV_HREF ||
              pathname.startsWith(`${BLOG_NAV_HREF}/`);
            const isActiveRoute =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`) ||
              (item.href === "/about" && isBlogRoute);

            if (!item.hasDropdown || !dropdownItems) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-base font-medium transition-colors ${
                    isActiveRoute
                      ? "bg-[#212120] text-white"
                      : "text-foreground/85 hover:bg-[#212120] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.href}
                className="relative z-20"
                onMouseEnter={() => openDesktopDropdown(item.href)}
                onMouseLeave={scheduleDesktopClose}
              >
                <button
                  type="button"
                  onClick={() =>
                    setDesktopOpenDropdown((prev) =>
                      prev === item.href ? null : item.href,
                    )
                  }
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-base font-medium transition-colors ${
                    isOpen || isActiveRoute
                      ? "bg-[#212120] text-white"
                      : "text-foreground/85 hover:bg-[#212120] hover:text-white"
                  }`}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                >
                  {item.label}
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${
                      isOpen || isActiveRoute
                        ? "rotate-180 text-white/80"
                        : "text-foreground/55"
                    }`}
                  />
                </button>

                <div
                  onMouseEnter={cancelCloseTimer}
                  onMouseLeave={scheduleDesktopClose}
                  className={`absolute left-0 top-full z-50 w-64 pt-2 transition-all duration-200 origin-top ${
                    isOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="rounded-[24px] border border-muted-border bg-white p-5 shadow-lg">
                    <ul className="space-y-3">
                      {dropdownItems.map((dropdownItem) => {
                        const childActive =
                          pathname === dropdownItem.href ||
                          (dropdownItem.href === BLOG_NAV_HREF && isBlogRoute);
                        return (
                          <li key={dropdownItem.href}>
                            <Link
                              href={dropdownItem.href}
                              className={`group inline-block text-[18px] font-medium transition-colors ${
                                childActive
                                  ? "text-brand"
                                  : "text-foreground/80 hover:text-brand"
                              }`}
                            >
                              <span
                                className={`bg-linear-to-r from-brand to-brand bg-bottom-left bg-no-repeat transition-[background-size] duration-200 ${
                                  childActive
                                    ? "bg-size-[100%_1.5px]"
                                    : "bg-size-[0%_1.5px] group-hover:bg-size-[100%_1.5px]"
                                }`}
                              >
                                {dropdownItem.label}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-brand px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Contact Us
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact"
            className="rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-white"
          >
            Contact Us
          </Link>
          <button
            type="button"
            className="p-2 text-foreground"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-muted-border bg-white px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => {
            const dropdownItems = HEADER_DROPDOWNS[item.href];
            const isOpen = mobileOpenDropdown === item.href;
            const isBlogRoute =
              pathname === BLOG_NAV_HREF ||
              pathname.startsWith(`${BLOG_NAV_HREF}/`);
            const isAboutNavActive =
              item.href === "/about" &&
              (pathname.startsWith("/about") || isBlogRoute);

            if (!item.hasDropdown || !dropdownItems) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted/40 transition-colors"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.href}
                className="rounded-lg border border-muted-border"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileOpenDropdown((prev) =>
                      prev === item.href ? null : item.href,
                    )
                  }
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isOpen || isAboutNavActive
                      ? "bg-[#212120] text-white hover:bg-[#212120]"
                      : "text-foreground hover:bg-muted/40"
                  }`}
                  aria-expanded={isOpen}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${
                      isOpen || isAboutNavActive
                        ? "rotate-180 text-white/70"
                        : "text-foreground/50"
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "max-h-80 pb-2" : "max-h-0"
                  }`}
                >
                  <ul className="space-y-1 px-3">
                    {dropdownItems.map((dropdownItem) => {
                      const childActive =
                        pathname === dropdownItem.href ||
                        (dropdownItem.href === BLOG_NAV_HREF && isBlogRoute);
                      return (
                        <li key={dropdownItem.href}>
                          <Link
                            href={dropdownItem.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block rounded-md px-2 py-2 text-sm transition-colors ${
                              childActive
                                ? "bg-brand/10 font-semibold text-brand"
                                : "text-foreground/85 hover:bg-muted/40"
                            }`}
                          >
                            {dropdownItem.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
