import { Enlargeable, Render } from '@uniweb/kit'
import BackLink from './BackLink.jsx'
import Glyph from './Glyph.jsx'
import Markdown from './Markdown.jsx'
import Photo from './Photo.jsx'
import { textParts } from './Versions.jsx'
import { widestWord } from '../utils/figures.js'

// The parts a record in full is drawn with — an article, a person, a service, a project, an event, a
// product: its long text in the theme's prose, its facts each under its name, the panel that stays
// in view beside the text, its other pictures, and the page they make for a service, a product or an
// event. Plain React, on plain values: a record's fields arrive as text, a rich-text field as the
// document kit's Render draws, a Markdown field as the text its author wrote.

/** Stays in view while a visitor reads the text beside it, below the header that sticks. */
export const STICKY = 'lg:sticky lg:top-[calc(var(--uw-sticky-top,0px)+2rem)]'

/** The theme's prose, for a record's long text. */
export const PROSE = 'prose prose-lg max-w-[44rem] prose-headings:font-display prose-headings:[text-transform:var(--fit-heading-case)]'

/**
 * A record's long text in the theme's prose: rich text drawn by kit, a `markdown` field drawn as
 * Markdown reads it (its headings from h2, under the page's own), and text written plainly as text.
 * Nothing, when the record holds none.
 */
export function LongText({ value, block, markdown = false, className = '', parts }) {
  if (value && typeof value === 'object') {
    return (
      <div className={`${PROSE} ${className}`}>
        <Render content={value} block={block} components={textParts(parts)} />
      </div>
    )
  }
  const written = typeof value === 'string' ? value.trim() : typeof value === 'number' ? String(value) : ''
  if (!written) return null
  if (markdown) return <Markdown text={written} className={`${PROSE} ${className}`} level={2} plain />
  return (
    <div className={`${PROSE} ${className}`}>
      <p>{written}</p>
    </div>
  )
}

/** Whether a long text holds anything to draw. */
export const hasText = (value) => Boolean(value && (typeof value === 'object' || (typeof value === 'string' ? value.trim() : typeof value === 'number')))

/**
 * The price as the page's figure, as large as it can be and still read, since a price is as long as
 * its author writes it — "From $95", or "From $42,000 for a typical half-acre site". Each wraps, and
 * where the facts have no room for its widest word on one line, it is set smaller (utils/figures.js).
 */
export function figureSize(text) {
  const length = String(text ?? '').length
  if (length <= 14) return '[--fit-figure-size:var(--text-5xl)] !leading-[1.02]'
  if (length <= 26) return '[--fit-figure-size:var(--text-4xl)] !leading-[1.05]'
  return '[--fit-figure-size:var(--text-2xl)] !leading-snug sm:[--fit-figure-size:1.7rem]'
}

/**
 * Facts, each under its name when it has one: `{ name, value, figure, glyph, note }`. A `figure` is
 * set as the page's figure (a price); a `glyph` leads its value (a clock before how long it takes);
 * a `note` follows it, small ("per loaf"). In a column, in a row (`row`), or two to a row (`pairs`).
 */
export function Facts({ facts, row = false, pairs = false, className = '' }) {
  const shown = (facts || []).filter((fact) => fact && (fact.value || fact.value === 0))
  if (!shown.length) return null
  const figures = shown.filter((fact) => fact.figure).map((fact) => fact.value)
  const layout = pairs ? 'grid grid-cols-2 gap-x-6 gap-y-5' : `flex gap-x-10 gap-y-6 ${row ? 'flex-wrap items-end' : 'flex-col'}`
  return (
    <dl className={`${layout} ${figures.length ? 'fit-figure-room w-full' : ''} ${className}`} style={figures.length ? { '--fit-figure-word': widestWord(figures) } : undefined}>
      {shown.map((fact, i) => (
        <div key={i} className="min-w-0">
          {fact.name ? <dt className="fit-label !text-[color:var(--subtle)]">{fact.name}</dt> : null}
          {fact.figure ? (
            <dd className={`fit-figure !whitespace-normal ${figureSize(fact.value)} ${fact.name ? 'mt-2.5' : ''}`}>
              {fact.value}
              {fact.note ? <span className="fit-small ml-2 !text-[1rem] font-normal tracking-normal">{fact.note}</span> : null}
            </dd>
          ) : fact.glyph ? (
            <dd className={`flex items-start gap-2 font-semibold text-heading ${fact.name ? 'mt-2' : ''}`}>
              <Glyph name={fact.glyph} size={18} className="mt-0.5 shrink-0 text-link" />
              <span className="min-w-0">{fact.value}</span>
            </dd>
          ) : (
            <dd className={`font-semibold text-heading [overflow-wrap:anywhere] ${fact.name ? 'mt-1.5' : ''}`}>{fact.value}</dd>
          )}
        </div>
      ))}
    </dl>
  )
}

/** Words drawn as tags, under their name when they have one: what was done, what is true of it. */
export function Chips({ name, items, className = '' }) {
  if (!items?.length) return null
  return (
    <div className={className}>
      {name ? <p className="fit-label !text-[color:var(--subtle)]">{name}</p> : null}
      <ul className={`flex flex-wrap gap-2 ${name ? 'mt-3' : ''}`}>
        {items.map((item, i) => <li key={i} className="fit-tag !whitespace-normal">{item}</li>)}
      </ul>
    </div>
  )
}

/** The panel beside a record's text, which stays in view while a visitor reads it (`sticky`). */
export function Panel({ sticky = false, className = '', children }) {
  return <aside className={`fit-panel fit-edge flex flex-col gap-7 p-6 sm:p-8 ${sticky ? STICKY : 'max-w-xl'} ${className}`}>{children}</aside>
}

// The wall of photographs: a pattern of sizes that repeats, packed so the grid closes up, and for a
// few, a shape that fills the width.
const WALL = ['col-span-2 row-span-2', '', '', 'col-span-2', '', '']
const FEW = {
  1: ['col-span-2 md:col-span-4 row-span-2'],
  2: ['col-span-2 row-span-2', 'col-span-2 row-span-2'],
  3: ['col-span-2 row-span-2', 'col-span-2', 'col-span-2'],
}
const tileOf = (i, count) => (FEW[count] ? FEW[count][i] : WALL[i % WALL.length])

/**
 * A record's other pictures, `{ url, alt, width, height }`, each opening larger when a visitor asks:
 * a wall of photographs cropped to fill, or even frames that show each whole (`whole`) — a phone's
 * tall screen beside a wide page. `title` names the section of them; `alt` names a picture that
 * names nothing itself (its place, from 1).
 */
export function Pictures({ pictures, title, alt, whole = false, className = '' }) {
  if (!pictures?.length) return null
  const altOf = (picture, i) => picture.alt || (alt ? alt(i + 1) : '')
  return (
    <div className={className}>
      {title ? <h2 className="fit-headline !text-[calc(clamp(1.6rem,3vw,2.2rem)*var(--type-headings,1))]">{title}</h2> : null}
      {whole ? (
        <div className={`grid gap-6 ${pictures.length > 1 ? 'sm:grid-cols-2' : ''} ${pictures.length > 2 ? 'lg:grid-cols-3' : ''} ${title ? 'mt-8' : ''}`}>
          {pictures.map((picture, i) => (
            <Enlargeable key={i} className="aspect-[4/3] overflow-clip rounded-[var(--fit-radius)] border border-border bg-muted p-4 sm:p-6">
              <img src={picture.url} alt={altOf(picture, i)} width={picture.width} height={picture.height} loading="lazy" decoding="async" className="block h-full w-full object-contain" />
            </Enlargeable>
          ))}
        </div>
      ) : (
        <div className={`grid auto-rows-[9rem] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[12rem] md:grid-cols-4 ${title ? 'mt-8' : ''}`}>
          {pictures.map((picture, i) => (
            <Enlargeable key={i} className={`fit-photo ${tileOf(i, pictures.length)}`}>
              <img src={picture.url} alt={altOf(picture, i)} width={picture.width} height={picture.height} loading="lazy" decoding="async" />
            </Enlargeable>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * A record in full, in one of two arrangements, each opened by the way back (`back`) and its words
 * (`opening`):
 * - `aside`: its picture across the page, then its long text (`text`) beside a panel (`panel`, its
 *   facts) that stays in view while a visitor reads; the panel comes first, so a phone shows the
 *   facts before the text;
 * - `open`: its facts (`facts`) under its words, beside its picture, then its long text.
 * `after` follows the text, such as more pictures. Leave out a part with nothing to show.
 */
export function RecordPage({ layout = 'aside', back, opening, picture, text, facts, panel, after }) {
  if (layout === 'open') {
    return (
      <article className="fit-wrap">
        <BackLink to={back} />
        <header className={`grid items-center gap-10 ${picture ? 'lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16' : 'max-w-4xl'} ${back ? 'mt-6' : ''}`}>
          <div>
            {opening}
            {facts ? <div className="mt-9 border-t border-border pt-7">{facts}</div> : null}
          </div>
          {picture ? <Photo image={picture} alt={picture.alt || ''} eager className="aspect-[4/3] lg:aspect-[4/5] lg:max-h-[36rem]" /> : null}
        </header>
        {text ? <div className="mt-14 lg:mt-16">{text}</div> : null}
        {after}
      </article>
    )
  }
  return (
    <article className="fit-wrap">
      <BackLink to={back} />
      <header className={`max-w-4xl ${back ? 'mt-6' : ''}`}>{opening}</header>
      {picture ? <Photo image={picture} alt={picture.alt || ''} eager className="mt-10 aspect-[16/10] sm:aspect-[21/9]" /> : null}
      {text || panel ? (
        <div className={`mt-12 grid items-start gap-12 ${text && panel ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16' : ''}`}>
          {panel ? (
            <Panel sticky={Boolean(text)} className={text ? 'lg:col-start-2 lg:row-start-1' : ''}>
              {panel}
            </Panel>
          ) : null}
          {text ? <div className="min-w-0 lg:col-start-1 lg:row-start-1">{text}</div> : null}
        </div>
      ) : null}
      {after}
    </article>
  )
}
