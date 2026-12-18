'use client'

import { useRef } from 'react'
import type { Review } from '@/lib/data/reviews'
import { ReviewCard } from './Reviews'
import { ArrowRight } from './Icons'

/**
 * Horizontally scrolling row of review cards that bleeds to the edge of the
 * screen, lined up with the page container on the left.
 */
export function ReviewRow({ items }: { items: Review[] }) {
  const row = useRef<HTMLDivElement>(null)

  const scroll = (dir: 1 | -1) => {
    const el = row.current
    if (!el) return
    const card = el.querySelector('figure')
    el.scrollBy({ left: dir * ((card?.clientWidth || 360) + 20), behavior: 'smooth' })
  }

  return (
    <div>
      <div
        ref={row}
        className="snap-row review-row"
        tabIndex={0}
        role="region"
        aria-label="Customer reviews, scroll sideways for more"
      >
        {items.map((r) => (
          <ReviewCard key={r.name + r.quote.slice(0, 24)} review={r} className="w-[85vw] shrink-0 sm:w-[380px]" />
        ))}
      </div>
      <div className="container-x mt-2 flex gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          className="grid h-12 w-12 place-items-center rounded-full border-2 border-forest-800 text-forest-800 transition hover:bg-forest-800 hover:text-cream-50"
          aria-label="Previous reviews"
        >
          <ArrowRight className="h-5 w-5 rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          className="grid h-12 w-12 place-items-center rounded-full bg-forest-800 text-cream-50 transition hover:bg-forest-700"
          aria-label="More reviews"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
