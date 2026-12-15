"use client";

import { OPEN_SEARCH_EVENT } from "@/components/search/SearchPalette";

/** Looks like a search field; opens the site search palette (same index as Ctrl K). */
export function OpenSearchButton({
  label,
  placeholder,
  button,
}: {
  label: string;
  placeholder: string;
  button: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}
      aria-label={label}
      className="group flex h-12 w-full items-center gap-2 rounded-md border border-stone-300 bg-stone-50 pl-3.5 text-left text-base text-stone-500 transition hover:border-stone-500 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-400 dark:hover:border-stone-500"
    >
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-4 w-4 shrink-0"
      >
        <circle cx="9" cy="9" r="6" />
        <path d="m14 14 3.5 3.5" strokeLinecap="round" />
      </svg>
      <span className="min-w-0 flex-1 truncate">{placeholder}</span>
      <span className="mr-1 hidden h-10 items-center rounded bg-stone-900 px-4 text-[15px] font-semibold text-white dark:bg-stone-100 dark:text-stone-900 sm:flex">
        {button}
      </span>
    </button>
  );
}
