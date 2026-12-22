// Time zones and days: one copy, for the hours and "open now" (hours.js), the timetable
// (sections/Timetable), the notice's last day (sections/Notice/until.js) and the dates of
// events and articles (dates.js). A zone is an IANA name (America/Toronto); a date is `YYYY-MM-DD`;
// a day is `Date#getDay()`'s number, Sunday 0. The names of days, dates and clocks are Intl's, in
// the page's language.
//
// Pure, and nothing here reads the clock but `placeNow` when no moment is handed in, so the rest can
// be asked about any moment. Plain JavaScript with no imports, since hours.js, which a section's
// meta.js reads when the foundation is built, imports it.

/** The days as `Date#getDay()` numbers them; a week line's or a session's `day` is one of these codes. */
export const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

const zones = new Map()

/** A time zone Intl knows, or null. */
export function knownZone(zone) {
  if (!zone || typeof zone !== 'string') return null
  if (!zones.has(zone)) {
    try {
      new Intl.DateTimeFormat('en', { timeZone: zone })
      zones.set(zone, true)
    } catch {
      zones.set(zone, false)
    }
  }
  return zones.get(zone) ? zone : null
}

/** How far a zone's clock is ahead of UTC at a moment, in milliseconds; null for a zone Intl doesn't know. */
export function aheadOf(zone, moment) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    }).formatToParts(new Date(moment))
    const get = (type) => Number(parts.find((part) => part.type === type)?.value)
    return Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second')) - Math.floor(moment / 1000) * 1000
  } catch {
    return null
  }
}

/**
 * The moment a zone's clock shows `wall` (its digits read as if on UTC's clock), in milliseconds; null
 * for a zone Intl doesn't know. A second look settles a time near a change of the clocks.
 */
export function onZone(wall, zone) {
  const first = aheadOf(zone, wall)
  if (first == null) return null
  return wall - (aheadOf(zone, wall - first) ?? first)
}

/** The moment a date and a time of day (minutes, past midnight allowed) are on a clock: a zone's, or the visitor's. */
export function instantOf(zone, date, minutes) {
  const [y, m, d] = date.split('-').map(Number)
  if (!zone) return new Date(y, m - 1, d, 0, minutes).getTime()
  return onZone(Date.UTC(y, m - 1, d, 0, minutes), zone)
}

/**
 * A place's day and time at a moment: its weekday, its minutes past midnight and its date, on its
 * own clock (`timezone`), else the visitor's. An unknown time zone falls back to the visitor's.
 */
export function placeNow(timezone, moment = new Date()) {
  let parts
  try {
    parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(moment)
  } catch {
    return placeNow(undefined, moment)
  }
  const get = (type) => parts.find((part) => part.type === type)?.value
  // The weekday in English is a code here, matched to WEEKDAYS, never shown.
  const day = WEEKDAYS.indexOf(String(get('weekday')).toLowerCase().slice(0, 3))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')), date: `${get('year')}-${get('month')}-${get('day')}` }
}

/** The date `days` after `date` (`YYYY-MM-DD`). */
export function addDays(date, days) {
  const moment = new Date(`${date}T12:00:00Z`)
  moment.setUTCDate(moment.getUTCDate() + days)
  return moment.toISOString().slice(0, 10)
}

/** A date's day of the week, as `Date#getDay()` numbers it. */
export const weekdayOf = (date) => new Date(`${date}T12:00:00Z`).getUTCDay()

/** The date a moment falls on, on a clock: a zone's, or the visitor's. */
export const dateOn = (zone, moment) => placeNow(zone || undefined, new Date(moment)).date

/** A weekday's name in the page's language: 7 January 2024 was a Sunday, day 0. */
export function weekdayName(day, locale) {
  const moment = new Date(Date.UTC(2024, 0, 7 + day, 12))
  try {
    return new Intl.DateTimeFormat(locale || undefined, { weekday: 'long', timeZone: 'UTC' }).format(moment)
  } catch {
    return new Intl.DateTimeFormat(undefined, { weekday: 'long', timeZone: 'UTC' }).format(moment)
  }
}

/** A weekday's name as a heading starts: some languages write it in lower case ("jeudi"). */
export function weekdayHeading(day, locale) {
  const name = weekdayName(day, locale)
  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1)
}

/** A date (`YYYY-MM-DD`) as a visitor reads it, in the page's language: Thursday 26 November, or 26 November. */
export function dateName(date, locale, weekday = true) {
  const [y, m, d] = date.split('-').map(Number)
  const options = { day: 'numeric', month: 'long', timeZone: 'UTC', ...(weekday ? { weekday: 'long' } : {}) }
  try {
    return new Intl.DateTimeFormat(locale || undefined, options).format(new Date(Date.UTC(y, m - 1, d, 12)))
  } catch {
    return date
  }
}

/** A clock's name, the same in summer and winter (PT, CET), in the page's language; else the zone itself. */
export function zoneName(zone, locale) {
  for (const timeZoneName of ['shortGeneric', 'short']) {
    try {
      const parts = new Intl.DateTimeFormat(locale || undefined, { timeZone: zone, timeZoneName }).formatToParts(new Date(Date.UTC(2026, 0, 15, 12)))
      const name = parts.find((part) => part.type === 'timeZoneName')?.value
      if (name) return name
    } catch {
      /* the next form */
    }
  }
  return zone
}

/** The date a weekday next falls on, from a place's day (`placeNow`'s): today when it is that day. */
export const nextDateOn = (now, day) => addDays(now.date, (day - now.day + 7) % 7)
