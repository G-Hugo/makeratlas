import { Suspense } from "react";
import { SearchPalette } from "@/components/search/SearchPalette";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LocaleLink } from "./LocaleLink";
import { localizedPath } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

interface ChromeProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: ChromeProps) {
  const navLinks = [
    { href: "/lasers", label: dict.nav.lasers },
    { href: "/best", label: dict.nav.bestOf },
    { href: "/finder", label: dict.nav.finder },
    { href: "/compare", label: dict.nav.compare },
    { href: "/brands", label: dict.nav.brands },
    { href: "/guides", label: dict.nav.guides },
  ];
  const menuLinks = [...navLinks, { href: "/about", label: dict.nav.about }].map((link) => ({
    href: localizedPath(locale, link.href),
    label: link.label,
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur-sm dark:border-stone-800 dark:bg-stone-950/95">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-1 px-4 sm:h-16 sm:px-6">
        <LocaleLink
          href="/"
          locale={locale}
          className="group mr-2 flex shrink-0 items-center gap-2.5 lg:mr-4"
          title={dict.meta.siteTagline}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-amber-500 text-[13px] font-bold text-white">
            MA
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-stone-900 group-hover:text-amber-700 dark:text-stone-100 dark:group-hover:text-amber-400">
            {dict.meta.siteName}
          </span>
        </LocaleLink>
        <nav aria-label={pick(locale, { en: "Main menu", fr: "Menu principal", de: "Hauptmenü" })} className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <LocaleLink
              key={link.href}
              href={link.href}
              locale={locale}
              className="rounded-md px-2.5 py-2 text-[15px] text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-100"
            >
              {link.label}
            </LocaleLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center sm:gap-1">
          <SearchPalette locale={locale} labels={dict.search} />
          <Suspense fallback={null}>
            <LocaleSwitcher locale={locale} labels={dict.localeSwitcher} />
          </Suspense>
          <ThemeToggle labels={dict.theme} />
          <MobileMenu links={menuLinks} openLabel={dict.nav.menuOpen} closeLabel={dict.nav.menuClose} />
        </div>
      </div>
    </header>
  );
}

function FooterLinkGroup({
  title,
  links,
  locale,
}: {
  title: string;
  links: { href: string; label: string }[];
  locale: Locale;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
        {title}
      </p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <LocaleLink
              href={link.href}
              locale={locale}
              className="text-sm text-stone-700 hover:text-amber-700 hover:underline dark:text-stone-300 dark:hover:text-amber-400"
            >
              {link.label}
            </LocaleLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ locale, dict }: ChromeProps) {
  const siteLinks = [
    { href: "/lasers", label: dict.nav.lasers },
    { href: "/best", label: dict.nav.bestOf },
    { href: "/finder", label: dict.nav.finder },
    { href: "/materials", label: dict.nav.materials },
    { href: "/brands", label: dict.nav.brands },
    { href: "/guides", label: dict.nav.guides },
    { href: "/compare", label: dict.nav.compare },
    { href: "/deals", label: dict.nav.deals },
  ];
  const trustLinks = [
    { href: "/about", label: dict.footer.about },
    { href: "/methodology", label: dict.footer.methodology },
    { href: "/transparency", label: dict.footer.transparency },
    { href: "/guides/laser-safety-basics", label: dict.footer.safety },
  ];
  const legalLinks = [
    { href: "/legal", label: dict.footer.legalNotice },
    { href: "/privacy", label: dict.footer.privacy },
    { href: "/cookies", label: dict.footer.cookies },
  ];

  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-semibold text-stone-900 dark:text-stone-100">{dict.meta.siteName}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {dict.footer.blurb}
            </p>
          </div>
          <FooterLinkGroup title={dict.footer.siteLinks} links={siteLinks} locale={locale} />
          <FooterLinkGroup title={dict.footer.trustLinks} links={trustLinks} locale={locale} />
          <FooterLinkGroup title={dict.footer.legalLinks} links={legalLinks} locale={locale} />
        </div>
        <p className="mt-10 border-t border-stone-200 pt-6 text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
          © {new Date().getFullYear()} {dict.meta.siteName} · {dict.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
