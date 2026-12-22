import { Icon, Link } from '@uniweb/kit'
import Action from '../Action.jsx'
import Figures from '../Figures.jsx'
import Glyph from '../Glyph.jsx'
import Photo from '../Photo.jsx'
import Price from '../Price.jsx'
import Say, { wordsOf } from '../Say.jsx'

// The parts every arrangement of a collection is made of: the columns, the box an entry leads from,
// its picture or its mark, the small line over its name, its name (with its price beside it, for an
// entry that has one) and the link stretched over the whole entry, its tags, its foot (what it
// achieved, its facts and its button), the step that says where it leads, and the veil that lets
// words read over a picture.

/**
 * The columns a collection takes on a wide screen (`columns`: 2, 3 or 4), one on a phone. In a column
 * of Columns, the screen's width says nothing of the room it has, so `fit-cols` lets the stylesheet
 * take as many as the column has room for instead (styles.css § Entries in a column).
 */
export const COLS = { 2: 'fit-cols sm:grid-cols-2', 3: 'fit-cols sm:grid-cols-2 lg:grid-cols-3', 4: 'fit-cols sm:grid-cols-2 lg:grid-cols-4' }

/** A picture's gentle growth while the pointer is over its entry. */
export const ZOOM = 'transition-transform duration-700 motion-safe:group-hover:scale-[1.03]'

/** A name taking the link's colour while the pointer is over its entry. */
export const HOVER = 'transition-colors group-hover:!text-[color:var(--link)]'

/** An entry's box: a link to where it leads, when it leads somewhere, else `as`. */
export function Box({ href, as = 'div', className, children, ...rest }) {
  if (href) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    )
  }
  const Tag = as
  return (
    <Tag className={className} {...rest}>
      {children}
    </Tag>
  )
}

/** Whether words hold anything: a string, a list of lines, or a record's field marked plain. */
export const filled = (words) => {
  const text = wordsOf(words)
  return Array.isArray(text) ? text.some((line) => String(line ?? '').trim()) : Boolean(String(text ?? '').trim())
}

/**
 * An entry's name, leading to where it leads when it leads somewhere. The link is stretched over
 * the whole entry, so the entry is one target and a screen reader hears only the name; whatever must
 * stay a target of its own (a booking button) sits above it.
 */
export function Name({ entry, as = 'h3', id, className = '', hover = '' }) {
  const Tag = as
  const words = <Say as="span" text={entry.name} />
  return (
    <Tag id={id} className={`${className} ${entry.href ? hover : ''}`}>
      {entry.href ? <Link href={entry.href} className="after:absolute after:inset-0">{words}</Link> : words}
    </Tag>
  )
}

/**
 * An entry's name and, for one with a price (`entry.price`), its price beside it in the caller's
 * type, written as the site writes prices (`price`, components/Price.jsx): a number in the site's
 * currency, words as written. With no `price` to write it with, the name alone.
 */
export function Named({ entry, price, as = 'h3', id, className = '', priceClassName = 'fit-title !text-[color:var(--link)]' }) {
  const name = <Name entry={entry} as={as} id={id} className={className} hover={HOVER} />
  if (!price || !(entry.price || entry.price === 0)) return name
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      {name}
      <Price product={entry} price={price} priceClassName={priceClassName} />
    </div>
  )
}

/** Where an entry with a page of its own leads: the words say so; the entry itself is the link. */
export function More({ words, className = '' }) {
  if (!filled(words)) return null
  return (
    <span className={`fit-go self-start ${className}`} aria-hidden="true">
      <Say as="span" text={words} />
      <Glyph name="arrow" size={18} className="fit-arrow" />
    </span>
  )
}

/**
 * The small line over an entry's name: what it is (`label`, in the link's colour), then `when`, with a
 * dot between them that a foundation may hide (`.fit-join`, styles.css).
 */
export function Kicker({ entry, className = '' }) {
  const label = filled(entry.label)
  const when = filled(entry.when)
  if (!label && !when) return null
  return (
    <p className={`fit-label !text-[color:var(--subtle)] ${className}`}>
      {label ? <Say as="span" text={entry.label} className="text-link" /> : null}
      {label && when ? <>{' '}<span className="fit-join" aria-hidden="true">·</span>{' '}</> : null}
      {when ? <Say as="span" text={entry.when} /> : null}
    </p>
  )
}

/** What is true of an entry, as small tags. */
export function Tags({ tags, className = '' }) {
  const shown = (tags || []).filter(filled)
  if (!shown.length) return null
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {shown.map((tag, i) => <Say key={i} as="li" text={tag} className="fit-tag" />)}
    </ul>
  )
}

/** An entry's icon in a ring, for one with no picture: an author's icon, or a record's by its name. */
export function IconMark({ icon, size = 'h-12 w-12', className = '' }) {
  if (!icon) return null
  return (
    <span className={`inline-flex ${size} shrink-0 items-center justify-center rounded-full border border-border text-link ${className}`}>
      <Icon icon={icon} size="22" />
    </span>
  )
}

/** A picture across the top of an entry, cropped to fill (`position` keeps a part of it in view). */
export function Cover({ picture, className = '', position }) {
  if (!picture) return null
  return <Photo image={picture} alt="" className={`!rounded-none ${className}`} imgClassName={ZOOM} position={position} />
}

/**
 * An entry's facts — how long it takes, its price written as words, how soon a crew gets there — and
 * its booking button (`book`), each wrapping as a line of text does, so a price written as a phrase
 * stays inside its entry. `long` sets every strong fact a size down, so they stay one size when one
 * is a phrase.
 */
export function FactsRow({ entry, long = false, main = false, className = '' }) {
  const facts = (entry.facts || []).filter((fact) => fact && filled(fact.text))
  const { book } = entry
  if (!facts.length && !book) return null
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      {facts.map((fact, i) =>
        fact.strong ? (
          <Say key={i} as="span" text={fact.text} className={`fit-title min-w-0 ${long ? '!text-[1.125rem] !leading-snug' : ''}`} />
        ) : (
          // The glyph is in the line, so it stays by the first word however the words wrap and align.
          <span key={i} className="fit-small min-w-0">
            {fact.glyph ? <Glyph name={fact.glyph} size={15} className="mr-1.5 inline-block align-[-0.15em] text-link" /> : null}
            <Say as="span" text={fact.text} />
          </span>
        ),
      )}
      {book ? (
        <Action
          href={book.href}
          label={book.word}
          kind={main ? 'action' : 'quiet'}
          small
          id={book.id}
          aria-labelledby={`${book.id} ${book.nameId}`}
          className="relative z-[1]"
        />
      ) : null}
    </div>
  )
}

/** What an entry achieved, as figures (components/Figures.jsx, the `results` look). */
export function Achieved({ figures, large = false, className = '' }) {
  if (!figures?.length) return null
  return <Figures look="results" entries={figures} large={large} className={className} />
}

/** The veil over a picture's foot, in the section's own colour, dense where the words lie. */
export const VEIL = 'absolute inset-0 bg-gradient-to-t from-[color:color-mix(in_oklch,var(--section)_94%,transparent)] via-[color:color-mix(in_oklch,var(--section)_40%,transparent)] to-transparent'

/** The number of an entry in its set, as an index shows it: 01, 02. */
export const numberOf = (i) => String(i + 1).padStart(2, '0')

/** An entry's line under its heading — who it is with, how long it takes — in the heading's face. */
export function Subtitle({ text, as = 'p', className = '' }) {
  return <Say as={as} text={text} className={`fit-title !leading-snug ${as === 'span' ? 'block' : ''} ${className}`} />
}
