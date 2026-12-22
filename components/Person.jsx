import { Link, SocialIcon } from '@uniweb/kit'
import Address, { halves } from './Address.jsx'
import Glyph from './Glyph.jsx'
import Monogram from './Monogram.jsx'
import Photo from './Photo.jsx'

// A person as the people's sections draw them, a team's and a person's own page: their portrait,
// and how to reach them (`ways`, as components/records.js `recordWays` reads them from a record). A
// record's fields are plain text, drawn as text.

// A portrait's shapes: tall, square or round.
export const SHAPES = { portrait: 'aspect-[4/5]', square: 'aspect-square', round: 'aspect-square rounded-full' }

// The name a person's initials come from, without a title such as "Dr.": Dr. Anna Lindqvist is AL.
const initialsName = (name) => name.split(/\s+/).filter((word) => word && !word.endsWith('.')).join(' ') || name

// A person's portrait, as the site shows people's photos (its `portraits`), or their initials on a
// lit disc until they have one. A round one is the disc itself.
export function Portrait({ person, shape, className = '', zoom = false, eager = false }) {
  const name = initialsName(person.plainName)
  if (shape === 'round') return <Monogram name={name} photo={person.photo} size="lg" />
  const box = SHAPES[shape] || SHAPES.portrait
  if (person.photo) {
    return <Photo image={person.photo} person eager={eager} className={`${box} ${className}`} imgClassName={zoom ? 'transition-transform duration-500 motion-safe:group-hover:scale-[1.03]' : ''} />
  }
  return (
    <div className={`fit-photo flex items-center justify-center ${box} ${className}`}>
      <Monogram name={name} size="lg" />
    </div>
  )
}

// How to reach someone: a phone, an email or a website as its words, and each profile as its
// network's icon, named for a screen reader by its address. `icons` draws every way as an icon.
export function Reach({ ways, icons = false, row = false, center = false, className = '' }) {
  if (!ways?.length) return null
  const lines = icons ? [] : ways.filter((way) => !way.profile)
  const marks = icons ? ways : ways.filter((way) => way.profile)
  return (
    <div className={`relative z-10 ${className}`}>
      {lines.length ? (
        <ul className={row ? 'flex flex-wrap gap-x-8 gap-y-2' : `space-y-1.5 ${center ? 'flex flex-col items-center' : ''}`}>
          {lines.map((way, i) => (
            <li key={`${way.href}-${i}`} className="min-w-0">
              {center ? (
                // Centred, an email that doesn't fit breaks after its @ into two lines, each centred,
                // the glyph beside the first, as a card's other lines are; on one line it is drawn as
                // the left-aligned way is.
                <Link href={way.href} className="inline-flex max-w-full flex-wrap items-start justify-center text-[0.95rem] text-heading hover:text-link">
                  <Glyph name={way.glyph} size={16} className="mr-2.5 mt-[0.2rem] shrink-0 text-link" />
                  {(way.glyph === 'mail' ? halves(way.text) : [way.text]).map((part, p) => (
                    <span key={p} className="min-w-0 [overflow-wrap:anywhere]">
                      {part}
                    </span>
                  ))}
                </Link>
              ) : (
                <Link href={way.href} className="inline-flex max-w-full items-start gap-2.5 text-[0.95rem] text-heading hover:text-link">
                  <Glyph name={way.glyph} size={16} className="mt-[0.2rem] shrink-0 text-link" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{way.glyph === 'mail' ? <Address text={way.text} /> : way.text}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      ) : null}
      {marks.length ? (
        <ul className={`flex flex-wrap ${lines.length ? 'mt-3' : ''} ${center ? 'justify-center' : '-ml-2.5'}`}>
          {marks.map((way, i) => (
            <li key={`${way.href}-${i}`}>
              <Link href={way.href} title={way.text} aria-label={way.text} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-heading hover:text-link">
                {way.profile ? (
                  <span aria-hidden="true">
                    <SocialIcon url={way.href} className="h-[1.1rem] w-[1.1rem]" />
                  </span>
                ) : (
                  <Glyph name={way.glyph} size={18} />
                )}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
