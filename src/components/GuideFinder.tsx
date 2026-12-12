'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';

export interface GuideFinderItem {
  slug: string;
  title: string;
  category: string;
}

/**
 * Internal guide search for the 404 page: filters the site's own published
 * guides by title/category. This is site search only — it never looks up
 * phone numbers, CNICs or people.
 */
export function GuideFinder({ items }: { items: GuideFinderItem[] }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 5);
    return items
      .filter((item) => `${item.title} ${item.category}`.toLowerCase().includes(q))
      .slice(0, 6);
  }, [items, query]);

  return (
    <div className="mx-auto mt-8 max-w-xl text-left">
      <label htmlFor="guide-finder" className="text-sm font-semibold text-foreground">
        Search our guides
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          id="guide-finder"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. block lost SIM, CNIC check, Jazz helpline"
          className="w-full rounded-full border border-border bg-white py-3 pl-10 pr-4 text-sm shadow-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
      </div>
      {results.length > 0 ? (
        <ul className="mt-3 divide-y divide-border/70 rounded-2xl border border-border bg-white shadow-sm">
          {results.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/blog/${item.slug}`}
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span className="font-medium text-foreground">{item.title}</span>
                <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {item.category}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 rounded-2xl border border-border bg-white px-4 py-3 text-sm text-muted-foreground">
          No guide matches &ldquo;{query}&rdquo; yet. Try &ldquo;CNIC&rdquo;, &ldquo;lost SIM&rdquo; or browse the links below.
        </p>
      )}
    </div>
  );
}
