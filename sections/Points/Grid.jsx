import { H3, Icon, P, Span } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import { COLS } from '../../components/Collection.jsx'

// The points in a grid of `columns` under the opening, each beside its icon, or its number when it
// has none.
export default function Grid({ head, points, note, more, columns }) {
  return (
    <>
      {head}
      <ul className={`mt-12 grid gap-x-10 gap-y-12 ${COLS[columns] || COLS[3]}`}>
        {points.map((point, i) => (
          <li key={i} className="flex gap-5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-link">
              {point.icon ? <Icon {...point.icon} size="22" /> : <span className="font-display text-lg [font-weight:var(--fit-heading-weight,700)]" aria-hidden="true">{i + 1}</span>}
            </span>
            <div className="min-w-0">
              {point.label ? <Span text={point.label} className="fit-label mb-1 block" /> : null}
              <H3 text={point.name} className="fit-title" />
              {point.lines.length ? <P text={point.lines} className="fit-copy mt-2" /> : null}
              <Checklist look="card" entries={point.checklist} className="mt-4" />
              <Action link={point.link} kind="go" className="mt-3" />
            </div>
          </li>
        ))}
      </ul>
      {note ? <P text={note} className="fit-small mt-10 max-w-3xl" /> : null}
      <Action link={more} kind="go" className="mt-8" />
    </>
  )
}
