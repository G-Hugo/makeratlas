"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { stripLocaleFromPathname } from "@/i18n/navigation";
import { localizedPath } from "@/i18n/navigation";

interface LocaleSwitcherProps {
  locale: Locale;
  labels: Dictionary["localeSwitcher"];
}

export function LocaleSwitcher({ locale, labels }: LocaleSwitcherProps) {
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();
  const pathWithoutLocale = stripLocaleFromPathname(pathname);
  const query = searchParams.toString();
  const querySuffix = query ? `?${query}` : "";

  // One link to the other language, kept on the same page.
  const others = locales.filter((loc) => loc !== locale);

  return (
    <>
      {others.map((loc) => (
        <Link
          key={loc}
          href={`${localizedPath(loc, pathWithoutLocale)}${querySuffix}`}
          hrefLang={loc}
          className="flex h-10 shrink-0 items-center rounded-md px-2 text-sm text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
          aria-label={labels[loc]}
          title={labels[loc]}
          onClick={() => {
            // Read by the proxy on later visits to URLs without a language.
            document.cookie = `locale=${loc}; path=/; max-age=31536000; samesite=lax`;
          }}
        >
          {loc.toUpperCase()}
        </Link>
      ))}
    </>
  );
}
