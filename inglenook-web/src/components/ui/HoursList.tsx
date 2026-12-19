'use client'

import type { OpeningHours } from '@/types'
import { dayName, formatPeriods, londonNow, orderedDays } from '@/lib/hours'
import { useLondonMinute } from './OpenStatus'

interface HoursListProps {
  hours: OpeningHours
  tone?: 'light' | 'dark'
}

/** Full week of opening hours with today highlighted (in Welshpool time). */
export function HoursList({ hours, tone = 'light' }: HoursListProps) {
  const minute = useLondonMinute()
  const today = minute ? londonNow().day : null

  const rule = tone === 'light' ? 'border-ink/10' : 'border-cream-50/15'
  const highlight = tone === 'light' ? 'bg-yolk-400/30' : 'bg-cream-50/10'

  const notice = hours.specialNotice?.trim()

  return (
    <div>
      {notice && (
        <p
          className={`mb-4 rounded-xl border px-4 py-3 text-[0.95rem] font-semibold ${
            tone === 'light' ? 'border-yolk-400 bg-yolk-400/20' : 'border-yolk-400/60 bg-yolk-400/15'
          }`}
        >
          {notice}
        </p>
      )}
    <dl className="text-[0.98rem]">
      {orderedDays(hours).map((d) => {
        const isToday = d.day === today
        return (
          <div
            key={d.day}
            className={`flex items-baseline justify-between gap-6 border-b ${rule} px-3 py-2.5 last:border-b-0 ${
              isToday ? `${highlight} rounded-xl font-semibold` : ''
            }`}
          >
            <dt>
              {dayName(d.day)}
              {isToday && <span className="ml-2 text-xs font-semibold uppercase tracking-wider opacity-70">Today</span>}
            </dt>
            <dd className="tabular-nums">{formatPeriods(d)}</dd>
          </div>
        )
      })}
    </dl>
    </div>
  )
}
