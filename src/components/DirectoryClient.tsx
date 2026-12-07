"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CATEGORIES, Category } from "@/data/resources";
import {
  BookmarkIcon,
  CloseIcon,
  CompassIcon,
  ExternalLinkIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "./Icons";

const BOOKMARKS_KEY = "devlist-bookmarks-v1";
const BOOKMARKS_EVENT = "devlist-bookmarks-change";

function subscribeToBookmarks(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(BOOKMARKS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BOOKMARKS_EVENT, callback);
  };
}

function getBookmarksSnapshot(): string {
  try {
    return localStorage.getItem(BOOKMARKS_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getBookmarksServerSnapshot(): string {
  return "[]";
}

export function DirectoryClient() {
  const [search, setSearch] = useState("");
  const [bookmarksOnly, setBookmarksOnly] = useState(false);

  const bookmarksJson = useSyncExternalStore(
    subscribeToBookmarks,
    getBookmarksSnapshot,
    getBookmarksServerSnapshot
  );

  const bookmarks = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(bookmarksJson);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  }, [bookmarksJson]);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcuts: "/" or Cmd/Ctrl+K to focus search, Esc to clear
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT";

      if ((e.key === "/" && !isTyping) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape" && document.activeElement === searchInputRef.current) {
        if (search) {
          setSearch("");
        } else {
          searchInputRef.current?.blur();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [search]);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    return CATEGORIES.filter((cat) => {
      if (query) {
        const haystack = [cat.name, cat.description, ...cat.id.split("-")].join(" ").toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [search]);

  const resetFilters = () => {
    setSearch("");
    setBookmarksOnly(false);
  };

  const hasActiveFilters = search.trim() !== "" || bookmarksOnly;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090c12]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <CompassIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-slate-100">
                  hassandagooner
                </span>
                <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  Index
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-400 sm:block">
                Explore World Of Piracy
              </p>
            </div>
          </button>

          {/* Search Input */}
          <div className="order-3 w-full sm:order-2 sm:max-w-md sm:flex-1">
            <div className="relative flex items-center">
              <SearchIcon className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search categories..."
                aria-label="Search categories"
                className="w-full rounded-lg border border-slate-800 bg-[#111622] py-2 pl-9 pr-16 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/30"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-2.5 hidden rounded border border-slate-700 bg-slate-800/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block">
                  /
                </kbd>
              )}
            </div>
          </div>

          {/* Bookmarks Toggle */}
          <div className="order-2 flex items-center gap-2 sm:order-3">
            <button
              type="button"
              onClick={() => setBookmarksOnly((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                bookmarksOnly
                  ? "border-amber-500/50 bg-amber-500/15 text-amber-300"
                  : "border-slate-800 bg-[#111622] text-slate-300 hover:border-slate-700 hover:text-slate-100"
              }`}
            >
              <BookmarkIcon className="h-3.5 w-3.5" filled={bookmarksOnly} />
              <span>Bookmarks</span>
              <span className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                {bookmarks.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {/* Hero / Notice Banner */}
        <section className="mb-8 rounded-xl border border-slate-800/90 bg-gradient-to-r from-[#111622] via-[#131a29] to-[#111622] p-6 sm:p-8 text-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheckIcon className="h-3.5 w-3.5" />
              <span>Ahoy, Mateys! Explore the world of piracy.</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl lg:text-4xl">
              YarrList - The Ultimate Directory
            </h1>
            <p className="max-w-2xl mx-auto text-sm leading-relaxed text-slate-400 sm:text-base">
              Your treasure map to free streaming, downloads, and privacy tools. Be sure to use AdBlock and VPN if needed.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              <a
                href="https://piradex.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0b0e14]/80 px-4 py-2.5 text-center hover:border-amber-500/50 hover:bg-amber-500/10 transition-colors"
              >
                <div className="font-mono text-base font-bold text-amber-400">Piradex</div>
                <div className="text-[10px] text-slate-400">Backup / Wiki</div>
              </a>
            </div>
          </div>
        </section>

        {/* Category Grid - Large Cards like yarrlist.net */}
        <div className="space-y-6">
          {filteredCategories.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-[#0d111a]/60 px-6 py-16 text-center">
              <p className="text-sm font-semibold text-slate-200">No matching categories found</p>
              <p className="mt-1 max-w-md text-xs text-slate-400">Try clearing your search query.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/15 px-4 py-2 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/25"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>

        {/* Footer Links */}
        <section className="mt-12 rounded-xl border border-slate-800/90 bg-[#111622] p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">Backups & Mirrors</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { name: "yarrlist.xyz", href: "https://yarrlist.xyz/" },
              { name: "yarrlist.icu", href: "https://yarrlist.icu/" },
              { name: "ahoylist.net", href: "https://ahoylist.net/" },
              { name: "yarlist.org", href: "https://yarlist.org/" },
            ].map((mirror) => (
              <a
                key={mirror.name}
                href={mirror.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0b0e14]/80 px-3 py-1.5 text-xs font-mono text-slate-300 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-300 transition-colors"
              >
                {mirror.name}
                <ExternalLinkIcon className="h-3 w-3" />
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-800/80 bg-[#070a0f] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>
            <span className="font-semibold text-slate-300">hassandagooner</span> — Explore World Of Piracy.
          </p>
          <p className="font-mono text-[11px]">
            Press <span className="text-slate-300">/</span> to search ·{" "}
            <span className="text-slate-300">Esc</span> to clear
          </p>
        </div>
      </footer>
    </div>
  );
}

// Category Card Component - Large clickable cards like yarrlist.net
function CategoryCard({ category }: { category: Category }) {
  return (
    <a
      href={category.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex flex-col items-center justify-center rounded-xl border p-6 text-center transition-all duration-200 hover:border-amber-500/40 hover:bg-[#151c2c] hover:shadow-lg hover:shadow-black/30 ${category.accent}`}
    >
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900/50 text-3xl sm:h-16 sm:w-16 sm:text-4xl">
        {category.icon}
      </div>
      <h3 className="mb-1.5 text-base font-semibold text-slate-100 group-hover:text-amber-300 sm:text-lg">
        {category.name}
      </h3>
      <p className="text-xs text-slate-400 line-clamp-2">{category.description}</p>
      <ExternalLinkIcon className="mt-3 h-4 w-4 opacity-0 text-slate-500 transition-all group-hover:opacity-100 group-hover:text-amber-400 group-hover:translate-x-1" />
    </a>
  );
}