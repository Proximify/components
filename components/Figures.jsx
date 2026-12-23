import { Icon, P, Span, stripTags } from '@uniweb/kit'
import Say, { wordsOf } from './Say.jsx'

// A few numbers that make a case — 21 years, 4 hours, 40% more bookings — each a figure in the
// light's colour and what it counts, with a line or an icon: one copy for every section that sets
// figures. An entry is `{ figure, label, note, icon, accent }`, its words the author's or plainly
// marked; `accent: false` sets a figure in the heading's colour instead.
//
// `look` names how they are set, each as a section has set its own until now: under an opening's
// words (`opening`) or a closing's (`closing`), as counts (`count`), as a section of figures
// (`stats`, each in `itemClassName`, `large` set larger, or `ledger`, between two rules in the
// columns `className` gives), and as what a project achieved, on its card
// (`results`, `large` for the list) or on its page (`achieved`, `band` across the page).

const LINK = '!text-[color:var(--link)]'

// How wide the widest word of the figures is, in ems of a bold heading font. In a section of figures,
// each is set as large as its look asks (`--fit-figure-size`) while its column holds that word on one
// line, and smaller where it doesn't (styles.css, `.fit-figure-room`): a number is never broken before
// its last digit or its sign, and the figures of a section stay one size.
const widthOf = (letter) => (/[.,:;'’!|]/.test(letter) ? 0.3 : /[1iljft/]/.test(letter) ? 0.46 : /[%MWmw@—]/.test(letter) ? 0.92 : 0.62)
const widestWord = (entries) =>
  Math.max(1, ...entries.flatMap((entry) => stripTags(String(wordsOf(entry.figure) ?? '')).split(/\s+/).map((word) => [...word].reduce((width, letter) => width + widthOf(letter), 0))))

// A run of figures over their words: a definition list, each figure under its words in the source
// order and above them on the page.
function Paired({ entries, list, term, figure, termWords = true, figureWords = true }) {
  return (
    <dl className={list}>
      {entries.map((entry, i) => (
        <div key={i} className="flex flex-col-reverse">
          {termWords ? (
            <dt className={term}><Say as="span" text={entry.label} /></dt>
          ) : (
            <dt className={term}>{entry.label}</dt>
          )}
          {figureWords ? (
            <dd><Say as="span" text={entry.figure} className={figure} /></dd>
          ) : (
            <dd className={`${figure} ${entry.accent === false ? '' : LINK}`}>{entry.figure}</dd>
          )}
        </div>
      ))}
    </dl>
  )
}

/**
 * @param {Array<{ figure: string|object, label?: string|object, note?: string|object, icon?: object, accent?: boolean }>} entries
 * @param {string} look - one of the looks above
 */
export default function Figures({ entries, look = 'opening', center = false, large = false, band = false, size = 'text-6xl', title, className = '', itemClassName = '' }) {
  const all = Array.isArray(entries) ? entries : []
  if (!all.length && look !== 'stats') return null
  const row = center ? 'justify-center' : ''

  if (look === 'opening') {
    return <Paired entries={all} list={`mt-10 flex flex-wrap items-start gap-x-10 gap-y-6 ${row}`} term="fit-small mt-2 max-w-[11rem] !text-[color:var(--body)]" figure={`fit-figure text-5xl ${LINK} sm:text-6xl`} />
  }
  if (look === 'closing') {
    return <Paired entries={all} list={`mt-9 flex flex-wrap items-start gap-x-12 gap-y-6 ${row}`} term="fit-small mt-3 max-w-[12rem]" figure={`fit-figure text-6xl ${LINK}`} />
  }
  if (look === 'count') {
    return <Paired entries={all} list="flex flex-wrap items-start gap-x-10 gap-y-4" term="fit-label mt-3 !text-[color:var(--body)]" figure={`fit-figure ${size}`} termWords={false} figureWords={false} />
  }
  if (look === 'stats') {
    const room = { '--fit-figure-word': widestWord(all) }
    return all.map((entry, i) => (
      <div key={i} className={itemClassName}>
        {entry.icon ? <Icon {...entry.icon} size="28" className="mb-5 text-link" /> : null}
        <div className="fit-figure-room" style={room}>
          <Span text={entry.figure} className={`fit-figure block leading-none !whitespace-normal ${LINK} ${large ? '[--fit-figure-size:3.75rem] lg:[--fit-figure-size:4.5rem]' : '[--fit-figure-size:3rem]'}`} />
        </div>
        {entry.label ? <P text={entry.label} className={`font-bold text-heading ${large ? 'mt-5 text-lg' : 'mt-4'}`} /> : null}
        {entry.note ? <P text={entry.note} className="fit-small mt-1.5" /> : null}
      </div>
    ))
  }
  if (look === 'ledger') {
    // Between two rules, each figure over a small label and a line, in tabular figures so a column of
    // them lines up; the grid's columns are the section's (`className`).
    const room = { '--fit-figure-word': widestWord(all) }
    return (
      <dl className={`grid gap-x-8 gap-y-9 border-y border-border py-8 ${className}`}>
        {all.map((entry, i) => (
          <div key={i} className="flex min-w-0 flex-col">
            <dt className="order-2 mt-3"><Span text={entry.label} className="fit-label !text-[color:var(--heading)]" /></dt>
            <dd className="fit-figure-room order-1" style={room}>
              {entry.icon ? <Icon {...entry.icon} size="24" className="mb-4 text-link" /> : null}
              <Span text={entry.figure} className={`fit-figure block !whitespace-normal tabular-nums ${LINK} ${large ? 'leading-none [--fit-figure-size:3rem] sm:[--fit-figure-size:3.75rem]' : '[--fit-figure-size:2rem] sm:[--fit-figure-size:2.5rem]'}`} />
            </dd>
            {entry.note ? <dd className="order-3 mt-1.5"><P text={entry.note} className="fit-small" /></dd> : null}
          </div>
        ))}
      </dl>
    )
  }
  if (look === 'results') {
    return (
      <ul className={`flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-5 ${className}`}>
        {all.map((entry, i) => (
          <li key={i} className={`min-w-0 ${all.length > 1 ? 'max-w-[15rem]' : ''}`}>
            <span className={`fit-figure block !whitespace-normal ${LINK} ${large ? 'text-4xl' : 'text-3xl'}`}>{entry.figure}</span>
            {entry.label ? <span className="fit-small mt-2 block">{entry.label}</span> : null}
          </li>
        ))}
      </ul>
    )
  }
  // `achieved`: in a panel two to a row — a long figure, such as a price written out, takes a row of
  // its own; in a band across the page up to four.
  const longest = Math.max(...all.map((entry) => String(entry.figure).length))
  const cols = band ? `sm:grid-cols-2 ${all.length > 2 ? 'lg:grid-cols-3' : ''} ${all.length > 3 ? 'xl:grid-cols-4' : ''}` : 'grid-cols-2'
  const figureSize = band ? 'text-5xl' : longest > 6 ? 'text-3xl' : 'text-4xl'
  return (
    <div>
      {title ? <h2 className="fit-label !text-[color:var(--subtle)]">{title}</h2> : null}
      <ul className={`grid gap-x-6 gap-y-6 ${title ? 'mt-5' : ''} ${cols}`}>
        {all.map((entry, i) => (
          <li key={i} className={`min-w-0 ${!band && String(entry.figure).length > 9 ? 'col-span-2' : ''}`}>
            <span className={`fit-figure block ${LINK} ${figureSize}`}>{entry.figure}</span>
            {entry.label ? <span className="fit-small mt-2 block">{entry.label}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
