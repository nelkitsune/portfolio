"use client";

import type { Locale } from "@/i18n/config";

type Props = { locale: Locale; label: string };

/**
 * Cambia entre /es y /en conservando la sección en la que estás (#hash).
 * Es una navegación completa a propósito: así el idioma anterior no queda
 * montado en segundo plano con los mismos ids de sección.
 */
export default function LanguageSwitcher({ locale, label }: Props) {
  const target: Locale = locale === "es" ? "en" : "es";

  return (
    <a
      href={`/${target}`}
      hrefLang={target}
      aria-label={label}
      title={label}
      onClick={(event) => {
        event.currentTarget.href = `/${target}${window.location.hash}`;
      }}
      className="flex rounded-md border border-line text-xs font-semibold"
    >
      {(["es", "en"] as const).map((code) => (
        <span
          key={code}
          className={
            code === locale
              ? "rounded-[5px] bg-brass px-2 py-1 text-ground"
              : "px-2 py-1 text-muted"
          }
        >
          {code.toUpperCase()}
        </span>
      ))}
    </a>
  );
}
