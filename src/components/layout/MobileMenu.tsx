"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Menu button and panel for screens too narrow for the header links. */
export function MobileMenu({
  links,
  openLabel,
  closeLabel,
}: {
  links: { href: string; label: string }[];
  openLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the panel once a link has taken the visitor to another page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-stone-800 transition hover:bg-stone-100 dark:text-stone-100 dark:hover:bg-stone-800 lg:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label={openLabel}
          className="absolute inset-x-0 top-full border-b border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-950 lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-4 py-1 sm:px-6">
            {links.map((link) => (
              <li key={link.href} className="border-b border-stone-200 last:border-0 dark:border-stone-800">
                <Link
                  href={link.href}
                  className="block py-3 text-[17px] text-stone-900 hover:text-amber-700 dark:text-stone-100 dark:hover:text-amber-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
