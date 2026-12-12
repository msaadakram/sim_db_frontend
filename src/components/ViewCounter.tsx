'use client';

import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

/** Blog view counter island (keeps the working /api/views feature). */
export function ViewCounter({ slug }: { slug: string }) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const post = await fetch('/api/views', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ slug }),
        });
        if (!post.ok) throw new Error('views post failed');
        const data = (await post.json()) as { views?: number };
        if (active && typeof data.views === 'number') setViews(data.views);
      } catch {
        try {
          const res = await fetch(`/api/views?slug=${encodeURIComponent(slug)}`);
          if (!res.ok) return;
          const data = (await res.json()) as { views?: number };
          if (active && typeof data.views === 'number') setViews(data.views);
        } catch {
          /* counter is non-essential; stay silent */
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  if (views === null) return null;
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`${views} views`}>
      <Eye className="h-4 w-4" aria-hidden="true" />
      {views.toLocaleString()} views
    </span>
  );
}
