"use client";

import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import type { SectionProps } from "./types";
import { profile } from "@/data/profile";

export default function Navbar({ locale, dict }: SectionProps) {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: dict.nav.about },
    { href: "#projects", label: dict.nav.projects },
    { href: "#skills", label: dict.nav.skills },
    { href: "#education", label: dict.nav.education },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ground/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="whitespace-nowrap font-display text-lg font-semibold tracking-tight">
          {profile.shortName}
        </a>

        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex gap-6 text-sm text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-bone">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher locale={locale} label={dict.nav.switchLanguage} />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher locale={locale} label={dict.nav.switchLanguage} />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-md border border-line px-3 py-1.5 text-sm"
          >
            {open ? dict.nav.close : dict.nav.menu}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="border-t border-line bg-ground px-6 py-4 md:hidden"
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-xl"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
