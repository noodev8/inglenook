import type { DayHours, DayOfWeek, OpeningHours, TimePeriod } from '@/types'

export const WEEK: DayOfWeek[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
]

const SHORT: Record<DayOfWeek, string> = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
}

export const dayName = (day: DayOfWeek) => day[0].toUpperCase() + day.slice(1)
export const dayShort = (day: DayOfWeek) => SHORT[day]

/** "08:30" -> "8:30am", "15:00" -> "3pm", "12:00" -> "12pm" */
export function formatTime(t: string): string {
  const [h, m] = t.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  const hour = h % 12 === 0 ? 12 : h % 12
  return m ? `${hour}:${String(m).padStart(2, '0')}${suffix}` : `${hour}${suffix}`
}

export function formatPeriods(day: Pick<DayHours, 'isClosed' | 'periods'>): string {
  if (day.isClosed || !day.periods?.length) return 'Closed'
  return day.periods.map((p) => `${formatTime(p.open)} – ${formatTime(p.close)}`).join(', ')
}

/** Days in Monday-first order, filling any day missing from the API as closed. */
export function orderedDays(hours: OpeningHours): DayHours[] {
  return WEEK.map(
    (day) => hours.regular.find((d) => d.day === day) || { day, isClosed: true, periods: [] }
  )
}

/** Groups consecutive days with identical hours: [{ days: 'Mon – Fri', times: '8:30am – 3pm' }] */
export function groupedHours(hours: OpeningHours): Array<{ days: string; times: string }> {
  const groups: Array<{ from: DayOfWeek; to: DayOfWeek; times: string }> = []
  for (const day of orderedDays(hours)) {
    const times = formatPeriods(day)
    const last = groups[groups.length - 1]
    if (last && last.times === times) last.to = day.day
    else groups.push({ from: day.day, to: day.day, times })
  }
  return groups.map((g) => ({
    days: g.from === g.to ? dayShort(g.from) : `${dayShort(g.from)} – ${dayShort(g.to)}`,
    times: g.times,
  }))
}

/** True when every day of the week has at least one opening period. */
export const isOpenSevenDays = (hours: OpeningHours) =>
  orderedDays(hours).every((d) => !d.isClosed && d.periods?.length)

// --- "Open now" ------------------------------------------------------------

/** Current day, date and time in Welshpool, whatever the visitor's own time zone. */
export function londonNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      weekday: 'long',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value])
  )
  return {
    day: parts.weekday.toLowerCase() as DayOfWeek,
    isoDate: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  }
}

const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

function periodsFor(hours: OpeningHours, day: DayOfWeek, isoDate?: string): TimePeriod[] {
  const special = isoDate && hours.specialClosures?.find((s) => s.date === isoDate)
  if (special) return special.isClosed ? [] : special.periods || []
  const d = hours.regular.find((r) => r.day === day)
  return d && !d.isClosed ? d.periods || [] : []
}

export interface OpenStatus {
  isOpen: boolean
  /** Short headline, e.g. "Open now" or "Closed" */
  headline: string
  /** Detail, e.g. "until 3pm" or "opens 8:30am tomorrow" */
  detail: string
}

export function openStatus(hours: OpeningHours, now = londonNow()): OpenStatus {
  const today = periodsFor(hours, now.day, now.isoDate)

  const current = today.find((p) => now.minutes >= toMinutes(p.open) && now.minutes < toMinutes(p.close))
  if (current) {
    const minsLeft = toMinutes(current.close) - now.minutes
    return {
      isOpen: true,
      headline: minsLeft <= 30 ? 'Closing soon' : 'Open now',
      detail: `until ${formatTime(current.close)}`,
    }
  }

  const laterToday = today.find((p) => toMinutes(p.open) > now.minutes)
  if (laterToday) {
    return { isOpen: false, headline: 'Closed', detail: `opens ${formatTime(laterToday.open)} today` }
  }

  // Look ahead through the next week for the next opening.
  const startIndex = WEEK.indexOf(now.day)
  for (let i = 1; i <= 7; i++) {
    const day = WEEK[(startIndex + i) % 7]
    const next = periodsFor(hours, day)[0]
    if (next) {
      const when = i === 1 ? 'tomorrow' : dayName(day)
      return { isOpen: false, headline: 'Closed', detail: `opens ${formatTime(next.open)} ${when}` }
    }
  }
  return { isOpen: false, headline: 'Closed', detail: 'check back soon' }
}
