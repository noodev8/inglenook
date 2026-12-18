'use client'

import { useSyncExternalStore } from 'react'
import type { OpeningHours } from '@/types'
import { openStatus, londonNow } from '@/lib/hours'

// Re-evaluate once a minute so the pill flips at opening and closing time.
function subscribe(callback: () => void) {
  const id = setInterval(callback, 60_000)
  return () => clearInterval(id)
}
const getMinuteKey = () => {
  const now = londonNow()
  return `${now.isoDate}-${now.minutes}`
}
const getServerKey = () => null

/** Hook: the current London minute, or null while rendering on the server. */
export function useLondonMinute() {
  return useSyncExternalStore(subscribe, getMinuteKey, getServerKey)
}

interface OpenStatusProps {
  hours: OpeningHours
  tone?: 'light' | 'dark'
  className?: string
}

/** "Open now · until 3pm" pill, calculated in Welshpool time. */
export function OpenStatus({ hours, tone = 'light', className = '' }: OpenStatusProps) {
  const minute = useLondonMinute()
  const status = minute ? openStatus(hours) : null

  const surface =
    tone === 'light'
      ? 'bg-cream-50/90 text-ink ring-1 ring-ink/10'
      : 'bg-forest-950/40 text-cream-50 ring-1 ring-cream-50/20'

  return (
    <span
      className={`inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm backdrop-blur ${surface} ${className}`}
      aria-live="polite"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        {status?.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-600 opacity-60" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            !status ? 'bg-ink-muted/40' : status.isOpen ? 'bg-forest-600' : 'bg-berry-500'
          }`}
        />
      </span>
      {status ? (
        <span>
          <strong className="font-semibold">{status.headline}</strong>
          <span className="opacity-75"> · {status.detail}</span>
        </span>
      ) : (
        <span className="opacity-60">Checking today&apos;s hours…</span>
      )}
    </span>
  )
}
