import { Link } from '@uniweb/kit'
import Glyph from '../Glyph.jsx'
import Markdown from '../Markdown.jsx'
import Photo from '../Photo.jsx'
import Price from '../Price.jsx'
import { Portrait, Reach } from '../Person.jsx'
import Say from '../Say.jsx'
import { EventFacts, EventWhen, PersonName, PersonSay } from './cards.jsx'
import { Achieved, Box, FactsRow, HOVER, IconMark, Kicker, More, Name, Named, Subtitle, Tags, ZOOM, filled, numberOf } from './parts.jsx'

// A collection drawn as rows, one under the other (Collection.jsx).
//
// `row` is the one row every kind of entry takes — services, articles, products, past work: its
// picture small at its start, or its icon; the small line over its name, its name with its price
// beside it when it has one, a line, its tags and where it leads; its facts and its booking button at
// the end of the line on a wide screen. `large` sets the picture beside the words instead, for work
// a visitor judges by its pictures. A printed menu (`menu`) joins each name to its price by a line of
// dots; an event (`events`) is drawn by its date; a person (`people`) beside their whole story, or
// by their name alone, with no picture (`names`); and the cards an author writes can be a numbered
// index of large words (`index`).

// ─── The one row ─────────────────────────────────────────────────────────────

// An entry's picture, small, at the start of its row.
function Thumb({ picture }) {
  if (!picture) return null
  return <Photo image={picture} alt="" className="h-16 w-16 shrink-0 !rounded-[var(--fit-radius-sm)] sm:h-[5.5rem] sm:w-[5.5rem]" imgClassName={ZOOM} />
}

// One entry's words: the line over its name, its name and its price, the line under it, the line
// about it, its tags and where it leads.
function Words({ entry, price, className = '' }) {
  return (
    <div className={`flex min-w-0 flex-col ${className}`}>
      <Kicker entry={entry} className="mb-1.5" />
      <Named entry={entry} price={price} id={entry.book?.nameId} className="fit-title" />
      {filled(entry.subtitle) ? <Say as="p" text={entry.subtitle} className="fit-small mt-1" /> : null}
      {filled(entry.line) ? <Say as="p" text={entry.line} className="fit-small mt-1.5 max-w-2xl" /> : null}
      <Tags tags={entry.tags} className="mt-3" />
      <More words={entry.href && entry.more} className="mt-3" />
    </div>
  )
}

// The picture beside the words, five parts to seven, the name large: a line, a summary, what it achieved.
function LargeRow({ entry, price, focus }) {
  return (
    <li className="group relative grid items-center gap-6 border-b border-border py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:py-10">
      {entry.picture ? <Photo image={entry.picture} alt="" className="aspect-[16/10]" imgClassName={ZOOM} position={focus} /> : null}
      <div className={`flex min-w-0 flex-col ${entry.picture ? '' : 'md:col-span-2'}`}>
        <Kicker entry={entry} className="mb-3" />
        <Named entry={entry} price={price} className="fit-headline !text-[calc(clamp(1.75rem,3.2vw,2.4rem)*var(--type-headings,1))]" />
        {filled(entry.subtitle) ? <Say as="p" text={entry.subtitle} className="fit-small mt-3" /> : null}
        {filled(entry.line) ? <Say as="p" text={entry.line} className="fit-lede mt-4 max-w-2xl" /> : null}
        {filled(entry.summary) ? <Say as="p" text={entry.summary} className={`fit-copy max-w-2xl ${filled(entry.line) ? 'mt-3' : 'mt-4'}`} /> : null}
        <Tags tags={entry.tags} className="mt-4" />
        <Achieved figures={entry.figures} large className="mt-6" />
        <More words={entry.href && entry.more} className="mt-6" />
      </div>
    </li>
  )
}

/**
 * `pictures: false` draws no picture or icon, for a plain list; `stacked` sets each entry's facts
 * under its words, and `two` sets the rows in two columns, stacked; `long` sets every strong fact a
 * size down; `price` writes a price beside a name.
 */
function Row({ entries, top = 'mt-10', price, pictures = true, large = false, stacked = false, two = false, long = false, focus }) {
  if (large) {
    return (
      <ul className={`border-t border-border ${top}`}>
        {entries.map((entry, i) => <LargeRow key={entry.key ?? i} entry={entry} price={price} focus={focus} />)}
      </ul>
    )
  }
  const under = stacked || two
  return (
    <ul className={`${two ? 'grid md:grid-cols-2 md:gap-x-16' : ''} ${top}`}>
      {entries.map((entry, i) => (
        <li key={entry.key ?? i} className={`group relative flex items-start gap-5 border-t border-border py-6 ${two ? '' : 'last:border-b'}`}>
          {pictures ? (entry.picture ? <Thumb picture={entry.picture} /> : <IconMark icon={entry.icon} />) : null}
          <div className={`flex min-w-0 flex-1 flex-col gap-3 ${under ? '' : 'md:grid md:grid-cols-[minmax(0,1fr)_fit-content(40%)] md:items-center md:gap-10'}`}>
            <Words entry={entry} price={price} />
            <FactsRow entry={entry} long={long} className={under ? '' : 'md:justify-end md:text-right'} />
          </div>
        </li>
      ))}
    </ul>
  )
}

// ─── A printed menu (Products) ───────────────────────────────────────────────

// Each name joined to its price by a line of dots, its line under it and what is true of it under
// that. A short course is one column in the middle; more than four are two columns on a wide
// screen, read down each, as a menu card is.
function Menu({ entries, price, top = 'mt-10' }) {
  const two = entries.length > 4
  return (
    <ul className={`${top} ${two ? 'md:columns-2 md:gap-x-16' : 'mx-auto max-w-2xl'}`}>
      {entries.map((entry, i) => {
        const name = <Say as="h3" text={entry.name} className={`fit-title ${entry.href ? HOVER : ''}`} />
        const shown = price && (entry.price || entry.price === 0) ? price(entry.price) : ''
        const tags = (entry.tags || []).filter(filled)
        return (
          <li key={entry.key ?? i} className="break-inside-avoid py-4">
            <div className="flex items-baseline gap-3">
              <div className="min-w-0">{entry.href ? <Link href={entry.href} className="group">{name}</Link> : name}</div>
              {shown ? (
                <>
                  <span aria-hidden="true" className="min-w-6 flex-1 -translate-y-1 border-b-2 border-dotted border-subtle/50" />
                  <Price product={entry} price={price} className="max-w-1/2 shrink-0 text-right" priceClassName="fit-title tabular-nums" />
                </>
              ) : null}
            </div>
            {filled(entry.line) ? <Say as="p" text={entry.line} className="fit-small mt-1 max-w-prose" /> : null}
            {tags.length ? (
              <p className="fit-label mt-2 !text-[0.7rem]">
                {tags.map((tag, j) => (
                  <span key={j}>
                    {j ? ' · ' : null}
                    <Say as="span" text={tag} />
                  </span>
                ))}
              </p>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}

// ─── An event, by its date (Events) ──────────────────────────────────────────

function EventRows({ entries, top = 'mt-10' }) {
  return (
    <ul className={`border-t border-border ${top}`}>
      {entries.map((entry, i) => (
        <li key={entry.key ?? i} className={`group relative grid gap-5 border-b border-border py-6 ${entry.stamp ? 'grid-cols-[4.5rem_1fr] sm:grid-cols-[5.5rem_1fr_auto]' : 'sm:grid-cols-[1fr_auto]'} sm:items-center`}>
          {entry.stamp ? (
            <span className={`flex aspect-square flex-col items-center justify-center rounded-[var(--fit-radius-sm)] border ${entry.past ? 'border-border text-subtle' : 'border-[color:var(--link)] text-link'}`}>
              <span className="fit-figure text-3xl !text-current">{entry.stamp.day}</span>
              <span className="text-[0.72rem] font-bold uppercase tracking-[0.14em]">{entry.stamp.month}</span>
            </span>
          ) : null}
          <div className="min-w-0">
            {filled(entry.label) ? <Say as="p" text={entry.label} className={`fit-label mb-1 ${entry.past ? '!text-[color:var(--subtle)]' : ''}`} /> : null}
            <Name entry={entry} className="fit-title" hover={HOVER} />
            {filled(entry.dates) ? <Say as="p" text={entry.dates} className="fit-small mt-1" /> : null}
            <EventWhen when={entry.when} className="mt-1" />
            <EventFacts facts={entry.facts} />
            {filled(entry.line) ? <Say as="p" text={entry.line} className="fit-copy mt-3 max-w-2xl" /> : null}
          </div>
          {entry.action ? <Link href={entry.action.href} className={`fit-btn fit-btn-sm fit-btn-quiet relative z-[1] justify-self-start sm:justify-self-end ${entry.stamp ? 'col-start-2 sm:col-start-auto' : ''}`}>{entry.action.label}</Link> : null}
        </li>
      ))}
    </ul>
  )
}

// ─── People (Team) ───────────────────────────────────────────────────────────

// One person to a row: the portrait beside their whole story — a lead, the bio, where they work and
// how to reach them.
function PersonRows({ entries, shape, grouped, level }) {
  return (
    <ul className="border-t border-border">
      {entries.map((person) => (
        <li key={person.key} className="grid gap-6 border-b border-border py-10 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12">
          <div>
            <Portrait person={person} shape={shape} className="max-w-56 sm:max-w-none" />
          </div>
          <div className="min-w-0">
            {!grouped && person.department ? <PersonSay person={person} text={person.department} className="fit-label mb-3 !text-[color:var(--subtle)]" /> : null}
            <PersonName person={person} as={level} className="fit-headline !text-[calc(clamp(1.75rem,3.2vw,2.4rem)*var(--type-headings,1))]" />
            {person.role ? <PersonSay person={person} text={person.role} className="fit-label mt-3" /> : null}
            {person.lead ? <PersonSay person={person} text={person.lead} className="fit-lede mt-5 max-w-2xl" /> : null}
            {person.more.length ? (
              <div className="mt-4 max-w-2xl space-y-4">
                <Say as="p" text={person.more} className="fit-copy" />
              </div>
            ) : null}
            {person.bio ? <Markdown text={person.bio} className="fit-copy mt-4 max-w-2xl space-y-4" /> : null}
            {person.location ? (
              <p className="fit-small mt-5 flex items-center gap-2">
                <Glyph name="pin" size={16} className="shrink-0 text-link" />
                {person.location}
              </p>
            ) : null}
            <Reach ways={person.ways} row className="mt-6" />
          </div>
        </li>
      ))}
    </ul>
  )
}

// People by their names, with no pictures, in columns: each name, the person's role and the line about
// them where they have one. For people a section lists without portraits, such as a lab's members by
// role, or its alumni and where each went. In groups, the section draws the rule over each group, with
// the group's name beside it. A name leads to the person's own page when the site gives people one.
function PersonNames({ entries, level, cols, grouped }) {
  return (
    <ul className={`grid gap-x-8 gap-y-7 ${grouped ? '' : 'border-t border-border pt-8'} ${cols}`}>
      {entries.map((person) => (
        <li key={person.key} className="min-w-0">
          <PersonName person={person} as={level} className="fit-title !text-[1.125rem]" />
          {person.role ? <PersonSay person={person} text={person.role} className="fit-small mt-1" /> : null}
          {person.lead ? <PersonSay person={person} text={person.lead} className="fit-copy mt-2 !text-[0.9375rem]" /> : null}
        </li>
      ))}
    </ul>
  )
}

// ─── A numbered index of large words (Cards) ─────────────────────────────────

const WORD = 'font-display text-4xl [font-weight:var(--fit-heading-weight,700)] leading-none text-heading transition-colors [text-transform:var(--fit-heading-case)] group-hover:text-link sm:text-5xl lg:text-6xl'

// From a small tablet up, one grid for every row (`subgrid`), whose column of words is as wide as
// the longest word, so a long one is never split, and the lines beside them stay in one column.
function Index({ entries }) {
  return (
    <ol className="mt-12 border-t border-border sm:grid sm:grid-cols-[4rem_minmax(min-content,24rem)_1fr] sm:gap-x-4">
      {entries.map((entry, i) => {
        const href = entry.link?.href
        return (
          <li key={i} className="border-b border-border sm:col-span-3 sm:grid sm:grid-cols-subgrid">
            <Box href={href} className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-5 sm:col-span-3 sm:grid-cols-subgrid sm:py-6">
              <span className="font-display text-sm [font-weight:var(--fit-title-weight,600)] tracking-[0.2em] text-link" aria-hidden="true">{numberOf(i)}</span>
              {entry.subtitle?.length ? (
                <span className="min-w-0">
                  <Say as="span" text={entry.name} className={WORD} />
                  <Subtitle text={entry.subtitle} as="span" className="mt-3 !text-[1.15rem] !text-[color:var(--link)]" />
                </span>
              ) : (
                <Say as="span" text={entry.name} className={WORD} />
              )}
              <span className="col-start-2 mt-2 flex items-center justify-between gap-4 sm:col-start-3 sm:mt-0">
                <Say as="p" text={entry.line} className="fit-copy" />
                {href ? <Glyph name="arrow" size={22} className="fit-arrow hidden shrink-0 text-heading transition-transform group-hover:translate-x-1 sm:block" /> : null}
              </span>
            </Box>
          </li>
        )
      })}
    </ol>
  )
}

export const ROWS = {
  row: Row,
  menu: Menu,
  events: EventRows,
  people: PersonRows,
  names: PersonNames,
  index: Index,
}

export { Row }
