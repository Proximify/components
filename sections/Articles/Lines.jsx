import { Link } from '@uniweb/kit'
import Say, { wordsOf } from '../../components/Say.jsx'

// Articles as dated lines, one under the other, as a page of news written in sentences reads: each its
// date at the start of its line, the dates in a column as wide as the longest, and its title as the
// line, which may hold links of its own ("New preprint: [its title](…)"). On a phone each date sits
// above its line, which keeps the width of the page. A title with no link of its own leads to the
// article's own page, where its link or its record says one is; the label it is filed under, its
// picture and its line are left out.

const linked = (words) => /<a\s/i.test([].concat(wordsOf(words) ?? '').join(' '))

export default function Lines({ entries, top = 'mt-10' }) {
  return (
    <ul className={`grid gap-y-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-10 sm:gap-y-0 ${top}`}>
      {entries.map((entry, i) => (
        <li key={entry.key ?? i} className="grid items-baseline sm:col-span-2 sm:grid-cols-subgrid sm:py-1.5">
          <Say as="span" text={entry.when} className="fit-small tabular-nums" />
          {entry.href && !linked(entry.name) ? (
            <span className="fit-copy">
              <Link href={entry.href} className="text-[color:var(--link)] underline underline-offset-[0.2em] [overflow-wrap:anywhere] hover:text-[color:var(--link-hover)]">
                <Say as="span" text={entry.name} />
              </Link>
            </span>
          ) : (
            <Say as="span" text={entry.name} className="fit-copy" />
          )}
        </li>
      ))}
    </ul>
  )
}
