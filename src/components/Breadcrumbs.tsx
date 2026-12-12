import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getCanonicalUrl } from '@/lib/site-url';
import { generateBreadcrumbSchema } from '@/lib/generate-meta';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

/**
 * Visible breadcrumbs + BreadcrumbList JSON-LD (Phase 3).
 * Items are path segments; the last item is the current page (not a link).
 */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  if (!items.length) return null;
  const schema = generateBreadcrumbSchema(
    items.map((item) => ({ name: item.name, url: getCanonicalUrl(item.href) }))
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-4xl px-4 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1">
                {index > 0 ? <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" aria-hidden="true" /> : null}
                {isLast ? (
                  <span aria-current="page" className="font-medium text-foreground">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="underline-offset-4 transition hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
