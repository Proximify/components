// Dates come from content (a record's date), never from the clock, so a page renders the same in
// the build and in the browser. Intl writes them in the page's language, and always on the event's
// own clock — in its record's `timezone` — never on the visitor's: a visitor in Tokyo reads the
// times a visitor next door to the event reads.
//
// A value is one of:
// - a day, `2027-05-14`: no time and no zone;
// - a date and time with its offset (RFC 3339), `2027-05-14T16:00:00-04:00`: shown in the record's
//   `timezone` when it has one, else on the clock it was written with;
// - a date and time without one, `2027-05-14T16:00`: the time on the event's clock, as written.
import { knownZone } from './clock.js'

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/
const TIMED = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?(Z|[+-]\d{2}:?\d{2})?$/i

// A value as the Date to format and the zone to format it in. `timed`: it has a time of day.
// `named`: the zone is one a visitor can be told — the record's own, or UTC for a time written so.
function moment(value, timeZone) {
  if (!value) return null
  const text = String(value).trim()
  const day = DAY.exec(text)
  if (day) return { date: new Date(Date.UTC(+day[1], day[2] - 1, +day[3], 12)), zone: 'UTC', timed: false, named: false }
  const at = TIMED.exec(text)
  const zone = knownZone(timeZone)
  if (!at) {
    const date = new Date(text)
    return Number.isNaN(date.getTime()) ? null : { date, zone: zone || 'UTC', timed: true, named: true }
  }
  const [, y, mo, d, h, mi, s = '0', offset] = at
  if (offset && (zone || /^z$/i.test(offset))) {
    const date = new Date(text.replace(' ', 'T'))
    if (!Number.isNaN(date.getTime())) return { date, zone: zone || 'UTC', timed: true, named: true }
  }
  // On the clock it was written with: its own digits, read as they are.
  return { date: new Date(Date.UTC(+y, mo - 1, +d, +h, +mi, +s)), zone: 'UTC', timed: true, named: false }
}

const format = (locale, options, zone) => new Intl.DateTimeFormat(locale, { ...options, timeZone: zone })
const dayOf = (m) => format('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }, m.zone).format(m.date)
const canRange = typeof Intl.DateTimeFormat.prototype.formatRangeToParts === 'function'

// A time keeps its day period on its line: "5:00 PM" never ends one line with "5:00" and starts the
// next with "PM", in a language that puts the period after the time or before it (오후 5:00). Only a
// space between the two is held; a range's dash and a date's words still let a line break.
function whole(parts) {
  return parts
    .map((part, i) => {
      const held = part.type === 'literal' && /^[\s\u202f]+$/.test(part.value) && (parts[i - 1]?.type === 'dayPeriod' || parts[i + 1]?.type === 'dayPeriod')
      return held ? '\u00a0' : part.value
    })
    .join('')
}

const written = (formatter, date) => whole(formatter.formatToParts(date))

function range(a, b, locale, options) {
  const first = format(locale, options, a.zone)
  if (a.zone === b.zone && canRange) return whole(first.formatRangeToParts(a.date, b.date))
  return `${written(first, a.date)} – ${written(format(locale, options, b.zone), b.date)}`
}

export function longDate(value, locale, timeZone) {
  const m = moment(value, timeZone)
  if (!m) return value ? String(value) : ''
  return format(locale, { year: 'numeric', month: 'long', day: 'numeric' }, m.zone).format(m.date)
}

export function monthYear(value, locale, timeZone) {
  const m = moment(value, timeZone)
  if (!m) return value ? String(value) : ''
  return format(locale, { year: 'numeric', month: 'long' }, m.zone).format(m.date)
}

// A day and, when the value has one, its time: "April 1, 2027 at 5:00 PM".
export function dateTime(value, locale, timeZone) {
  const m = moment(value, timeZone)
  if (!m) return value ? String(value) : ''
  const time = m.timed ? { hour: 'numeric', minute: '2-digit' } : {}
  return written(format(locale, { year: 'numeric', month: 'long', day: 'numeric', ...time }, m.zone), m.date)
}

// The day of the month and the short month, for a date stamp: { day: '14', month: 'Mar' }.
export function stamp(value, locale, timeZone) {
  const m = moment(value, timeZone)
  if (!m) return null
  return {
    day: format(locale, { day: 'numeric' }, m.zone).format(m.date),
    month: format(locale, { month: 'short' }, m.zone).format(m.date).replace('.', ''),
  }
}

export function dateRange(starts, ends, locale, timeZone) {
  const a = moment(starts, timeZone)
  if (!a) return starts ? String(starts) : ''
  const b = moment(ends, timeZone)
  if (!b || dayOf(a) === dayOf(b)) return longDate(starts, locale, timeZone)
  return range(a, b, locale, { year: 'numeric', month: 'long', day: 'numeric' })
}

// When an event starts and ends, to the minute: "Fri, May 14, 4:00 PM – Mon, May 17, 11:00 AM",
// or one day's "Sat, Jan 23, 9:00 AM – 5:00 PM". Empty when the start has no time. `named` adds
// the zone's name (EDT, UTC−4), for an event a visitor joins from wherever they are.
export function timeRange(starts, ends, locale, timeZone, { named = false } = {}) {
  const a = moment(starts, timeZone)
  if (!a?.timed) return ''
  const b = moment(ends, timeZone)
  const options = { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', ...(named && a.named ? { timeZoneName: 'short' } : {}) }
  if (!b?.timed) return written(format(locale, options, a.zone), a.date)
  return range(a, b, locale, options)
}

// The moment a value names, for putting events in order.
export function instant(value, timeZone) {
  return moment(value, timeZone)?.date.getTime() ?? Number.POSITIVE_INFINITY
}

// ─── The months and years a piece of work ran ────────────────────────────────
// A project's dates as its record writes them: a day (2024-09-30), a month (2024-09) or a year
// (2024), shown as the month or the year they name, in the page's language.

/** A date as written, as the month it names, or the year alone: `{ date, year }`, or null. */
export function monthOf(value) {
  if (!value) return null
  const written = /^(\d{4})(?:-(\d{1,2}))?/.exec(String(value).trim())
  if (written) return { date: new Date(Date.UTC(Number(written[1]), written[2] ? Number(written[2]) - 1 : 6, 15)), year: !written[2] }
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : { date, year: false }
}

/** How a month, or a year alone (`year`), is written in the page's language. */
export function monthFormat(locale, year) {
  try {
    return new Intl.DateTimeFormat(locale || undefined, year ? { year: 'numeric', timeZone: 'UTC' } : { year: 'numeric', month: 'long', timeZone: 'UTC' })
  } catch {
    return new Intl.DateTimeFormat(undefined, { year: 'numeric', timeZone: 'UTC' })
  }
}

/** From one month to another (`monthOf`'s), in the page's language: "March – September 2024". */
export function monthRange(start, end, locale) {
  const format = monthFormat(locale, start.year || end.year)
  if (typeof format.formatRange === 'function') return format.formatRange(start.date, end.date)
  return `${format.format(start.date)} – ${format.format(end.date)}`
}

/** A year in the page's language, from a date as written: 2024-09-30 is 2024. Anything else as written. */
export function yearOf(value, locale) {
  if (!value) return ''
  const written = /^(\d{4})(?:-|$)/.exec(String(value).trim())
  const date = written ? new Date(Date.UTC(Number(written[1]), 6, 1)) : new Date(value)
  if (Number.isNaN(date.getTime())) return typeof value === 'string' ? value.trim() : typeof value === 'number' ? String(value) : ''
  try {
    return new Intl.DateTimeFormat(locale || undefined, { year: 'numeric', timeZone: 'UTC' }).format(date)
  } catch {
    return String(date.getUTCFullYear())
  }
}
