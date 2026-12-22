import { Fragment } from 'react'
import { Link, P, Span } from '@uniweb/kit'
import { halves } from '../../components/Address.jsx'
import { linkKind } from '../../components/ContactGroups.jsx'

// The parts both arrangements of the foot are made of: plain React, given its columns, links and
// words by the Footer's front desk.

const LINK = 'inline-flex min-h-8 items-center text-heading hover:text-link'

// A link of a column. An email address has no space to break at, and may be longer than its column:
// it takes a little of the room beside it, and past that it breaks after its @, so it is never cut
// at the page's edge nor drawn over the next column. What follows the @ is a box of its own, which
// moves to the next line whole and breaks before a dot only where it is longer than that line.
function ColumnLink({ link }) {
  if (linkKind(link.href) !== 'mail') return <Link href={link.href} className={LINK}>{link.label}</Link>
  const [name, domain] = halves(link.label)
  return (
    <Link href={link.href} className={`${LINK} w-max max-w-[calc(100%+1rem)] lg:max-w-[calc(100%+1.5rem)]`}>
      <span className="min-w-0 [overflow-wrap:anywhere]">
        {name}
        {domain ? (
          <span className="inline-block max-w-full">
            {domain.split(/(?=\.)/).map((part, i) => (
              <Fragment key={i}>
                {i ? <wbr /> : null}
                {part}
              </Fragment>
            ))}
          </span>
        ) : null}
      </span>
    </Link>
  )
}

/**
 * Columns of links: each a heading (`title`, the parser's words, or `plain`, a page's name) and its
 * entries, each a link or a line (`text`, the parser's words). Two to a row on a phone, where a last
 * one left alone takes the whole row.
 */
export function LinkColumns({ columns }) {
  if (!columns.length) return null
  return (
    <div className={`grid grid-cols-2 gap-x-8 gap-y-10 max-sm:[&>:last-child:nth-child(odd)]:col-span-2 ${columns.length > 2 ? 'sm:grid-cols-3' : ''}`}>
      {columns.map((column, i) => (
        <div key={i}>
          {column.title ? <P text={column.title} className="fit-label mb-4" /> : <p className="fit-label mb-4">{column.plain}</p>}
          <ul className="space-y-1.5">
            {column.entries.map((entry, j) => (
              <li key={j} className="text-[1rem] leading-snug">
                {entry.link ? (
                  <ColumnLink link={entry.link} />
                ) : entry.text ? (
                  <Span text={entry.text} className="inline-block py-1 text-body" />
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** The site's languages (utils/locales.js), the one being read marked, the others its links. */
export function Languages({ locales, label }) {
  if (locales.length < 2) return null
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1" aria-label={label}>
      {locales.map((locale) => (
        <li key={locale.code}>
          {locale.active ? (
            <span className="text-[0.95rem] font-bold text-heading" aria-current="true">{locale.name}</span>
          ) : (
            <Link reload href={locale.href} hrefLang={locale.code} lang={locale.code} className="text-[0.95rem] text-body underline-offset-4 hover:text-link hover:underline">
              {locale.name}
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}

/** The legal pages and the other plain links, in a row. */
export function Legal({ links }) {
  if (!links.length) return null
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map((link, i) => (
        <li key={`${link.href}-${i}`}>
          <Link href={link.href} className="text-[0.95rem] text-body underline-offset-4 hover:text-link hover:underline">{link.label}</Link>
        </li>
      ))}
    </ul>
  )
}

/** The small print: the copyright line and any after it, the parser's words. */
export function Fine({ lines }) {
  if (!lines.length) return null
  return (
    <div className="space-y-1">
      {lines.map((text, i) => <P key={i} text={text} className="fit-small" />)}
    </div>
  )
}
