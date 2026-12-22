import { useWebsite } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import { useClock } from '../../components/Hours.jsx'
import { Chips, Facts, LongText, RecordPage, hasText } from '../../components/Record.jsx'
import Words from '../../components/Words.jsx'
import { plain } from '../../components/Say.jsx'
import { eventOf, eventTimes } from '../../components/records.js'
import { wayBack } from '../../utils/anchors.js'
import { dateRange, dateTime, instant } from '../../utils/dates.js'
import { fill, words } from '../../utils/words.js'
import LABELS from './labels.js'
import StructuredRecords from '../../components/StructuredRecords.jsx'

// An event's state, when it is not simply to come, as the page says it.
const STATES = ['cancelled', 'postponed', 'completed']

/**
 * One event in full: the `@std/event` record its key is given (components/records.js `eventOf`) — on
 * the page made for each event, the one its address names; anywhere else, the one the section's own
 * fetch names. Its kind and its state over its name, its dates under it and a line about it; its
 * price, when it starts and ends on its own clock (its record's `timezone`, so every visitor reads
 * the same), where it is held or that it is online, how many places it has, until when to ask for
 * one and who organizes it; what is true of it; its picture and its description (Markdown, drawn as
 * Markdown reads it); and the button to register, from its record, while it is to come. A record's
 * fields are plain text, drawn as text; the words around them are the `labels` block. With no event,
 * it draws nothing.
 *
 * The way back leads to the page above, by its name (utils/anchors.js `wayBack`). The facts in a
 * panel beside the description, or beside the name and the picture (components/Record.jsx).
 */
function EventSection({ content, params, block }) {
  const { website } = useWebsite()
  // The time now, once the page runs in the browser (null before, so the prerendered page and the
  // browser's first render agree): what follows the visitor's clock, an event that has ended, reads it.
  const now = useClock()
  const locale = website?.getActiveLocale?.()
  const labels = words(content, LABELS)
  const event = eventOf(content.data?.event)
  if (!content.data?.event || !event.title) return block?.dataLoading ? <div className="min-h-[30rem]" /> : null

  const layout = params.layout === 'open' ? 'open' : 'aside'
  // An event whose end (else its start) has passed has taken place, whatever its record still says,
  // unless it was cancelled or postponed; so its button to register goes.
  const ended = now && !['cancelled', 'postponed'].includes(event.status) && instant(event.endDate || event.startDate, event.timezone) < now.getTime()
  const status = ended ? 'completed' : event.status
  const state = STATES.includes(status) ? labels[status] : ''
  const where = event.online ? labels.online : [event.venue, event.address].filter(Boolean).join(', ')
  const parts = [
    <Facts
      key="facts"
      row={layout === 'open'}
      facts={[
        { name: labels.price, value: event.price, figure: true },
        { name: labels.time, value: eventTimes(event, locale, labels.localTime), glyph: 'clock' },
        { name: labels.where, value: where, glyph: 'pin' },
        { name: labels.places, value: event.capacity ? fill(labels.count, { n: event.capacity }) : '' },
        { name: labels.deadline, value: event.deadline ? dateTime(event.deadline, locale, event.timezone) : '' },
        { name: labels.organizer, value: event.organizer },
      ]}
    />,
    event.tags.length ? <Chips key="tags" items={event.tags} /> : null,
    event.register && labels.register && !state ? <Action key="register" href={event.register} label={labels.register} arrow className="self-start" /> : null,
  ].filter(Boolean)
  const shown = Boolean(event.price || event.capacity || event.deadline || event.organizer || where || eventTimes(event, locale, labels.localTime)) || parts.length > 1
  const facts = shown ? <div className="flex flex-col items-start gap-7">{parts}</div> : null

  return (
    <RecordPage
      layout={layout}
      back={wayBack(block)}
      opening={
        <Words
          look="project"
          label={plain([event.category, state].filter(Boolean).join(' · '))}
          heading={plain(event.title)}
          subtitle={plain(dateRange(event.startDate, event.endDate, locale, event.timezone))}
          lede={plain(event.line)}
        />
      }
      picture={event.picture}
      text={hasText(event.description) ? <LongText value={event.description} block={block} markdown /> : null}
      facts={facts}
      panel={facts}
    />
  )
}

// The section, and its event stated in schema.org's words (components/StructuredRecords.jsx).
export default function Event(props) {
  return (
    <>
      <EventSection {...props} />
      <StructuredRecords block={props.block} type="@std/event" records={props.content?.data?.event} />
    </>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Event.className = 'fit-band-tight'
