import { Icon, Link, P } from '@uniweb/kit'
import Action from '../Action.jsx'
import Checklist from '../Checklist.jsx'
import Glyph from '../Glyph.jsx'
import Markdown from '../Markdown.jsx'
import Photo from '../Photo.jsx'
import { Portrait, Reach } from '../Person.jsx'
import Say, { plain } from '../Say.jsx'
import { Achieved, Box, Cover, FactsRow, HOVER, IconMark, Kicker, More, Name, Named, Subtitle, Tags, filled, numberOf } from './parts.jsx'

// A collection drawn as cards, side by side in `columns` (Collection.jsx).
//
// `card` is the one card every kind of entry takes — past work, services, products, articles, the
// areas a business serves: its picture across the top, or its icon; the small line over its name,
// its name with its price beside it when it has one, a line under it and a line about it, its tags;
// at its foot what it achieved, where it leads, and its facts with a booking button. An event
// (`events`) is drawn by its dates, and a person (`people`, `portraits`) by their portrait and the
// ways to reach them. The cards an author writes have arrangements of their own: lanes, panels with
// their points, a board of grouped lists, cards with an icon, and documents and media to open.

const NUMBER = 'font-display text-sm [font-weight:var(--fit-title-weight,600)] tracking-[0.2em] text-link'

// ─── The one card ────────────────────────────────────────────────────────────

/**
 * `highlight` sets apart the card in that place (from 1), lit, its name in the link's colour, its
 * button the main one, with `badge` on it; `marked` rings the card whose `record` it is (the area a
 * visitor's search found); `focus` keeps a part of each picture in view; `long` sets every strong
 * fact a size down; `price` writes a price beside a name.
 */
function Card({ entries, cols, top = 'mt-12', price, focus, highlight = 0, badge, marked, long = false }) {
  return (
    <ul className={`grid gap-6 ${cols} ${top}`}>
      {entries.map((entry, i) => {
        const lit = i + 1 === highlight
        const ring = marked && entry.record === marked
        const foot = entry.figures?.length || filled(entry.href && entry.more)
        return (
          <li key={entry.key ?? i} className={`fit-panel group relative flex h-full flex-col overflow-clip ${lit ? 'fit-edge fit-glow fit-glow-floor before:z-[1]' : ''} ${ring ? 'ring-2 ring-[color:var(--link)]' : ''}`}>
            <Cover picture={entry.picture} className="aspect-[16/10]" position={focus} />
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              {!entry.picture ? <IconMark icon={entry.icon} className="mb-6" /> : null}
              {lit && badge ? <span className="fit-tag fit-tag-solid mb-4 self-start">{badge}</span> : null}
              <Kicker entry={entry} className="mb-2" />
              <Named entry={entry} price={price} id={entry.book?.nameId} className={`fit-title ${lit ? '!text-[color:var(--link)]' : ''}`} />
              {filled(entry.subtitle) ? <Say as="p" text={entry.subtitle} className="fit-small mt-2" /> : null}
              {filled(entry.line) ? <Say as="p" text={entry.line} className="fit-copy mt-3" /> : null}
              <Tags tags={entry.tags} className="mt-4" />
              {foot ? (
                <div className="mt-auto flex flex-col pt-6">
                  <Achieved figures={entry.figures} />
                  <More words={entry.href && entry.more} className={entry.figures?.length ? 'mt-5' : ''} />
                </div>
              ) : null}
              <FactsRow entry={entry} long={long} main={lit} className={`justify-between border-t border-border pt-6 ${foot ? 'mt-6' : 'mt-auto'}`} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

// ─── An event, by its dates (Events) ─────────────────────────────────────────
// An event's entry: its label (its kind, or that it is the last one held), its name, its dates as
// the visitor reads them, its times (`when`), its facts (where, its price, its places, until when
// to ask), its description (Markdown) or its line, its picture, its page, and the button to ask for
// a place (`action`).

/** When an event starts and ends, to the minute, as its words say it (`when`). */
export function EventWhen({ when, className = '' }) {
  if (!filled(when)) return null
  return (
    <p className={`fit-small flex items-start gap-1.5 ${className}`}>
      <Glyph name="clock" size={15} className="mt-[0.2em] shrink-0 text-link" />
      <Say as="span" text={when} />
    </p>
  )
}

/** Where an event is held, its price, how many places and until when to ask for one. */
export function EventFacts({ facts, className = 'mt-3' }) {
  const shown = (facts || []).filter((fact) => fact && filled(fact.text))
  if (!shown.length) return null
  return (
    <p className={`fit-small flex flex-wrap items-center gap-x-5 gap-y-1.5 ${className}`}>
      {shown.map((fact, i) => (
        <span key={i} className={`inline-flex items-center gap-1.5 ${fact.strong ? 'font-bold text-heading' : ''}`}>
          {fact.glyph ? <Glyph name={fact.glyph} size={15} className="text-link" /> : null}
          <Say as="span" text={fact.text} />
        </span>
      ))}
    </p>
  )
}

function EventCards({ entries, top = 'mt-12' }) {
  return (
    <div className={`grid gap-8 ${top}`}>
      {entries.map((entry, i) => (
        <article key={entry.key ?? i} className={`fit-panel fit-edge group relative grid overflow-clip ${entry.picture ? 'md:grid-cols-[0.95fr_1.05fr]' : ''}`}>
          {entry.picture ? <Photo image={entry.picture} alt="" lit className="min-h-[15rem] !rounded-none" /> : null}
          <div className="p-7 sm:p-9">
            {filled(entry.label) ? <Say as="p" text={entry.label} className={`fit-label mb-3 ${entry.past ? '!text-[color:var(--subtle)]' : ''}`} /> : null}
            <Name entry={entry} className="fit-headline !text-[2.1rem]" hover="transition-colors hover:!text-[color:var(--link)]" />
            {filled(entry.dates) ? <Say as="p" text={entry.dates} className="fit-title mt-3 !text-[color:var(--link)]" /> : null}
            <EventWhen when={entry.when} className="mt-2" />
            <EventFacts facts={entry.facts} />
            {entry.description ? <Markdown text={entry.description} className="mt-4" paragraphClassName="fit-copy mt-3 first:mt-0" /> : filled(entry.line) ? <Say as="p" text={entry.line} className="fit-copy mt-4" /> : null}
            {entry.action ? (
              <Link href={entry.action.href} className="fit-btn fit-btn-action relative z-[1] mt-6">
                {entry.action.label}
                <Glyph name="arrow" size={18} className="fit-arrow" />
              </Link>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  )
}

// ─── People (Team) ───────────────────────────────────────────────────────────
// A person's entry is the team's shape (sections/Team): its words the author's or a record's
// (`html`), its portrait, its ways to reach them and its own page (`route`).

/** What a person's entry says, by its source. */
export function PersonSay({ person, text, as = 'p', className = '' }) {
  if (!text || (Array.isArray(text) && !text.length)) return null
  return <Say as={as} text={text} html={person.html} className={className} />
}

/** A person's name, and the link to their own page when the site gives people one (`stretch`ed over a card). */
export function PersonName({ person, as, stretch = false, className = '' }) {
  if (!person.route) return <PersonSay person={person} text={person.name} as={as} className={className} />
  const Tag = as
  return (
    <Tag className={className}>
      <Link href={person.route} className={`hover:text-link ${stretch ? 'after:absolute after:inset-0' : ''}`}>
        {person.plainName}
      </Link>
    </Tag>
  )
}

function PersonCards({ entries, shape, grouped, level, cols, after }) {
  const round = shape === 'round'
  return (
    <ul className={`grid gap-6 ${cols}`}>
      {entries.map((person) => {
        const department = !grouped && person.department
        return (
          <li key={person.key} className={`fit-panel group relative flex h-full flex-col overflow-clip ${round ? 'fit-edge items-center px-6 pb-7 pt-9 text-center' : ''}`}>
            {round ? (
              <Portrait person={person} shape="round" />
            ) : (
              <div className="relative">
                <Portrait person={person} shape={shape} className="rounded-none" zoom={Boolean(person.route)} />
                {department ? <PersonSay person={person} text={person.department} as="span" className="fit-tag fit-tag-solid absolute bottom-4 left-4 max-w-[calc(100%-2rem)] !whitespace-normal" /> : null}
              </div>
            )}
            <div className={`flex w-full flex-1 flex-col ${round ? 'mt-6 items-center' : 'p-6'}`}>
              {round && department ? <PersonSay person={person} text={person.department} className="fit-label mb-2 !text-[color:var(--subtle)]" /> : null}
              <PersonName person={person} as={level} stretch className="fit-title" />
              {person.role ? <PersonSay person={person} text={person.role} className="fit-label mt-2" /> : null}
              {person.lead ? <PersonSay person={person} text={person.lead} className="fit-small mt-3" /> : null}
              {person.ways.length ? (
                <div className="mt-auto w-full pt-5">
                  <Reach ways={person.ways} center={round} className="border-t border-border pt-5" />
                </div>
              ) : null}
            </div>
          </li>
        )
      })}
      {after}
    </ul>
  )
}

function PersonFigures({ entries, shape, level, cols, after }) {
  const round = shape === 'round'
  return (
    <ul className={`grid gap-x-6 gap-y-10 ${cols}`}>
      {entries.map((person) => (
        <li key={person.key} className={`group relative ${round ? 'text-center' : ''}`}>
          <Portrait person={person} shape={shape} zoom={Boolean(person.route)} />
          <PersonName person={person} as={level} stretch className="fit-title mt-4 !text-[1.25rem]" />
          {person.role ? <PersonSay person={person} text={person.role} className="fit-small mt-1" /> : null}
          <Reach ways={person.ways} icons center={round} className="mt-2" />
        </li>
      ))}
      {after}
    </ul>
  )
}

// ─── The cards an author writes (Cards) ──────────────────────────────────────

function Lanes({ entries, cols }) {
  return (
    <ul className={`mt-12 grid border-t border-border ${cols}`}>
      {entries.map((entry, i) => (
        <li key={i} className="border-b border-border sm:border-r sm:last:border-r-0">
          <Box href={entry.link?.href} className="group flex h-full flex-col gap-3 px-1 py-7 sm:px-6 lg:py-9">
            <span className={NUMBER} aria-hidden="true">{numberOf(i)}</span>
            <Say as="h3" text={entry.name} className="fit-title group-hover:text-link" />
            <Subtitle text={entry.subtitle} as="span" className="-mt-1.5 !text-[1.05rem] !text-[color:var(--link)]" />
            <Say as="p" text={entry.line} className="fit-copy" />
            <Checklist look="card" entries={entry.points} className="mt-1" />
            {entry.link ? (
              <span className="fit-go mt-auto self-start">
                {entry.link.label}
                <Glyph name="arrow" size={18} className="fit-arrow" />
              </span>
            ) : null}
          </Box>
        </li>
      ))}
    </ul>
  )
}

function Panels({ entries, cols }) {
  return (
    <div className={`mt-12 grid gap-6 ${cols}`}>
      {entries.map((entry, i) => (
        <div key={i} className={`fit-panel fit-edge flex flex-col p-7 sm:p-8 ${entry.picture ? 'overflow-clip' : ''}`}>
          {/* The card's picture across its top, so switching from picture tiles keeps it. */}
          {entry.picture ? <Photo image={entry.picture} className="-mx-7 -mt-7 mb-7 aspect-[16/10] !rounded-none sm:-mx-8 sm:-mt-8" /> : null}
          {entry.label ? <Say as="p" text={entry.label} className="fit-label" /> : <span className={NUMBER} aria-hidden="true">{numberOf(i)}</span>}
          <Say as="h3" text={entry.name} className="fit-headline mt-3 !text-[2rem]" />
          <Subtitle text={entry.subtitle} className="mt-3 !text-[1.25rem] !text-[color:var(--link)]" />
          {entry.lines?.length ? <P text={entry.lines} className="fit-copy mt-4" /> : null}
          <Checklist look="card" entries={entry.points} className="mt-5 border-t border-border pt-5" />
          {entry.link ? <Action link={entry.link} kind="go" className="mt-6 self-start" /> : null}
        </div>
      ))}
    </div>
  )
}

function Board({ entries, cols }) {
  return (
    <div className={`mt-12 grid gap-px overflow-hidden rounded-[var(--fit-radius)] border border-border bg-[color:var(--border)] ${cols}`}>
      {entries.map((entry, i) => (
        <div key={i} className="bg-section p-7">
          <Say as="h3" text={entry.name} className="fit-label" />
          <Subtitle text={entry.subtitle} className="mt-2 !text-[1.15rem]" />
          {entry.line ? <Say as="p" text={entry.line} className="fit-small mt-2" /> : null}
          <ul className="mt-4">
            {(entry.list || []).map((one, j) => (
              <li key={j} className="border-t border-border py-2.5 font-display text-xl [font-weight:var(--fit-title-weight,600)] tracking-[calc(0.02em*var(--fit-heading-tracking,1))] text-heading [text-transform:var(--fit-heading-case)] first:border-0">
                {one.link ? <Link href={one.link.href} className="hover:text-link">{one.link.label}</Link> : <Say as="span" text={one.text} />}
              </li>
            ))}
          </ul>
          {entry.link ? <Action link={entry.link} kind="go" className="mt-4" /> : null}
        </div>
      ))}
    </div>
  )
}

// ─── The areas a business serves, as the one card ────────────────────────────
// Their entries keep the shape their section type gives them — the area's record, its picture, its name,
// what it gets (`label`), its line and how soon a crew gets there (`reach`), each the record's plain
// text — and the section's word for where each leads (`view`) and its grid (`className`).

function Areas({ entries, view, className = '', ...rest }) {
  const cards = entries.map((entry) => ({
    key: entry.key,
    record: entry.record,
    href: entry.href,
    more: entry.href ? plain(view) : '',
    picture: entry.picture,
    name: plain(entry.name),
    subtitle: plain(entry.label),
    line: plain(entry.line),
    facts: entry.reach ? [{ text: plain(entry.reach), glyph: 'clock' }] : [],
  }))
  return <Card {...rest} entries={cards} cols={className} />
}

// ─── Documents and media an author offers (Cards' documents) ─────────────────
// What a visitor can read, watch or keep: a CV as a PDF, a talk's slides, a recording. Each card is
// one target, leading where its link does. Across its top its picture with its kind set on it, or
// the same space in the paper's quieter tone holding its icon and its kind, so every card's words
// start with its name and a row lines up whatever each one has; then its name, a line under it and a
// line about it, and its link's words at its foot.

/** The mark for what a link opens, for an entry with neither a picture nor an icon of its own. */
function markOf(href) {
  const address = String(href || '').toLowerCase().split(/[?#]/)[0]
  if (/(youtube\.com|youtu\.be|vimeo\.com)\/|\.(mp4|webm|mov|m4v)$/.test(address)) return 'play'
  if (/\.(pptx?|key|odp)$/.test(address)) return 'slides'
  return 'file'
}

function Documents({ entries, cols }) {
  return (
    <ul className={`mt-12 grid gap-6 ${cols}`}>
      {entries.map((entry, i) => {
        const href = entry.link?.href
        return (
          <li key={entry.key ?? i} className="fit-panel group relative flex h-full flex-col overflow-clip">
            {entry.picture ? (
              <div className="relative">
                <Cover picture={entry.picture} className="aspect-[16/10]" />
                {filled(entry.label) ? <Say as="p" text={entry.label} className="fit-label absolute bottom-3 left-3 bg-card px-2.5 py-1.5 !text-[color:var(--subtle)]" /> : null}
              </div>
            ) : (
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 border-b border-border bg-muted px-6 text-center text-link">
                {entry.icon ? <Icon icon={entry.icon} size="28" /> : <Glyph name={markOf(href)} size={28} />}
                {filled(entry.label) ? <Say as="p" text={entry.label} className="fit-label !text-[color:var(--subtle)]" /> : null}
              </div>
            )}
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <Name entry={{ ...entry, href }} className="fit-title" hover={HOVER} />
              {filled(entry.subtitle) ? <Say as="p" text={entry.subtitle} className="fit-small mt-2" /> : null}
              {filled(entry.line) ? <Say as="p" text={entry.line} className="fit-copy mt-3" /> : null}
              <More words={href && entry.link.label} className="mt-auto pt-6" />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export const CARDS = {
  documents: Documents,
  card: Card,
  events: EventCards,
  people: PersonCards,
  portraits: PersonFigures,
  lanes: Lanes,
  panels: Panels,
  board: Board,
  areas: Areas,
}
