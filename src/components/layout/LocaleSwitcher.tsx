"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";
import { stripLocaleFromPathname } from "@/i18n/navigation";
import { localizedPath } from "@/i18n/navigation";

interface LocaleSwitcherProps {
  locale: Locale;
  labels: Dictionary["localeSwitcher"];
}

/** Read by the proxy on later visits to URLs without a language. */
function rememberLocale(loc: Locale) {
  document.cookie = `locale=${loc}; path=/; max-age=31536000; samesite=lax`;
}

export function LocaleSwitcher({ locale, labels }: LocaleSwitcherProps) {
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();
  const pathWithoutLocale = stripLocaleFromPathname(pathname);
  const query = searchParams.toString();
  const querySuffix = query ? `?${query}` : "";
  const hrefFor = (loc: Locale) => `${localizedPath(loc, pathWithoutLocale)}${querySuffix}`;

  // Links to the other languages, kept on the same page.
  const others = locales.filter((loc) => loc !== locale);

  return (
    <>
      {/* Wide screens: one short link per other language. */}
      <div className="hidden items-center sm:flex">
        {others.map((loc) => (
          <Link
            key={loc}
            href={hrefFor(loc)}
            hrefLang={loc}
            className="flex h-10 shrink-0 items-center rounded-md px-2 text-sm text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
            aria-label={labels[loc]}
            title={labels[loc]}
            onClick={() => rememberLocale(loc)}
          >
            {loc.toUpperCase()}
          </Link>
        ))}
      </div>
      {/* Phones: one button that opens the list, so the header keeps its width. */}
      <details className="relative sm:hidden">
        <summary
          className="flex h-10 shrink-0 cursor-pointer list-none items-center rounded-md px-2 text-sm text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100 [&::-webkit-details-marker]:hidden"
          aria-label={pick(locale, { en: "Language", fr: "Langue", de: "Sprache" })}
        >
          {locale.toUpperCase()}
        </summary>
        <div className="absolute right-0 top-full z-50 mt-1 flex min-w-36 flex-col rounded-md border border-stone-200 bg-white py-1 shadow-lg dark:border-stone-700 dark:bg-stone-900">
          {others.map((loc) => (
            <Link
              key={loc}
              href={hrefFor(loc)}
              hrefLang={loc}
              className="px-4 py-2 text-sm text-stone-700 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
              onClick={() => rememberLocale(loc)}
            >
              {labels[loc]}
            </Link>
          ))}
        </div>
      </details>
    </>
  );
}
