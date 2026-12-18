import { ratings, type Review } from '@/lib/data/reviews'
import { Star } from './Icons'

export function Stars({ score, className = 'h-4 w-4' }: { score: number; className?: string }) {
  return (
    <span className="inline-flex text-yolk-500" aria-label={`${score} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={className} filled={Math.max(0, Math.min(1, score - i))} />
      ))}
    </span>
  )
}

/** Google / Facebook / Tripadvisor scores in a row. */
export function RatingsRow({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const text = tone === 'light' ? 'text-ink' : 'text-cream-50'
  const sub = tone === 'light' ? 'text-ink-muted' : 'text-cream-100/70'
  return (
    <ul className={`grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-4 ${text}`}>
      {ratings.map((r) => (
        <li key={r.source}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3"
          >
            <span className="text-3xl font-bold tracking-tight tabular-nums">{r.score.toFixed(1)}</span>
            <span className="flex flex-col leading-tight">
              <Stars score={r.score} className="h-3.5 w-3.5" />
              <span className={`mt-0.5 text-xs ${sub} group-hover:underline`}>
                {r.count} {r.source}
                <span className="hidden sm:inline"> reviews</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const sourceStyle: Record<Review['source'], string> = {
  Google: 'bg-glass-500/10 text-glass-500',
  Tripadvisor: 'bg-forest-600/10 text-forest-700',
  Facebook: 'bg-glass-500/10 text-glass-500',
}

export function ReviewCard({ review, className = '' }: { review: Review; className?: string }) {
  return (
    <figure
      className={`flex h-full flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-cream-50 p-7 text-ink shadow-[0_1px_0_rgba(22,32,27,0.06),0_20px_40px_-28px_rgba(22,32,27,0.45)] ring-1 ring-ink/5 ${className}`}
    >
      <div>
        <span className="block h-8 font-serif text-6xl leading-none text-yolk-500" aria-hidden>
          “
        </span>
        <blockquote className="mt-2 text-[1.06rem] leading-relaxed text-ink">{review.quote}</blockquote>
      </div>
      <figcaption className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold">{review.name}</span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${sourceStyle[review.source]}`}>
          {review.source} · {review.when}
        </span>
      </figcaption>
    </figure>
  )
}
