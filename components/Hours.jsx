import { useEffect, useState } from 'react'
import { statusOf } from './records.js'
import { fill } from '../utils/words.js'
import { placeNow } from '../utils/clock.js'
import { dayLabel, formatTime, statusAt, weekLines } from '../utils/hours.js'

// Opening hours (utils/hours.js) — a section's `yaml:hours` block, or a location's own — in the
// parts a section places: the line about now — "Open now · until 11 PM", "Closed now · opens
// tomorrow at 5 PM" — and the week. Both read the same times, so the hours are written once. A
// location that is not open at all says so instead, in the same line (`LocationNow`), or as a tag in
// a list of them (`StatusTag`).
//
// Only a browser knows the time, so a prerendered page holds the line's place, empty, and the
// browser fills it in and keeps it right every half minute, on the place's own clock. The week is
// there from the first paint, today's line marked once the browser knows which it is. Every word is
// the section's labels', the days' names the page's language's or the block's.

// The status now and every half minute after; null until the browser runs.
function useStatus(hours) {
  const [status, setStatus] = useState(null)
  useEffect(() => {
    if (!hours) return undefined
    const read = () => setStatus(statusAt(hours, placeNow(hours.timezone)))
    read()
    const timer = window.setInterval(read, 30000)
    return () => window.clearInterval(timer)
  }, [hours])
  return status
}

/**
 * The moment now, and every half minute after; null until the browser runs. A list of places reads
 * one clock, rather than one timer for each place.
 */
export function useClock() {
  const [moment, setMoment] = useState(null)
  useEffect(() => {
    const tick = () => setMoment(new Date())
    tick()
    const timer = window.setInterval(tick, 30000)
    return () => window.clearInterval(timer)
  }, [])
  return moment
}

// What the line says: its first words, the state, and the rest, when.
function describe(status, hours, labels, locale) {
  if (status.state === 'open') {
    return {
      state: status.soon ? 'soon' : 'open',
      label: status.soon ? labels.closingSoon : labels.open,
      detail: fill(labels.closes, { time: formatTime(status.closes, locale) }),
    }
  }
  const label = status.dayOff ? labels.closedToday : labels.closed
  if (!status.next) return { state: 'closed', label, detail: '' }
  const { inDays, day, at } = status.next
  const name = inDays === 0 ? labels.today : inDays === 1 ? labels.tomorrow : dayLabel(hours, day, locale)
  return { state: 'closed', label, detail: fill(labels.opens, { day: name, time: formatTime(at, locale) }) }
}

// The dot of each state: open, closing soon, closed now — and a location's own status, when it is
// not open at all (`LocationNow`).
const DOT = {
  open: 'bg-success',
  soon: 'bg-warning',
  closed: 'bg-subtle',
  'opening-soon': 'bg-link',
  'temporarily-closed': 'bg-warning',
}

/**
 * A line about now — `{ state, label, detail }` — a dot of its state before it, in a pill. With no
 * line yet, its place is held, empty.
 */
export function NowPill({ line, className = '' }) {
  return (
    <p
      role="status"
      className={`inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 rounded-[var(--fit-radius-button)] border border-border px-4 py-2 text-[0.95rem] text-body ${line ? '' : 'invisible'} ${className}`}
    >
      {line ? (
        <>
          <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[line.state]}`} />
          <span className="font-bold text-heading">{line.label}</span>
          {line.detail ? <span>{line.detail}</span> : null}
        </>
      ) : null}
    </p>
  )
}

/** The line about now, a dot of its state before it. Its place is held until the browser fills it. */
export function HoursNow({ hours, labels, locale, className = '' }) {
  const status = useStatus(hours)
  if (!hours) return null
  return <NowPill line={status && describe(status, hours, labels, locale)} className={className} />
}

/**
 * The line about now for one place in a list, small and on one line where it fits, at the moment
 * the list's clock gives (`useClock`). Nothing until the browser knows the time.
 */
export function OpenNow({ hours, moment, labels, locale, className = '' }) {
  if (!hours || !moment) return null
  const line = describe(statusAt(hours, placeNow(hours.timezone, moment)), hours, labels, locale)
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 ${className}`}>
      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${DOT[line.state]}`} />
      <span className="font-bold text-heading">{line.label}</span>
      {line.detail ? <span>{line.detail}</span> : null}
    </span>
  )
}

/** The week, a line per day, or per run of days with the same hours; today's is marked. */
export function HoursWeek({ hours, labels, locale, className = '' }) {
  const [today, setToday] = useState(null)
  useEffect(() => {
    if (hours) setToday(placeNow(hours.timezone).day)
  }, [hours])
  if (!hours) return null
  return (
    <dl className={className}>
      {weekLines(hours, locale, labels.closedDay).map((line, i) => {
        const now = today != null && line.days.includes(today)
        return (
          <div
            key={i}
            aria-current={now ? 'date' : undefined}
            className={`flex items-baseline justify-between gap-6 border-b border-border py-2.5 text-[1rem] ${now ? 'font-bold text-heading' : 'text-body'}`}
          >
            <dt>{line.label}</dt>
            <dd className="text-right tabular-nums">{line.times}</dd>
          </div>
        )
      })}
    </dl>
  )
}

// Each status but open: its word among the section's labels, and its tag.
const STATUS = {
  'opening-soon': { word: 'openingSoon', tag: 'fit-tag-on' },
  'temporarily-closed': { word: 'closedForNow', tag: 'fit-tag-soft' },
  closed: { word: 'closedForGood', tag: '' },
}

/** Whether `LocationNow` draws anything: a status other than open, or hours to tell "open now" by. */
export const showsNow = (location, hours) => statusOf(location) !== 'open' || Boolean(hours)

/**
 * The line about now for one location: its status and its note when it is not open — "Opening soon
 * · Opens in April", there from the first paint — else whether it is open right now, by its hours
 * and on its own clock.
 */
export function LocationNow({ location, hours, labels, locale, className = '' }) {
  const status = statusOf(location)
  if (status !== 'open') {
    const line = { state: status === 'closed' ? 'closed' : status, label: labels[STATUS[status].word], detail: String(location.status_note ?? '').trim() }
    return <NowPill line={line} className={className} />
  }
  return hours ? <HoursNow hours={hours} labels={labels} locale={locale} className={className} /> : null
}

/** A status other than open, as a small tag: Opening soon, Closed for now, Closed. */
export function StatusTag({ location, labels, className = '' }) {
  const status = statusOf(location)
  if (status === 'open') return null
  return <span className={`fit-tag ${STATUS[status].tag} ${className}`}>{labels[STATUS[status].word]}</span>
}
