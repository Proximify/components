import { useMemo } from 'react'
import { stripTags, useWebsite } from '@uniweb/kit'
import Head from '../../components/Head.jsx'
import MapFrame, { hasVisual } from '../../components/MapFrame.jsx'
import { HoursNow, LocationNow, showsNow } from '../../components/Hours.jsx'
import { Groups, SectionLinks } from '../../components/ContactGroups.jsx'
import { briefOf, locationDetails } from '../../components/records.js'
import { firstPicture, groupsOf, writtenBlock } from '../../utils/content.js'
import { locationHours, readHours } from '../../utils/hours.js'
import { ownRecords } from '../../utils/own.js'
import { words } from '../../utils/words.js'
import KEYS from './keys.js'
import LABELS from './labels.js'
import StructuredRecords from '../../components/StructuredRecords.jsx'

// Where a place is and how to reach it: the author's groups of lines and links
// (components/ContactGroups.jsx), the week's hours with whether it is open now (components/Hours.jsx),
// the profiles, and a map (components/MapFrame.jsx) — the author's map position, else their
// picture. The details alone in columns, beside the map, on a card over a map across the page, or
// under it; an arrangement with no map to draw, neither a position nor a picture, leaves the details
// alone.
//
// A location's record takes the place of what is written when the section's own fetch names it
// (utils/own.js) — on a location's own page, a fetch of the page's query brings that location: its
// groups, its hours with its note, its status, and its position for the map (components/records.js
// `locationDetails`). Its name heads the section when the author wrote no heading. The rest stays the
// author's: the label, the heading, the line under it, the picture and the links.
//
// Its band stays with its arrangement, not on the section's wrapper: over the map, the map takes the
// section's top.

const COLUMNS = { 1: 'max-w-xl', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }

// The card the details sit on: in the section's colours, or in the site's dark ones and lit.
const CARD = {
  panel: 'fit-panel',
  dark: 'context-dark fit-glow fit-glow-right overflow-clip rounded-[var(--fit-radius)] border border-border bg-section',
}

// The details on the section, or on their card.
const onCard = (card, body) => (card ? <div className={`${CARD[card]} p-6 sm:p-10 lg:p-14`}>{body}</div> : body)

function Alone({ head, details, columns, card }) {
  return (
    <div className="fit-wrap fit-band">
      {onCard(
        card,
        <>
          {head.top}
          {details({ className: `${COLUMNS[columns] ?? COLUMNS[3]} ${head.top ? 'mt-10' : ''}` })}
          {head.links({ className: 'mt-10' })}
        </>,
      )}
    </div>
  )
}

// With the week's hours the details run taller than a square, so the map takes their height on a
// wide screen rather than floating beside them.
function Beside({ head, details, frame, mapLeft, card, tall }) {
  return (
    <div className="fit-wrap fit-band">
      {onCard(
        card,
        <div className={`grid gap-12 lg:grid-cols-2 lg:gap-16 ${tall ? 'items-stretch' : 'items-center'}`}>
          <div className={mapLeft ? 'lg:order-2' : ''}>
            {head.top}
            {details({ className: `sm:grid-cols-2 ${head.top ? 'mt-10' : ''}`, weekClassName: 'sm:col-span-2' })}
            {head.links({ className: 'mt-10' })}
          </div>
          <MapFrame {...frame} className={tall ? 'aspect-[4/3] w-full lg:aspect-auto lg:min-h-[30rem]' : 'aspect-[4/3] w-full lg:aspect-square'} />
        </div>,
      )}
    </div>
  )
}

function Over({ head, details, frame, mapLeft, card }) {
  return (
    <div className="grid">
      <MapFrame {...frame} square className="col-start-1 row-start-1 h-[22rem] sm:h-[28rem] lg:h-auto lg:min-h-[38rem]" />
      {/* On a phone the card rides up over the foot of the map; from a laptop it lies over the
          map, which stays draggable around it. */}
      <div className={`fit-wrap relative z-10 col-start-1 row-start-2 -mt-24 pb-[var(--fit-space)] lg:pointer-events-none lg:row-start-1 lg:mt-0 lg:flex lg:items-center lg:py-16 ${mapLeft ? 'lg:justify-end' : ''}`}>
        <div className={`${CARD[card === 'dark' ? 'dark' : 'panel']} w-full max-w-lg p-7 shadow-xl sm:p-9 lg:pointer-events-auto`}>
          {head.top ? <div className="[&_.fit-headline]:text-[calc(clamp(1.9rem,3.2vw,2.6rem)*var(--type-headings,1))]">{head.top}</div> : null}
          {details({ className: head.top ? 'mt-8' : '' })}
          {head.links({ className: 'mt-8' })}
        </div>
      </div>
    </div>
  )
}

function Under({ head, details, frame, more }) {
  return (
    <div className="fit-band">
      {head.top ? <div className="fit-wrap">{head.top}</div> : null}
      <MapFrame {...frame} square className={`h-[20rem] w-full sm:h-[26rem] lg:h-[32rem] ${head.top ? 'mt-12' : ''}`} />
      {more ? (
        <div className="fit-wrap mt-12">
          {details({ className: 'sm:grid-cols-2 lg:grid-cols-4' })}
          {head.links({ className: 'mt-10' })}
        </div>
      ) : null}
    </div>
  )
}

const LAYOUTS = { alone: Alone, beside: Beside, over: Over, stacked: Under }

function ContactSection({ content, params, block }) {
  const { website } = useWebsite()
  const locale = website?.getActiveLocale?.()
  const labels = words(content, LABELS)
  const { location: record } = ownRecords(content, block, KEYS)
  const written = writtenBlock(content, 'hours')
  const hours = useMemo(() => (record ? locationHours(record) : readHours(written)), [record, written])
  const place = record ? briefOf(record) : null
  const given = place ? locationDetails(record, labels, locale) : null
  // A list the section opens with is a group of its own, with no heading: details that need none.
  const items = given ? given.items : groupsOf(content.lists?.length ? [{ lists: content.lists }, ...content.items] : content.items)
  // A place closed for good keeps its hours out of sight.
  const week = given && !given.week ? null : hours
  const note = given?.note
  const links = content.links || []
  const image = firstPicture(content.images)
  const coordinates = given ? given.point : params.coordinates

  const asked = LAYOUTS[params.layout] ? params.layout : 'alone'
  const layout = asked === 'alone' || hasVisual(coordinates, image) ? asked : 'alone'

  const plainTitle = place && !content.title ? place.name : undefined
  const named = Boolean(content.pretitle || content.title || plainTitle || content.subtitle || content.paragraphs?.[0])
  const opening = named || (place ? showsNow(place, hours) : Boolean(hours))
  const now = place ? (
    <LocationNow location={place} hours={hours} labels={labels} locale={locale} className={named ? 'mt-7' : ''} />
  ) : hours ? (
    <HoursNow hours={hours} labels={labels} locale={locale} className={named ? 'mt-7' : ''} />
  ) : null

  // The workers' parts: the opening and the links, and the details, each placed by the arrangement.
  const head = {
    top: opening ? (
      <>
        <Head pretitle={content.pretitle} title={content.title} plainTitle={plainTitle} subtitle={content.subtitle} lede={content.paragraphs?.[0]} />
        {now}
      </>
    ) : null,
    links: ({ className }) => <SectionLinks links={links} labels={labels} className={className} />,
  }
  const details = ({ className, weekClassName }) => (
    <Groups groups={items} hours={week} note={note} labels={labels} locale={locale} className={className} weekClassName={weekClassName} />
  )
  const frame = {
    coordinates,
    zoom: params.zoom,
    image,
    grayscale: Boolean(params.grayscale),
    title: stripTags([].concat(content.title || []).join(' ')).trim() || plainTitle || labels.map,
  }

  const Layout = LAYOUTS[layout]
  return (
    <Layout
      head={head}
      details={details}
      frame={frame}
      columns={params.columns}
      card={CARD[params.look] ? params.look : null}
      mapLeft={params.side === 'left'}
      tall={Boolean(week)}
      more={Boolean(items.length || week || note || links.length)}
    />
  )
}

// The section, and its location stated in schema.org's words (components/StructuredRecords.jsx).
export default function Contact(props) {
  return (
    <>
      <ContactSection {...props} />
      <StructuredRecords block={props.block} type="@std/location" records={props.content?.data?.location} />
    </>
  )
}
