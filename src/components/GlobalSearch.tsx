/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/GlobalSearch
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Fuse from "fuse.js";
import Link from "next/link";
import { Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { topics, faqs } from "@/content/site";
import type { Locale } from "@/lib/i18n";

type GlobalSearchProps = {
  locale: Locale;
};

type SearchItem = {
  id: string;
  type: "topic" | "faq";
  title: string;
  summary: string;
  href: string;
};

export function GlobalSearch({ locale }: GlobalSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);


  // Prepare data for Fuse.js
  const searchData = useMemo(() => {
    const items: SearchItem[] = [];

    // Add topics
    topics.forEach((topic) => {
      items.push({
        id: `topic-${topic.slug}`,
        type: "topic",
        title: topic.title[locale],
        summary: topic.summary[locale] + " " + topic.whyItMatters[locale] + " " + topic.steps[locale].join(" "),
        href: `/${locale}/topics/${topic.slug}`,
      });
    });

    // Add FAQs
    faqs.forEach((faq, index) => {
      items.push({
        id: `faq-${index}`,
        type: "faq",
        title: faq.question[locale],
        summary: faq.answer[locale],
        href: `/${locale}/faqs#faq-${index}`,
      });
    });

    return items;
  }, [locale]);

  const fuse = useMemo(
    () =>
      new Fuse(searchData, {
        keys: ["title", "summary"],
        threshold: 0.3,
        ignoreLocation: true,
      }),
    [searchData]
  );

  const results = useMemo(() => {
    if (!query) return [];
    return fuse.search(query).map((result) => result.item).slice(0, 5);
  }, [query, fuse]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      // Lock body scroll
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-sm text-slate-500 hover:text-slate-950 hover:bg-blue-50"
        aria-label="Search"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden sm:inline-block rounded border border-slate-200 bg-slate-50 px-1 text-[10px] font-semibold text-slate-400">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-slate-950/20 backdrop-blur-sm"
              onClick={() => {
                setIsOpen(false);
                setQuery("");
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-950/5 mx-4"
            >
              <div className="flex items-center border-b border-slate-100 px-4">
                <Search className="h-5 w-5 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                className="h-14 w-full bg-transparent px-4 text-slate-900 placeholder:text-slate-400 focus:outline-none"
                placeholder="Search topics and FAQs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                onClick={() => {
                  setIsOpen(false);
                  setQuery("");
                }}
                className="rounded text-xs font-semibold text-slate-500 hover:text-slate-950"
              >
                ESC
              </button>
            </div>

            {results.length > 0 && (
              <ul className="max-h-96 overflow-y-auto p-2">
                {results.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      scroll={item.href.includes("#") ? true : false}
                      onClick={() => {
                        setIsOpen(false);
                        setQuery("");
                      }}
                      className="block rounded-xl px-4 py-3 hover:bg-blue-50"
                    >
                      <div className="flex items-center gap-2">
                        <span className="inline-flex rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          {item.type}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                        {item.summary}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {query && results.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500">
                No results found for &quot;{query}&quot;
              </div>
            )}
          </motion.div>
        </div>
        )}
      </AnimatePresence>
    </>
  );
}
