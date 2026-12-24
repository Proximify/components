import { useWebsite } from '@uniweb/kit'
import Collection from '../../components/Collection.jsx'
import { useClock } from '../../components/Hours.jsx'
import Form, { useFormReady } from '../../components/Form.jsx'
import Head from '../../components/Head.jsx'
import { plain } from '../../components/Say.jsx'
import { eventOf, eventTimes } from '../../components/records.js'
import { dateRange, dateTime, instant, stamp } from '../../utils/dates.js'
import { fill, words } from '../../utils/words.js'
import LABELS from './labels.js'
import StructuredRecords from '../../components/StructuredRecords.jsx'
import { firstPicture } from '../../utils/content.js'

// Events, as a collection (components/Collection.jsx): cards with their pictures, or a dated list.
// First the `@std/event` records the section is given (components/records.js `eventOf`): those still
// to come lead, and the most recent one that has happened stays below. Every date and time is on the
// event's own clock (its record's `timezone`), so every visitor reads the same. An event with a page
// of its own leads to it. Then the events written in the section, its items, each to come. With none
// to come, a short form asks to be told first, when the site takes submissions (components/Form.jsx).

// Each arrangement, as the collection draws it.
const DRAWN = { cards: 'cards', list: 'rows' }

function EventsSection({ content, params, block }) {
  const { website } = useWebsite()
  const locale = website.getActiveLocale()
  const labels = words(content, LABELS)
  const events = (content.data?.events || []).map(eventOf).sort((a, b) => instant(a.startDate, a.timezone) - instant(b.startDate, b.timezone))
  // What is to come follows the visitor's clock, once the page runs in the browser (null before, so the
  // prerendered page and the browser's first render agree): an event whose end, else its start, has
  // passed has happened, whatever its record still says.
  const now = useClock()
  const over = (e) => e.status === 'completed' || (!!now && e.status !== 'postponed' && instant(e.endDate || e.startDate, e.timezone) < now.getTime())
  const upcoming = events.filter((e) => e.status !== 'cancelled' && !over(e))
  const past = params.past === false ? [] : events.filter((e) => e.status !== 'cancelled' && over(e)).slice(-1)
  const act = content.links?.[0]
  const layout = DRAWN[params.layout] || 'cards'
  const form = content.data?.form
  // "Leave your email" is said only where there is a form to leave it in.
  const ready = useFormReady(block)
  const asks = !!form?.length && ready
  // The events are on their way, or their question failed: neither says that none is coming.
  const waiting = Boolean(block?.dataLoading || block?.dataError?.events)

  // An event as an entry, from its record: what it is, when, where, its price and places, its line,
  // its page, and how to ask for a place, for one still to come. With no page of its own on the site,
  // one to come leads to where its record says to register: on a site that shows others' events, a
  // region's say, that is the organizer's own page.
  const fromRecord = (event, gone) => ({
    key: event.key,
    href: event.route || (!gone && event.register) || null,
    past: gone,
    picture: event.picture,
    stamp: stamp(event.startDate, locale, event.timezone),
    label: plain(gone ? labels.past : event.category),
    name: plain(event.title),
    dates: plain(dateRange(event.startDate, event.endDate, locale, event.timezone)),
    when: plain(eventTimes(event, locale, labels.localTime)),
    facts: [
      { text: plain(event.online ? labels.online : event.where), glyph: 'pin' },
      { text: plain(event.price), strong: true },
      { text: plain(event.capacity ? fill(labels.places, { n: event.capacity }) : '') },
      { text: plain(event.deadline ? fill(labels.deadline, { date: dateTime(event.deadline, locale, event.timezone) }) : '') },
    ],
    description: layout === 'cards' ? event.description : '',
    line: plain(event.line),
    action: !gone && act ? act : null,
  })

  // An event written in the section, as an entry: its kind over its name, its dates and its times as
  // the lines under it, its line, its picture, what to know (its list: where, its price), where its
  // link leads, and how to ask for a place.
  const fromItem = (item, i) => {
    const [dates, when] = [].concat(item.subtitle || [])
    return {
      key: `item-${i}`,
      href: item.links?.[0]?.href || null,
      picture: firstPicture(item.images),
      stamp: null,
      label: item.pretitle,
      name: item.title,
      dates: dates || '',
      when: when || '',
      facts: (item.lists?.[0] || []).map((entry) => ({ text: entry?.paragraphs?.[0] })),
      line: item.paragraphs?.[0] || '',
      action: act || null,
    }
  }

  const written = (content.items || []).filter((item) => item?.title).map(fromItem)
  const entries = [...upcoming.map((e) => fromRecord(e, false)), ...written, ...past.map((e) => fromRecord(e, true))]

  return (
    <div className="fit-wrap">
      <Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs?.[0]} />
      <Collection layout={layout} look="events" entries={entries} />
      {!upcoming.length && !written.length && !waiting ? (
        <div className="fit-panel fit-glow fit-glow-floor mt-8 grid gap-8 overflow-clip p-7 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="fit-headline !text-[2rem]">{labels.emptyTitle}</p>
            {asks ? <p className="fit-lede mt-4">{labels.emptyText}</p> : null}
          </div>
          {asks ? <Form definition={form} block={block} formId={params.formId || 'tell-me-first'} labels={labels} fieldLabels={{ email: labels.email }} inline /> : null}
        </div>
      ) : null}
    </div>
  )
}

// The section, and its events stated in schema.org's words (components/StructuredRecords.jsx).
export default function Events(props) {
  return (
    <>
      <EventsSection {...props} />
      <StructuredRecords block={props.block} type="@std/event" records={props.content?.data?.events} />
    </>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Events.className = 'fit-band'
