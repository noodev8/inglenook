/**
 * Decorative pieces. The leaf sprig is borrowed from the palm-leaf
 * tablecloths on the Inglenook's outdoor tables.
 */

export function LeafSprig({ className = '' }: { className?: string }) {
  // A curved stem with alternating long, slim leaves.
  const leaves = [
    { t: 0.12, side: 1, len: 70, rot: -28 },
    { t: 0.22, side: -1, len: 78, rot: 30 },
    { t: 0.34, side: 1, len: 86, rot: -24 },
    { t: 0.46, side: -1, len: 90, rot: 26 },
    { t: 0.58, side: 1, len: 88, rot: -20 },
    { t: 0.7, side: -1, len: 80, rot: 22 },
    { t: 0.82, side: 1, len: 66, rot: -16 },
    { t: 0.92, side: -1, len: 50, rot: 14 },
  ]
  // Stem: quadratic curve from (40,380) to (150,20) via (160,220)
  const pt = (t: number) => {
    const x = (1 - t) ** 2 * 40 + 2 * (1 - t) * t * 160 + t ** 2 * 150
    const y = (1 - t) ** 2 * 380 + 2 * (1 - t) * t * 220 + t ** 2 * 20
    return [x, y]
  }
  return (
    <svg viewBox="0 0 220 400" className={className} aria-hidden fill="currentColor">
      <path d="M40 380Q160 220 150 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {leaves.map((l, i) => {
        const [x, y] = pt(l.t)
        const angle = l.side > 0 ? -90 + l.rot - 40 : -90 + l.rot + 40
        return (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${angle})`}
            d={`M0 0C${l.len * 0.3} -${l.len * 0.13} ${l.len * 0.75} -${l.len * 0.1} ${l.len} 0C${l.len * 0.75} ${l.len * 0.1} ${l.len * 0.3} ${l.len * 0.13} 0 0z`}
          />
        )
      })}
    </svg>
  )
}

/** A small hand-drawn sparkle used as a separator. */
export function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2c.6 4.6 2.4 7.4 10 10-7.6 2.6-9.4 5.4-10 10-.6-4.6-2.4-7.4-10-10 7.6-2.6 9.4-5.4 10-10z" />
    </svg>
  )
}

/** Endless scrolling band of words. Pauses for people who prefer less motion. */
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item) => (
        <span key={item} className="flex items-center gap-8 whitespace-nowrap">
          {item}
          <Sparkle className="h-4 w-4 text-yolk-400" />
        </span>
      ))}
    </div>
  )
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row}
        <div aria-hidden className="flex">{row}</div>
      </div>
    </div>
  )
}
