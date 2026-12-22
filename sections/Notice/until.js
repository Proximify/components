// When a notice stops showing: its `until`, a day or a day and a time, read on one clock, so that up
// to that moment the page a server draws and the page the browser draws show the same notice.
//
//   2026-11-24               through that day: it stops as the 25th begins
//   2026-11-24 18:00         until six that evening
//   2026-11-24T18:00-05:00   until that moment, for every visitor (an offset, or Z, names the clock)
//
// The clock is the notice's `timezone` (America/Toronto), else the visitor's own. A browser knows its
// visitor's clock and a server doesn't, so a server keeps the notice until the last clock on Earth,
// twelve hours behind UTC, has reached the moment: before each visitor's own moment the page it
// draws shows the notice, as the browser does, and after it the browser takes the notice away. With
// a time zone, server and browser end it at the same moment. Pure: no React, and no reading of the
// clock. A zone's arithmetic is the clock's (utils/clock.js).

import { onZone } from '../../utils/clock.js'

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/
const TIMED = /^(\d{4})-(\d{2})-(\d{2})[T\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?\s*(Z|[+-]\d{2}(?::?\d{2})?)?$/i
const OFFSET = /^([+-])(\d{2}):?(\d{2})?$/
const MINUTE = 60000
const LAST_CLOCK = 12 * 60 * MINUTE

/**
 * The moment, in milliseconds, after which a notice no longer shows; null when it shows for as long
 * as it is there: no `until`, or one that is not a date. `server`: drawn where no visitor's clock is
 * known, as in a prerender.
 */
export function endOf(until, timezone, { server = typeof window === 'undefined' } = {}) {
  let text = String(until ?? '').trim()
  // A day that YAML read as a Date comes as its midnight in UTC.
  if (until instanceof Date) {
    if (Number.isNaN(until.getTime())) return null
    text = until.toISOString().endsWith('T00:00:00.000Z') ? until.toISOString().slice(0, 10) : until.toISOString()
  }
  const day = DAY.exec(text)
  const timed = day ? null : TIMED.exec(text)
  if (!day && !timed) return null
  const [, y, mo, d, h = '0', mi = '0', s = '0', offset] = day || timed
  if (+mo < 1 || +mo > 12 || +d < 1 || +d > 31 || +h > 24 || +mi > 59 || +s > 59) return null

  // Its digits as if on UTC's clock; a day ends as the next one begins.
  const wall = day ? Date.UTC(+y, +mo - 1, +d + 1) : Date.UTC(+y, +mo - 1, +d, +h, +mi, +s)
  if (offset) {
    if (/^z$/i.test(offset)) return wall
    const [, sign, hours, minutes = '0'] = OFFSET.exec(offset)
    return wall - (sign === '-' ? -1 : 1) * (+hours * 60 + +minutes) * MINUTE
  }
  const zone = typeof timezone === 'string' && timezone.trim() ? onZone(wall, timezone.trim()) : null
  if (zone != null) return zone
  // The visitor's own clock: the browser's, or on a server the last one to reach the moment.
  if (server) return wall + LAST_CLOCK
  return day ? new Date(+y, +mo - 1, +d + 1).getTime() : new Date(+y, +mo - 1, +d, +h, +mi, +s).getTime()
}
