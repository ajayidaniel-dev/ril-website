"use client";

import {
  FOOTER_COMPANY_LINKS,
  FOOTER_PARTNERSHIP_LINKS,
  SOCIAL_LINKS,
} from "@/constants/site";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  TiktokLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
} from "@/components/icons/social-icons";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export function SiteFooter() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#212120] text-white">
      {/* Top: logo + subscribe */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:justify-between">
          <div className="shrink-0">
            <Image
              src="/logo/whiteLogo.svg"
              alt="Renaissance Innovation Labs"
              width={100}
              height={100}
              className="h-16 w-auto"
            />
          </div>
          <div className="space-y-4 lg:max-w-[520px] w-full">
            <h3 className="text-xl font-semibold text-white">
              Stay up to date
            </h3>
            <div className="flex rounded-xl overflow-hidden border border-white/20">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-5 py-3.5 text-base text-white placeholder:text-white/40 outline-none"
              />
              <button
                type="button"
                className="bg-brand hover:bg-brand-hover transition-colors px-6 py-3.5 text-base font-semibold text-white shrink-0"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-black/60" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
          <div className="space-y-3 col-span-2 sm:col-span-1">
            <h4 className="text-sm font-semibold text-white">Contact Us</h4>
            <div className="space-y-2 text-sm text-white/50">
              <p>contact@renaissancelabs.org</p>
              <p>(+234 810 4261 331)</p>
              <p>Port Harcourt, Nigeria.</p>
              <p>Dallas Texas.</p>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="space-y-2">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Partnership</h4>
            <ul className="space-y-2">
              {FOOTER_PARTNERSHIP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Socials</h4>
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="text-white/50 hover:text-white transition-colors"
              >
                <XLogoIcon />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/50 hover:text-white transition-colors"
              >
                <LinkedinLogoIcon />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white/50 hover:text-white transition-colors"
              >
                <FacebookLogoIcon />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-white/50 hover:text-white transition-colors"
              >
                <YoutubeLogoIcon />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/50 hover:text-white transition-colors"
              >
                <InstagramLogoIcon />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-white/50 hover:text-white transition-colors"
              >
                <TiktokLogoIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-black/60">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[20px] -translate-x-1/2 select-none whitespace-nowrap text-[352px] leading-none font-semibold tracking-[-0.04em] text-[#1E1E1D]"
        >
          Renaissance
        </span>
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-40 text-center">
          <p className="text-sm text-white/40">
            © 2026 Renaissance Innovation Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
