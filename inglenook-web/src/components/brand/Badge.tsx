import { badgeCafe, badgeCup, badgeRingText } from './badge-paths'

interface BadgeProps {
  className?: string
  /** Disc fill; pass 'none' for a transparent badge */
  disc?: string
  /** Rings, lettering and cup */
  ink?: string
  /** The "Café" script */
  accent?: string
  title?: string
}

/**
 * The Inglenook badge, drawn as vector paths so it is pin-sharp at any size.
 * Standalone files live in /public/brand.
 */
export function Badge({
  className,
  disc = 'var(--color-forest-800)',
  ink = 'var(--color-cream-100)',
  accent = 'var(--color-yolk-500)',
  title = 'The Inglenook Café, Welshpool',
}: BadgeProps) {
  return (
    <svg viewBox="0 0 512 512" className={className} role="img" aria-label={title}>
      {disc !== 'none' && <circle cx="256" cy="256" r="252" fill={disc} />}
      <g fill="none" stroke={ink} strokeWidth="2.5">
        <circle cx="256" cy="256" r="238" />
        <circle cx="256" cy="256" r="182" />
      </g>
      <g fill={ink}>
        <g dangerouslySetInnerHTML={{ __html: badgeRingText }} />
        <circle cx="47" cy="256" r="5" />
        <circle cx="465" cy="256" r="5" />
      </g>
      <path
        d={badgeCup}
        fill="none"
        stroke={ink}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d={badgeCafe} fill={accent} />
    </svg>
  )
}
