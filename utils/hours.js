// Opening hours, read two ways: the week as a visitor reads it, and whether the place is open right
// now, on its own clock. They come from one of two places, read into one shape (`readHours`):
//
// - a section's `yaml:hours` block, which a contact section (sections/Contact) takes when it shows
//   no location:
//
//     timezone: America/Toronto        # the place's clock; without it, the visitor's
//     week:                            # a line per day, in the order the week is shown
//       - { day: mon }                 # no hours: closed that day
//       - { day: tue, open: ['17:00-23:00'] }
//       - { day: fri, open: ['11:30-14:30', '17:00-01:00'] }   # past midnight: 1 a.m.
//     closed: ['2026-12-25']           # days off, whatever the week says
//
// - a `@std/location` record: its `hours` holds the same `week` and `closed`, and its `timezone`
//   sits beside them, among the record's fields (`locationHours`).
//
// A day is named in the page's language by Intl, or by the line's own `name` when its author gives
// one. The times are written by Intl too ("5 – 11 PM", "17 h"); every other word is the section's
// labels. `day` is a code, never shown. Nothing here reads the clock: what time it is at a place is
// `placeNow`'s (clock.js), so the rest can be asked about any moment.
//
// Plain JavaScript, importing only clock.js, which has no imports, since a section's meta.js reads
// HOURS_FIELDS when the foundation is built.

import { WEEKDAYS, addDays, weekdayName } from './clock.js'

/**
 * The block as a section type's meta.js declares it (`data: { hours: HOURS_FIELDS }`): the fields
 * an editor shows as a form. The codes and the times are not words, so they are not translated.
 */
export const HOURS_FIELDS = {
  timezone: {
    type: 'string',
    label: 'Your time zone',
    description: 'Such as America/Toronto or Europe/Paris, so “open now” is right for a visitor in another one. Left empty, the visitor’s own clock.',
    translatable: false,
  },
  week: {
    type: 'object',
    many: true,
    label: 'The week',
    description: 'A line per day, in the order you show them. Days next to each other with the same hours share a line.',
    fields: {
      day: {
        type: 'string',
        label: 'Day',
        translatable: false,
        enum: [
          { value: 'mon', label: 'Monday' },
          { value: 'tue', label: 'Tuesday' },
          { value: 'wed', label: 'Wednesday' },
          { value: 'thu', label: 'Thursday' },
          { value: 'fri', label: 'Friday' },
          { value: 'sat', label: 'Saturday' },
          { value: 'sun', label: 'Sunday' },
        ],
      },
      name: {
        type: 'string',
        label: 'The day’s name, if not the usual one',
        description: 'Left empty, the day’s name in the page’s language.',
      },
      open: {
        type: 'string',
        many: true,
        label: 'Open',
        description: 'From and to on a 24-hour clock, such as 17:00-23:00; a second line for a second service. A close past midnight, such as 17:00-01:00, ends the next morning. No line: closed that day.',
        translatable: false,
      },
    },
  },
  closed: {
    type: 'date',
    many: true,
    label: 'Days you are closed',
    description: 'Holidays and days off, whatever the week says.',
  },
}

const DAY_MINUTES = 24 * 60

// "17:00" → 1020, "24:00" → 1440; null when it is not a time.
function minutesOf(text) {
  const match = String(text ?? '').trim().match(/^(\d{1,2})(?:[:h.](\d{2}))?$/)
  if (!match) return null
  const hours = Number(match[1])
  const minutes = Number(match[2] || 0)
  if (hours > 24 || minutes > 59 || (hours === 24 && minutes > 0)) return null
  return hours * 60 + minutes
}

// "17:00-23:00" → { open: 1020, close: 1380 }; a close at or before the open runs past midnight.
export function spanOf(text) {
  const [from, to] = String(text ?? '').split(/\s*[-–—]\s*|\s+to\s+/)
  const open = minutesOf(from)
  let close = minutesOf(to)
  if (open == null || close == null) return null
  if (close <= open) close += DAY_MINUTES
  return { open, close }
}

// A date as `YYYY-MM-DD`, from what YAML hands over: a string, or a Date when it read a bare date.
function dayKey(value) {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? '' : value.toISOString().slice(0, 10)
  return String(value ?? '').trim().slice(0, 10)
}

/**
 * The block, made sure of: each week line with its day's number, its own name if it has one, and
 * its spans (sorted, the unreadable left out), in the author's order; the days off as
 * `YYYY-MM-DD`. Null when no line names a day, so a section without hours draws none.
 */
export function readHours(block) {
  if (!block || typeof block !== 'object') return null
  const week = (Array.isArray(block.week) ? block.week : [])
    .map((line) => {
      const day = WEEKDAYS.indexOf(String(line?.day ?? '').trim().toLowerCase().slice(0, 3))
      if (day < 0) return null
      const open = Array.isArray(line.open) ? line.open : line.open ? [line.open] : []
      const spans = open.map(spanOf).filter(Boolean).sort((a, b) => a.open - b.open)
      return { day, name: String(line.name ?? '').trim(), spans }
    })
    .filter(Boolean)
  if (week.length === 0) return null
  const closed = (Array.isArray(block.closed) ? block.closed : block.closed ? [block.closed] : []).map(dayKey).filter(Boolean)
  const timezone = typeof block.timezone === 'string' && block.timezone.trim() ? block.timezone.trim() : undefined
  return { timezone, week, closed }
}

/**
 * A `@std/location` record's hours, in the same shape: its `hours.week` and `hours.closed`, on its
 * own clock, the record's `timezone`. Takes the record as a list carries it (its brief's fields) or
 * whole (`{ brief, body }`). Null when no line names a day, as for a block.
 */
export function locationHours(location) {
  const fields = location?.brief && typeof location.brief === 'object' ? location.brief : location
  if (!fields || typeof fields !== 'object') return null
  const hours = fields.hours && typeof fields.hours === 'object' ? fields.hours : {}
  return readHours({ timezone: fields.timezone, week: hours.week, closed: hours.closed })
}

/**
 * Open or closed at `now` (`placeNow`): `{ state: 'open', closes, soon }`, where `closes` is minutes
 * past midnight and `soon` is the last hour; or `{ state: 'closed', dayOff, next }`, where `dayOff`
 * says today is one of the days off and `next` is when it opens again — `{ inDays, day, at }`, within
 * a week, or null when the week has no hours. A span past midnight keeps the place open into the
 * next morning, unless that morning is a day off.
 */
export function statusAt(hours, now) {
  const spans = (day) => hours.week.filter((line) => line.day === day).flatMap((line) => line.spans)
  const off = (date) => hours.closed.includes(date)
  const dayOff = off(now.date)

  if (!dayOff) {
    for (const span of spans(now.day)) {
      if (now.minutes >= span.open && now.minutes < span.close) {
        return { state: 'open', closes: span.close % DAY_MINUTES, soon: span.close - now.minutes <= 60 }
      }
    }
  }
  // Last night's late span, which a day off this morning does not cut short.
  const yesterday = (now.day + 6) % 7
  if (!off(addDays(now.date, -1))) {
    for (const span of spans(yesterday)) {
      if (span.close > DAY_MINUTES && now.minutes < span.close - DAY_MINUTES) {
        return { state: 'open', closes: span.close - DAY_MINUTES, soon: span.close - DAY_MINUTES - now.minutes <= 60 }
      }
    }
  }

  for (let inDays = 0; inDays <= 7; inDays++) {
    const day = (now.day + inDays) % 7
    if (off(addDays(now.date, inDays))) continue
    const later = spans(day).find((span) => inDays > 0 || span.open > now.minutes)
    if (later) return { state: 'closed', dayOff, next: { inDays, day, at: later.open } }
  }
  return { state: 'closed', dayOff, next: null }
}

/** A day as the week names it: its line's own name, else the page's language's. */
export function dayLabel(hours, day, locale) {
  return hours.week.find((line) => line.day === day && line.name)?.name || weekdayName(day, locale)
}

// Whether the page's language reads the time on a 12-hour clock ("5 PM") or a 24-hour one ("17 h").
function twelveHour(locale) {
  try {
    const cycle = new Intl.DateTimeFormat(locale || undefined, { hour: 'numeric' }).resolvedOptions().hourCycle
    return cycle === 'h12' || cycle === 'h11'
  } catch {
    return false
  }
}

// A time's parts as Intl writes them in the page's language, with its minutes or without.
function timeParts(minutes, locale, minute) {
  const moment = new Date(Date.UTC(2000, 0, 1, Math.floor(minutes / 60), minutes % 60))
  const options = { hour: 'numeric', timeZone: 'UTC', ...(minute ? { minute: '2-digit' } : {}) }
  try {
    return new Intl.DateTimeFormat(locale || undefined, options).formatToParts(moment)
  } catch {
    return new Intl.DateTimeFormat(undefined, options).formatToParts(moment)
  }
}

// Whether a time's parts say they are a time: a day period ("PM") or a word after the hour ("h",
// "Uhr", "時"). A 24-hour hour alone in some languages is a bare number ("17").
const saysTime = (parts) => parts.some((part) => part.type === 'dayPeriod' || (part.type === 'literal' && /\p{L}/u.test(part.value)))

// The parts as text, the hour without the zero a 24-hour pattern pads it with: "06 h" is "6 h".
const written = (parts) => parts.map((part) => (part.type === 'hour' ? part.value.replace(/^0(?=\d)/, '') : part.value)).join('')

/**
 * A time of day in the page's language: "5 PM", "5:30 PM", "17 h", "17 h 30", "17:30". Its
 * minutes show when it has some, or when `minute` asks for them, so both ends of a span agree. An
 * hour alone that would read as a bare number ("17") takes its minutes ("17:00").
 */
export function formatTime(minutes, locale, { minute } = {}) {
  const at = ((minutes % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES
  const showMinutes = minute ?? at % 60 !== 0
  const parts = timeParts(at, locale, showMinutes)
  return written(showMinutes || saysTime(parts) ? parts : timeParts(at, locale, true))
}

/**
 * A span in the page's language. On a 12-hour clock, a span within a day as Intl writes a range,
 * sharing what both ends share ("5 – 11 PM"); else end by end ("5 PM – 1 AM"). On a 24-hour clock,
 * always end by end, each written as a time ("6 h – 21 h"): Intl's ranges there can drop the word
 * that says it is a time ("06 – 21" in French), and differ from one browser to the next. Where a
 * time with minutes says them in words ("21 h 30"), each end shows its own ("6 h – 21 h 30"); where
 * it says them in digits ("21:30"), both ends do, so they agree ("6:00 – 21:30"), and so do the
 * other spans of its day when `minute` says one of them has some ("8:30 – 12:00, 17:00 – 1:00").
 */
export function formatSpan(span, locale, { minute: anyMinutes } = {}) {
  if (twelveHour(locale)) {
    if (span.close < DAY_MINUTES) {
      const at = (minutes) => new Date(Date.UTC(2000, 0, 1, Math.floor(minutes / 60) % 24, minutes % 60))
      const minutes = span.open % 60 || span.close % 60 ? { minute: '2-digit' } : {}
      try {
        return new Intl.DateTimeFormat(locale || undefined, { hour: 'numeric', timeZone: 'UTC', ...minutes }).formatRange(at(span.open), at(span.close))
      } catch {
        /* written end by end, below */
      }
    }
    return `${formatTime(span.open, locale)} – ${formatTime(span.close, locale)}`
  }
  const minute = anyMinutes || span.open % 60 !== 0 || span.close % 60 !== 0
  const eachItsOwn = minute && saysTime(timeParts(span.open % 60 ? span.open : span.close, locale, true))
  const end = (at) => formatTime(at, locale, eachItsOwn ? {} : { minute })
  return `${end(span.open)} – ${end(span.close)}`
}

/**
 * The week as a visitor reads it: the author's lines in their order, the days that follow one
 * another with the same hours joined into one line ("Tuesday – Thursday"), each with its days'
 * numbers, so today's can be marked. A day with no hours reads as `closedWord`.
 */
export function weekLines(hours, locale, closedWord) {
  const lines = []
  for (const line of hours.week) {
    const minute = line.spans.some((span) => span.open % 60 !== 0 || span.close % 60 !== 0)
    const times = line.spans.length ? line.spans.map((span) => formatSpan(span, locale, { minute })).join(', ') : closedWord
    const name = line.name || weekdayName(line.day, locale)
    const last = lines.at(-1)
    if (last && last.times === times && (last.days.at(-1) + 1) % 7 === line.day) {
      last.days.push(line.day)
      last.until = name
    } else {
      lines.push({ days: [line.day], from: name, until: null, times })
    }
  }
  return lines.map(({ days, from, until, times }) => ({ days, label: until ? `${from} – ${until}` : from, times }))
}
