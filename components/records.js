import { getSocialPlatform } from '@uniweb/kit'
import { WEEKDAYS, knownZone } from '../utils/clock.js'
import { timeRange } from '../utils/dates.js'
import { spanOf } from '../utils/hours.js'

// The records the sections show, each standard type read once into plain values: a person, an
// article, a service, a product, a location, a project, an event, a testimonial and a session. A
// record's fields are plain text, so what comes out is drawn as text, never as markup; a rich-text
// field (an article's body, a service's description) comes out as the document kit's Render draws.
//
// A list carries each record's brief, its fields at the top; a section that asks for one whole gets
// `{ brief, body }`. Every reader takes either.

// ─── The helpers every reader uses ───────────────────────────────────────────

/** A field as the text it holds: a string trimmed, a number written out, anything else nothing. */
export const text = (value) => (typeof value === 'string' ? value.trim() : typeof value === 'number' ? String(value) : '')

/** A field that holds a list, or none. */
export const list = (value) => (Array.isArray(value) ? value : [])

/**
 * A picture field as an `<img>` and kit take it: `{ url, alt, width, height }`, from an address or
 * from the record's image; null when it holds none.
 */
export function pictureOf(value) {
  if (!value) return null
  if (typeof value === 'string') return value.trim() ? { url: value.trim() } : null
  const url = value.url || value.src
  return url ? { url, alt: text(value.alt), width: value.width, height: value.height } : null
}

/** A picture field's address alone, or null. */
export const imageUrl = (value) => pictureOf(value)?.url ?? null

/**
 * A file field's address: as written (a path, or the address of a file elsewhere), or a file
 * uploaded in the app, `{ url, name, mime, size }`; '' when it holds none.
 */
export const fileUrl = (value) =>
  typeof value === 'string' ? value.trim() : typeof value?.url === 'string' ? value.url.trim() : ''

/** A name with its case and accents set aside, as people match names: "Mont-Lueur" is "mont-lueur". */
export const foldCase = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase()

/** A name as people write it: case, accents and punctuation set aside, so "Mont Lueur" finds "Mont-Lueur". */
export const fold = (value) => foldCase(value).replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

/** The record's card — its brief's fields — with its name in the site and its page, whole or not. */
export function briefOf(record) {
  if (!record || typeof record !== 'object') return null
  if (record.brief && typeof record.brief === 'object') return { ...record.brief, $name: record.$name, $route: record.$route }
  return record
}

/** What only the record's own page needs, when the section has it whole: a description, how to get there. */
export const bodyOf = (record) => (record?.body && typeof record.body === 'object' ? record.body : {})

/** A record's own page, when the site gives it one. */
const routeOf = (record) => (typeof record?.$route === 'string' && record.$route ? record.$route : null)

// ─── People (`@std/person`) ──────────────────────────────────────────────────

const bare = (href) => href.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')
export const isWeb = (value) => typeof value === 'string' && /^https?:\/\//i.test(value.trim())

// A profile as a person's record keeps it — an address, or a handle on its network — as the address
// it names. A handle the network cannot be told from is left out.
const HANDLES = {
  twitter: (handle) => `https://x.com/${handle}`,
  github: (handle) => `https://github.com/${handle}`,
  bluesky: (handle) => `https://bsky.app/profile/${handle}`,
  linkedin: (handle) => `https://www.linkedin.com/in/${handle}`,
}
function profileAddress(network, value) {
  const written = String(value ?? '').trim()
  if (!written) return null
  if (isWeb(written)) return written
  if (/^[\w-]+(\.[\w-]+)+\/\S+$/.test(written)) return `https://${written}`
  if (network === 'mastodon') {
    const at = /^@?([\w.-]+)@([\w-]+(?:\.[\w-]+)+)$/.exec(written)
    return at ? `https://${at[2]}/@${at[1]}` : null
  }
  const handle = written.replace(/^@/, '')
  return HANDLES[network] && /^[\w.-]+$/.test(handle) ? HANDLES[network](handle) : null
}

/** A web address: a profile when it is one, shown as its network's icon; else a website, as its words. */
export const web = (href, words = bare(href)) => (getSocialPlatform(href) ? { href, text: words, profile: true } : { href, text: words, glyph: 'globe' })

/** How to reach someone, from their record: a phone, an email, a website and their profiles. */
export function recordWays(person) {
  const ways = []
  if (person.phone) ways.push({ href: `tel:${String(person.phone).replace(/[^\d+]/g, '')}`, text: String(person.phone), glyph: 'phone' })
  if (person.email) ways.push({ href: `mailto:${String(person.email).trim()}`, text: String(person.email).trim(), glyph: 'mail' })
  if (isWeb(person.website)) ways.push(web(person.website.trim()))
  const social = person.social && typeof person.social === 'object' ? person.social : {}
  for (const [network, value] of Object.entries(social)) {
    const href = profileAddress(network, value)
    if (href) ways.push({ href, text: bare(href), profile: true })
  }
  return ways
}

/**
 * A person: their name, role and team (`department`), a line about them (`shortBio`) and their story
 * (`bio`, Markdown), where they work (`location`, as written), their portrait (`avatar`), how to reach
 * them and their own page.
 */
export function personOf(record) {
  const person = briefOf(record) || {}
  return {
    key: person.$name || null,
    name: text(person.name),
    role: text(person.role),
    department: text(person.department),
    lead: text(person.shortBio),
    bio: typeof person.bio === 'string' ? person.bio.trim() : '',
    location: text(person.location),
    photo: pictureOf(person.avatar),
    ways: recordWays(person),
    route: routeOf(person),
  }
}

// ─── Articles (`@std/article`) ───────────────────────────────────────────────

/**
 * An article: its title, date, author, picture and a line from it (`excerpt`), the label it is filed
 * under (`$label`, its folder's, in the page's language), its own page and, whole, its text (`content`,
 * rich text).
 */
export function articleOf(record) {
  const article = briefOf(record) || {}
  return {
    key: article.$name || null,
    title: text(article.title),
    date: article.date,
    author: text(article.author),
    picture: pictureOf(article.image),
    excerpt: text(article.excerpt),
    label: text(record?.$label ?? article.$label),
    // What it is about, as its own record tags it: a grouping key, plain words.
    tags: (Array.isArray(article.tags) ? article.tags : []).map(text).filter(Boolean),
    route: routeOf(article),
    body: bodyOf(record).content,
  }
}

// ─── Issues (`@std/issue`) ───────────────────────────────────────────────────

/**
 * An issue of a periodical, as its cover gives it: its title or theme, its number and its volume,
 * when it came out and how its cover says it (`period`, "Autumn 2026"), a few words about what is in
 * it, its cover, where it can be read or bought whole (`url`) and its own page.
 */
export function issueOf(record) {
  const issue = briefOf(record) || {}
  return {
    key: issue.$name || null,
    title: text(issue.title),
    number: text(issue.number),
    volume: text(issue.volume),
    date: issue.date,
    period: text(issue.period),
    summary: text(issue.summary),
    cover: pictureOf(issue.cover),
    url: text(issue.url),
    route: routeOf(issue),
  }
}

// ─── Services (`@std/service`) ───────────────────────────────────────────────

/**
 * A service: its name, a line about it (`summary`), its price and how long it takes as written ("From
 * $95", "45 min"), its picture or its icon, its own page and, whole, its description (rich text).
 */
export function serviceOf(record) {
  const service = briefOf(record) || {}
  return {
    key: service.$name || null,
    name: text(service.name),
    summary: text(service.summary),
    price: text(service.price),
    duration: text(service.duration),
    picture: pictureOf(service.image),
    icon: text(service.icon),
    route: routeOf(service),
    description: bodyOf(record).description,
  }
}

// ─── Products (`@std/product`) ───────────────────────────────────────────────

/**
 * A product: its name, a line about it, its price (a number) and what it buys ("per loaf"), its
 * picture, what is true of it (`tags`), where it is sold (`url`), whether it is available, its own
 * page and, whole, its description (rich text) and its other pictures (`gallery`).
 */
export function productOf(record) {
  const product = briefOf(record) || {}
  return {
    key: product.$name || null,
    name: text(product.name),
    summary: text(product.summary),
    price: product.price,
    unit: text(product.unit),
    picture: pictureOf(product.image),
    tags: list(product.tags).filter(Boolean),
    url: text(product.url),
    available: product.available !== false,
    route: routeOf(product),
    description: bodyOf(record).description,
    gallery: list(bodyOf(record).gallery).map(pictureOf).filter(Boolean),
  }
}

// ─── Locations (`@std/location`) ─────────────────────────────────────────────
// A place people come to (`kind: place`, or none) or an area a business serves (`kind: area`). The
// address is in parts, so a list shows the town and a page the whole of it; the country is a
// two-letter code, named in the page's language.

/** An area the business serves, rather than a place people come to. */
export const isArea = (location) => location?.kind === 'area'

const STATUSES = ['opening-soon', 'temporarily-closed', 'closed']

/** Its status: open, unless the record says it is opening soon, closed for now or closed. */
export const statusOf = (location) => (STATUSES.includes(location?.status) ? location.status : 'open')

// The address's parts, from the record; one written as a single line is its street.
function partsOf(location) {
  const address = location?.address
  if (typeof address === 'string') return { street: address }
  return address && typeof address === 'object' ? address : {}
}

// Where the postal code comes before the town ("75002 Paris"); elsewhere it follows the town and
// its region ("Riverton, ON K5R 4E2").
const POSTAL_FIRST = new Set(['AT', 'BE', 'CH', 'CZ', 'DE', 'DK', 'ES', 'FI', 'FR', 'IS', 'IT', 'LU', 'NL', 'NO', 'PL', 'PT', 'SE'])

/** A country's name in the page's language, from its two-letter code; anything else as written. */
export function countryName(value, locale) {
  const code = text(value)
  if (!/^[A-Za-z]{2}$/.test(code)) return code
  try {
    return new Intl.DisplayNames(locale ? [locale] : undefined, { type: 'region' }).of(code.toUpperCase()) || code
  } catch {
    return code.toUpperCase()
  }
}

/** The whole address, as lines: the street, the town with its region and postal code, the country. */
export function addressLines(location, locale) {
  const a = partsOf(location)
  const town = text(a.locality)
  const region = text(a.region)
  const postal = text(a.postal_code)
  const line = POSTAL_FIRST.has(text(a.country).toUpperCase())
    ? [[postal, town].filter(Boolean).join(' '), region].filter(Boolean).join(', ')
    : [[town, region].filter(Boolean).join(', '), postal].filter(Boolean).join(' ')
  return [text(a.street), line, countryName(a.country, locale)].filter(Boolean)
}

/** Its town and region, as a list shows them: "Port Calder, Calder Bay". */
export function placeLine(location) {
  const a = partsOf(location)
  return [text(a.locality), text(a.region)].filter(Boolean).join(', ')
}

/** Its street, town and region on one line, as the opening of its page shows them. */
export function streetLine(location) {
  const a = partsOf(location)
  return [text(a.street), text(a.locality), text(a.region)].filter(Boolean).join(', ')
}

/** Its town, and its region, as their own fields. */
export const townOf = (location) => text(partsOf(location).locality)
export const regionOf = (location) => text(partsOf(location).region)

/** Where it is on a map, `{ lat, lng }`, or null when its record has no position. */
export function pointOf(location) {
  const { latitude, longitude } = location || {}
  if (latitude == null || longitude == null || latitude === '' || longitude === '') return null
  const point = { lat: Number(latitude), lng: Number(longitude) }
  const valid = Number.isFinite(point.lat) && Number.isFinite(point.lng) && Math.abs(point.lat) <= 90 && Math.abs(point.lng) <= 180
  return valid ? point : null
}

/** The number to dial, from a phone written for reading: "(705) 555-0110" → tel:7055550110. */
export const telHref = (phone) => `tel:${text(phone).replace(/[^\d+]/g, '')}`

// A link's words, when all a record holds is its address: the site it leads to, "booking.example".
function hostOf(href) {
  try {
    const url = new URL(href)
    return /^https?:$/.test(url.protocol) ? url.host.replace(/^www\./, '') : href
  } catch {
    return href
  }
}

// The place on OpenStreetMap, larger than a section's map, where a visitor finds the way there.
const mapHref = ({ lat, lng }) => `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`

/**
 * A location's details, as contact groups (components/ContactGroups.jsx) draw them: its address,
 * with a link to it on a larger map; how to get there, when the record is whole; and the ways to
 * reach it — its phone, its email and its own site. With them, its note on its hours, whether its
 * week shows (not for a place closed for good), and its position.
 */
export function locationDetails(record, labels, locale) {
  const place = briefOf(record) || {}
  const point = pointOf(place)
  const items = []
  const address = addressLines(place, locale)
  if (address.length || point) {
    items.push({ html: false, heading: labels.address, lines: address, links: point ? [{ href: mapHref(point), label: labels.onMap }] : [] })
  }
  const directions = text(bodyOf(record).directions)
  if (directions) items.push({ html: false, heading: labels.directions, lines: directions.split(/\n+/) })
  const ways = [
    text(place.phone) && { href: telHref(place.phone), label: text(place.phone) },
    text(place.email) && { href: `mailto:${text(place.email)}`, label: text(place.email) },
    text(place.link) && { href: text(place.link), label: hostOf(text(place.link)) },
  ].filter(Boolean)
  if (ways.length) items.push({ html: false, heading: labels.contact, links: ways })
  return { items, point, note: text(place.hours_note), week: statusOf(place) !== 'closed' }
}

// ─── Projects (`@std/project`) ───────────────────────────────────────────────

/**
 * A project: its name, its kind of work (`category`), a line (`tagline`) and a summary, who it was for
 * (`client`), the role, its dates and state (`startDate`, `endDate`, `status`), how long it took
 * (`duration`), its pictures (`thumbnail` for listings, `image`, `gallery`), its story (`description`,
 * Markdown), the figures it achieved (`results`), what the client said, what was done (`tags`) and
 * with what (`technologies`), where it can be seen (`url`) and its own page.
 */
export function projectOf(record) {
  const project = briefOf(record) || {}
  const said = project.testimonial && text(project.testimonial.quote) ? project.testimonial : null
  return {
    key: project.$name || null,
    title: text(project.title),
    category: text(project.category),
    tagline: text(project.tagline),
    summary: text(project.summary),
    client: text(project.client),
    role: text(project.role),
    startDate: project.startDate,
    endDate: project.endDate,
    status: project.status,
    duration: text(project.duration),
    thumbnail: pictureOf(project.thumbnail || project.image),
    image: pictureOf(project.image),
    gallery: list(project.gallery).map(pictureOf).filter(Boolean),
    results: list(project.results)
      .filter((result) => text(result?.value))
      .map((result) => ({ value: text(result.value), metric: text(result.metric) })),
    story: text(project.description),
    testimonial: said ? { quote: text(said.quote), author: text(said.author), role: text(said.role) } : null,
    tags: list(project.tags).map(text).filter(Boolean),
    technologies: list(project.technologies).map(text).filter(Boolean),
    url: text(project.url),
    route: routeOf(project),
  }
}

// ─── Events (`@std/event`) ───────────────────────────────────────────────────

/**
 * An event: its title, kind (`category`) and type, when it starts and ends on its own clock
 * (`timezone`), whether it lasts all day, where (`location`: a place's name, its street, town and
 * country, or online), how to register (`registration`: its price, places, deadline and where to ask
 * for one), its picture, its description (Markdown) or a line, what is true of it (`tags`), who
 * organizes it, its state and its own page.
 */
export function eventOf(record) {
  const event = briefOf(record) || {}
  const place = event.location && typeof event.location === 'object' ? event.location : {}
  const registration = event.registration && typeof event.registration === 'object' ? event.registration : {}
  const organizer = event.organizer && typeof event.organizer === 'object' ? event.organizer : {}
  return {
    key: event.$name || null,
    title: text(event.title),
    category: text(event.category),
    startDate: event.startDate,
    endDate: event.endDate,
    timezone: event.timezone,
    allDay: Boolean(event.allDay),
    online: Boolean(place.virtual),
    where: [text(place.name), text(place.city), text(place.country)].filter(Boolean).join(' · '),
    venue: text(place.name),
    address: [text(place.address), text(place.city), text(place.country)].filter(Boolean).join(', '),
    price: text(registration.price),
    capacity: registration.capacity,
    deadline: registration.deadline,
    register: text(registration.url),
    picture: pictureOf(event.image),
    description: typeof event.description === 'string' ? event.description : '',
    line: text(event.shortDescription),
    tags: list(event.tags).map(text).filter(Boolean),
    organizer: text(organizer.name),
    status: event.status,
    route: routeOf(event),
  }
}

/**
 * When an event starts and ends, to the minute, on its own clock, so every visitor reads the same
 * times: one held in a place says so, in `local`'s words (`{times}, local time`); an online one names
 * its zone instead, since its guests join from wherever they are. Nothing for an event all day long.
 */
export function eventTimes(event, locale, local) {
  if (!event || event.allDay) return ''
  const times = timeRange(event.startDate, event.endDate, locale, event.timezone, { named: event.online })
  if (!times) return ''
  return event.online ? times : String(local ?? '{times}').replace('{times}', times)
}

// ─── Testimonials (`@std/testimonial`) ───────────────────────────────────────

/** A rating as a whole number of stars out of five, or none. */
export function ratingOf(value) {
  const n = Math.round(Number(value))
  return n >= 1 && n <= 5 ? n : null
}

/** What someone said, who said it and in what role or company (`context`), their picture, rating and date. */
export function testimonialOf(record) {
  const said = briefOf(record) || {}
  return {
    key: said.$name || null,
    quote: text(said.quote),
    name: text(said.name),
    context: text(said.context),
    photo: imageUrl(said.avatar),
    rating: ratingOf(said.rating),
    date: said.date,
  }
}

// ─── Sessions (`@std/session`) ───────────────────────────────────────────────
// Which days and times a session is held, on whose clock, where and with whom. Its clock is its
// location's (`location.brief.timezone`), else its own (`timezone`, for one held online or with no
// location), else the visitor's. Its days are codes (`mon`), its time an interval on that clock
// written as a location's hours are (`18:30-19:30`, one past midnight `23:00-01:00`).

// A date as `YYYY-MM-DD`, from what YAML or a host hands over: a string, or a Date.
function dateKey(value) {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? '' : value.toISOString().slice(0, 10)
  const day = text(String(value ?? '')).slice(0, 10)
  return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : ''
}
const dateList = (value) => (Array.isArray(value) ? value : value ? [value] : []).map(dateKey).filter(Boolean)

/** A reference's card, as a component receives one (`{ entity, brief }`), or null. */
export const refBrief = (ref) => (ref && typeof ref === 'object' && ref.brief && typeof ref.brief === 'object' ? ref.brief : null)

/** A reference's name: its record's; for one that names no record, and so is delivered as written, its handle. */
export const refName = (ref) => text(refBrief(ref)?.name) || (typeof ref === 'string' ? ref.trim() : '')

/**
 * The sessions, each read once: what it is called, what is held, where, by whom, for whom, when and
 * on whose clock, and its state. A record with no day or no readable time is left out: it says
 * nothing a timetable could place.
 */
export function readSessions(records) {
  return list(records)
    .map((record, i) => {
      if (!record || typeof record !== 'object') return null
      const days = [...new Set((Array.isArray(record.days) ? record.days : [record.days]).map((day) => WEEKDAYS.indexOf(text(String(day ?? '')).toLowerCase().slice(0, 3))).filter((day) => day >= 0))]
      const span = spanOf(record.time)
      if (!days.length || !span) return null
      const place = refBrief(record.location)
      const online = record.online === true
      const service = refName(record.service)
      const people = Array.isArray(record.people) ? record.people : record.people ? [record.people] : []
      return {
        key: record.$name || `session-${i}`,
        name: text(record.name) || service,
        service,
        serviceRef: record.service ?? null,
        icon: text(refBrief(record.service)?.icon),
        online,
        place: refName(record.location),
        placeRef: record.location ?? null,
        closed: dateList(place?.hours?.closed),
        room: text(record.room),
        people: people.map(refName).filter(Boolean),
        peopleRefs: people.filter((ref) => refName(ref)),
        audience: text(record.audience),
        status: record.status === 'full' || record.status === 'paused' ? record.status : 'held',
        note: text(record.note),
        from: dateKey(record.from),
        until: dateKey(record.until),
        except: dateList(record.except),
        link: text(record.link),
        zone: knownZone(text(place?.timezone)) || knownZone(text(record.timezone)) || null,
        days,
        span,
        start: `${String(Math.floor(span.open / 60)).padStart(2, '0')}:${String(span.open % 60).padStart(2, '0')}`,
      }
    })
    .filter(Boolean)
}
