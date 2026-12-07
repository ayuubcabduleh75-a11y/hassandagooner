"use client";

import React, { useState } from "react";
import { Resource, ResourceStatus, PricingTier } from "@/data/resources";
import {
  BookmarkIcon,
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  ShieldCheckIcon,
  StarIcon,
} from "./Icons";

interface ResourceCardProps {
  resource: Resource;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onSelectTag: (tag: string) => void;
  activeTag: string | null;
}

const STATUS_STYLES: Record<ResourceStatus, string> = {
  Essential: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Popular: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  Verified: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  New: "bg-violet-500/15 text-violet-300 border-violet-500/30",
};

const PRICING_STYLES: Record<PricingTier, string> = {
  Free: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
  "Open Source": "text-cyan-300 bg-cyan-500/10 border-cyan-500/20",
  Freemium: "text-slate-300 bg-slate-800/80 border-slate-700/80",
  Paid: "text-amber-300 bg-amber-500/10 border-amber-500/20",
};

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ResourceCard({
  resource,
  isBookmarked,
  onToggleBookmark,
  onSelectTag,
  activeTag,
}: ResourceCardProps) {
  const [copied, setCopied] = useState(false);
  const hostname = getHostname(resource.url);
  const monogram = resource.name.slice(0, 2).toUpperCase();

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(resource.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#111622]/90 p-4 transition-all duration-200 hover:border-amber-500/40 hover:bg-[#151c2c] hover:shadow-lg hover:shadow-black/30">
      <div>
        {/* Top Row: Monogram + Title + Actions */}
        <div className="flex items-start justify-between gap-3">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-3 focus:outline-none"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 font-mono text-xs font-bold tracking-wider text-amber-400 transition-colors group-hover:border-amber-500/40 group-hover:bg-amber-500/10">
              {monogram}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-sm font-semibold text-slate-100 transition-colors group-hover:text-amber-300">
                  {resource.name}
                </h3>
                <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-400" />
              </div>
              <p className="truncate font-mono text-[11px] text-slate-500">
                {hostname}
              </p>
            </div>
          </a>

          {/* Quick Actions */}
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={handleCopy}
              title={copied ? "Copied URL" : "Copy URL"}
              aria-label={`Copy URL for ${resource.name}`}
              className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
            >
              {copied ? (
                <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <CopyIcon className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(resource.id)}
              title={isBookmarked ? "Remove bookmark" : "Save bookmark"}
              aria-label={
                isBookmarked
                  ? `Remove ${resource.name} from bookmarks`
                  : `Bookmark ${resource.name}`
              }
              className={`rounded-md p-1.5 transition-colors ${
                isBookmarked
                  ? "bg-amber-500/15 text-amber-400 hover:bg-amber-500/25"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
              }`}
            >
              <BookmarkIcon className="h-3.5 w-3.5" filled={isBookmarked} />
            </button>
          </div>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-400">
          {resource.description}
        </p>
      </div>

      {/* Footer: Badges + Rating + Tags */}
      <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-800/70 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${STATUS_STYLES[resource.status]}`}
            >
              {resource.status === "Verified" && (
                <ShieldCheckIcon className="h-3 w-3" />
              )}
              {resource.status}
            </span>
            <span
              className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${PRICING_STYLES[resource.pricing]}`}
            >
              {resource.pricing}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-amber-400">
            <StarIcon className="h-3 w-3" />
            {resource.rating.toFixed(1)}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {resource.tags.map((tag) => {
            const isActive = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectTag(isActive ? "" : tag)}
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                  isActive
                    ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40"
                    : "bg-slate-800/80 text-slate-400 hover:bg-slate-700/80 hover:text-slate-200"
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
